"use server";

import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/session";
import { enqueueJob, processPendingJobs } from "@/lib/jobs";
import { JOB_LAB_WORD } from "@/lib/job-handlers";
import { writeAudit } from "@/lib/audit";
import { go, requireEmail, requireText, text } from "@/lib/form";

export async function runQueuedJobs() {
  const user = await requireStaff();
  const summary = await processPendingJobs();
  await writeAudit({
    userId: user.id,
    action: "job.run",
    entityType: "Job",
    meta: { processed: summary.processed },
  });
  if (summary.processed === 0) go("/admin/jobs", "notice", "No pending jobs.");
  const detail = summary.jobs.map((job) => `${job.status} ${job.type}: ${job.detail}`).join(" ");
  go("/admin/jobs", "notice", detail || `Processed ${summary.processed} job(s).`);
}

export async function queueMissingLabWords() {
  const user = await requireStaff();
  const notes = await prisma.observation.findMany({
    where: { filings: { none: {} } },
    select: { id: true },
  });
  for (const note of notes) {
    await enqueueJob(JOB_LAB_WORD, { observationId: note.id }, user.id);
  }
  go(
    "/admin/jobs",
    "notice",
    notes.length ? `Queued ${notes.length} LAB_WORD job(s).` : "Every observation already has a filing.",
  );
}

export async function saveSettings(formData: FormData) {
  const actor = await requireStaff();
  if (actor.role !== "ADMIN") go("/admin/settings", "error", "Only an administrator can change settings.");
  const companyName = requireText(text(formData.get("companyName")), "Desk name", 2, 60);
  const supportEmail = requireEmail(text(formData.get("supportEmail")));
  if (!companyName.ok) go("/admin/settings", "error", companyName.error);
  if (!supportEmail.ok) go("/admin/settings", "error", supportEmail.error);
  const enabled = formData.get("wordEnabled") === "on" ? "true" : "false";
  const pairs: [string, string][] = [
    ["companyName", companyName.value],
    ["supportEmail", supportEmail.value],
    ["wordEnabled", enabled],
  ];
  for (const [key, value] of pairs) {
    await prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
  }
  await writeAudit({
    userId: actor.id,
    action: "settings.update",
    entityType: "Setting",
    meta: { wordEnabled: enabled },
  });
  go("/admin/settings", "notice", `Settings saved. wordEnabled is ${enabled}.`);
}
