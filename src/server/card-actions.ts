"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { writeAudit } from "@/lib/audit";
import { enqueueJob } from "@/lib/jobs";
import { JOB_LAB_WORD } from "@/lib/job-handlers";
import { canEditCard, canWorkCard } from "@/lib/access";
import { dbError, go, oneWord, requireText, stepLines, text } from "@/lib/form";

function parseSteps(raw: string, back: string) {
  const lines = stepLines(raw);
  if (lines.length < 2) go(back, "error", "Write at least two steps, one per line.");
  for (const line of lines) {
    if (line.length < 3 || line.length > 140) {
      go(back, "error", "Each step needs 3 to 140 characters.");
    }
  }
  return lines;
}

export async function createCard(formData: FormData) {
  const user = await requireUser();
  const back = "/desk/cards/new";
  const title = requireText(text(formData.get("title")), "Title", 3, 80);
  const tool = oneWord(text(formData.get("toolWord")), "Tool word");
  const expected = oneWord(text(formData.get("expectedWord")), "Expected word");
  const detail = text(formData.get("detail")).slice(0, 500);
  if (!title.ok) go(back, "error", title.error);
  if (!tool.ok) go(back, "error", tool.error);
  if (!expected.ok) go(back, "error", expected.error);
  const lines = parseSteps(text(formData.get("steps")), back);
  let cardId = "";
  try {
    const card = await prisma.card.create({
      data: {
        title: title.value,
        toolWord: tool.value,
        expectedWord: expected.value,
        detail,
        ownerId: user.id,
        steps: {
          create: lines.map((stepTitle, index) => ({ title: stepTitle, position: index + 1 })),
        },
      },
    });
    cardId = card.id;
    await writeAudit({
      userId: user.id,
      action: "card.create",
      entityType: "Card",
      entityId: card.id,
      meta: { expectedWord: expected.value },
    });
  } catch (error) {
    go(back, "error", dbError(error, "Could not store that card."));
  }
  go(`/desk/cards/${cardId}`, "notice", "Card stored.");
}

export async function updateCard(formData: FormData) {
  const user = await requireUser();
  const id = text(formData.get("id"));
  const back = `/desk/cards/${id}/edit`;
  const existing = await prisma.card.findUnique({
    where: { id },
    include: { steps: { orderBy: { position: "asc" } } },
  });
  if (!existing) go("/desk/cards", "error", "That card was not found.");
  if (!canEditCard(user, existing.ownerId)) go(back, "error", "You cannot edit this card.");
  const title = requireText(text(formData.get("title")), "Title", 3, 80);
  const tool = oneWord(text(formData.get("toolWord")), "Tool word");
  const expected = oneWord(text(formData.get("expectedWord")), "Expected word");
  const detail = text(formData.get("detail")).slice(0, 500);
  if (!title.ok) go(back, "error", title.error);
  if (!tool.ok) go(back, "error", tool.error);
  if (!expected.ok) go(back, "error", expected.error);
  const lines = parseSteps(text(formData.get("steps")), back);
  const closed = formData.get("closed") === "on";
  const sameSteps =
    lines.length === existing.steps.length && lines.every((line, index) => line === existing.steps[index]?.title);
  try {
    await prisma.card.update({
      where: { id },
      data: {
        title: title.value,
        toolWord: tool.value,
        expectedWord: expected.value,
        detail,
        closed,
      },
    });
    if (!sameSteps) {
      await prisma.step.deleteMany({ where: { cardId: id } });
      await prisma.step.createMany({
        data: lines.map((stepTitle, index) => ({ cardId: id, title: stepTitle, position: index + 1 })),
      });
    }
    await writeAudit({
      userId: user.id,
      action: "card.update",
      entityType: "Card",
      entityId: id,
      meta: { expectedWord: expected.value, closed },
    });
  } catch (error) {
    go(back, "error", dbError(error, "Could not update that card."));
  }
  go(`/desk/cards/${id}`, "notice", "Card updated. Earlier filings keep the sentence from when the job ran.");
}

export async function deleteCard(formData: FormData) {
  const user = await requireUser();
  const id = text(formData.get("id"));
  const existing = await prisma.card.findUnique({ where: { id } });
  if (!existing) go("/desk/cards", "error", "That card was not found.");
  if (!canEditCard(user, existing.ownerId)) go(`/desk/cards/${id}`, "error", "You cannot delete this card.");
  if (existing.kitchen) go(`/desk/cards/${id}`, "error", "The kitchen card stays on this desk.");
  if (text(formData.get("confirm")) !== "yes") {
    go(`/desk/cards/${id}/edit`, "error", "Confirm the delete before the card is removed.");
  }
  await prisma.card.delete({ where: { id } });
  await writeAudit({
    userId: user.id,
    action: "card.delete",
    entityType: "Card",
    entityId: id,
    meta: { title: existing.title },
  });
  go("/desk/cards", "notice", "Card deleted.");
}

export async function toggleStep(formData: FormData) {
  const user = await requireUser();
  const id = text(formData.get("stepId"));
  const step = await prisma.step.findUnique({ where: { id }, include: { card: true } });
  if (!step) go("/desk/cards", "error", "That step is gone.");
  if (!canWorkCard(user, step.card.ownerId)) redirect("/forbidden");
  const ticked = !step.ticked;
  await prisma.step.update({
    where: { id },
    data: { ticked, tickedAt: ticked ? new Date() : null },
  });
  redirect(`/desk/cards/${step.cardId}`);
}

export async function addObservation(formData: FormData) {
  const user = await requireUser();
  const cardId = text(formData.get("cardId"));
  const back = `/desk/cards/${cardId}`;
  const card = await prisma.card.findUnique({ where: { id: cardId } });
  if (!card) go("/desk/cards", "error", "That card was not found.");
  if (!canWorkCard(user, card.ownerId)) redirect("/forbidden");
  if (card.closed) go(back, "error", "This card is closed. Open it before adding a note.");
  const body = requireText(text(formData.get("body")), "Observation", 8, 400);
  if (!body.ok) go(back, "error", body.error);
  const note = await prisma.observation.create({
    data: { cardId, authorId: user.id, body: body.value },
  });
  await enqueueJob(JOB_LAB_WORD, { observationId: note.id }, user.id);
  await writeAudit({
    userId: user.id,
    action: "observation.create",
    entityType: "Observation",
    entityId: note.id,
    meta: { cardId },
  });
  go(back, "notice", "Observation saved. LAB_WORD is queued.");
}

export async function queueObservation(formData: FormData) {
  const user = await requireUser();
  const id = text(formData.get("observationId"));
  const note = await prisma.observation.findUnique({ where: { id }, include: { card: true } });
  if (!note) go("/desk/notes", "error", "That observation was not found.");
  if (!canWorkCard(user, note.card.ownerId)) redirect("/forbidden");
  await enqueueJob(JOB_LAB_WORD, { observationId: note.id }, user.id);
  go(`/desk/cards/${note.cardId}`, "notice", "LAB_WORD is queued. Run pending jobs from the admin desk.");
}
