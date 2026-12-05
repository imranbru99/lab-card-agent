"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { requireStaff, requireUser, setSession } from "@/lib/session";
import { writeAudit } from "@/lib/audit";
import { dbError, go, parseTopic, requireEmail, requireText, slugify, text } from "@/lib/form";

export async function sendContact(formData: FormData) {
  const name = requireText(text(formData.get("name")), "Name", 2, 80);
  const email = requireEmail(text(formData.get("email")));
  const topic = parseTopic(text(formData.get("topic")));
  const body = requireText(text(formData.get("body")), "Message", 10, 2000);
  if (!name.ok) go("/contact", "error", name.error);
  if (!email.ok) go("/contact", "error", email.error);
  if (!topic) go("/contact", "error", "Choose a topic.");
  if (!body.ok) go("/contact", "error", body.error);
  await prisma.contactMessage.create({
    data: { name: name.value, email: email.value, topic, body: body.value },
  });
  go("/contact", "notice", "Message stored. This desk does not send email.");
}

export async function updateContact(formData: FormData) {
  const actor = await requireStaff();
  const id = text(formData.get("id"));
  const status = text(formData.get("status"));
  if (status !== "open" && status !== "answered" && status !== "closed") {
    go(`/admin/contacts/${id}`, "error", "Choose open, answered, or closed.");
  }
  const existing = await prisma.contactMessage.findUnique({ where: { id } });
  if (!existing) go("/admin/contacts", "error", "That message was not found.");
  await prisma.contactMessage.update({ where: { id }, data: { status } });
  await writeAudit({
    userId: actor.id,
    action: "contact.update",
    entityType: "ContactMessage",
    entityId: id,
    meta: { status },
  });
  go("/admin/contacts", "notice", "Message updated.");
}

export async function savePost(formData: FormData) {
  const actor = await requireStaff();
  const id = text(formData.get("id"));
  const back = id ? `/admin/blog/${id}` : "/admin/blog/new";
  const title = requireText(text(formData.get("title")), "Title", 4, 120);
  const excerpt = requireText(text(formData.get("excerpt")), "Excerpt", 12, 220);
  const body = requireText(text(formData.get("body")), "Body", 40, 8000);
  const slugInput = text(formData.get("slug"));
  if (!title.ok) go(back, "error", title.error);
  if (!excerpt.ok) go(back, "error", excerpt.error);
  if (!body.ok) go(back, "error", body.error);
  const slug = slugify(slugInput || title.value);
  if (!slug) go(back, "error", "The slug needs letters or numbers.");
  const published = formData.get("published") === "on";
  try {
    if (id) {
      const existing = await prisma.blogPost.findUnique({ where: { id } });
      if (!existing) go("/admin/blog", "error", "That post was not found.");
      await prisma.blogPost.update({
        where: { id },
        data: {
          title: title.value,
          excerpt: excerpt.value,
          body: body.value,
          slug,
          published,
          publishedAt: published ? existing.publishedAt ?? new Date() : null,
        },
      });
      await writeAudit({ userId: actor.id, action: "post.update", entityType: "BlogPost", entityId: id });
    } else {
      const post = await prisma.blogPost.create({
        data: {
          title: title.value,
          excerpt: excerpt.value,
          body: body.value,
          slug,
          published,
          publishedAt: published ? new Date() : null,
          authorId: actor.id,
        },
      });
      await writeAudit({ userId: actor.id, action: "post.create", entityType: "BlogPost", entityId: post.id });
    }
  } catch (error) {
    go(back, "error", dbError(error, "Could not save that post."));
  }
  go("/admin/blog", "notice", "Post saved.");
}

export async function deletePost(formData: FormData) {
  const actor = await requireStaff();
  const id = text(formData.get("id"));
  if (text(formData.get("confirm")) !== "yes") go(`/admin/blog/${id}`, "error", "Confirm the delete first.");
  const existing = await prisma.blogPost.findUnique({ where: { id } });
  if (!existing) go("/admin/blog", "error", "That post was not found.");
  await prisma.blogPost.delete({ where: { id } });
  await writeAudit({ userId: actor.id, action: "post.delete", entityType: "BlogPost", entityId: id });
  go("/admin/blog", "notice", "Post deleted.");
}

export async function updatePlan(formData: FormData) {
  const actor = await requireStaff();
  if (actor.role !== "ADMIN") go("/admin/plans", "error", "Only an administrator can edit plans.");
  const id = text(formData.get("id"));
  const priceLabel = requireText(text(formData.get("priceLabel")), "Price label", 1, 40);
  const detail = requireText(text(formData.get("detail")), "Detail", 12, 400);
  const active = formData.get("active") === "on";
  if (!priceLabel.ok) go("/admin/plans", "error", priceLabel.error);
  if (!detail.ok) go("/admin/plans", "error", detail.error);
  const existing = await prisma.plan.findUnique({ where: { id } });
  if (!existing) go("/admin/plans", "error", "That plan was not found.");
  await prisma.plan.update({
    where: { id },
    data: { priceLabel: priceLabel.value, detail: detail.value, active },
  });
  await writeAudit({ userId: actor.id, action: "plan.update", entityType: "Plan", entityId: id });
  go("/admin/plans", "notice", "Plan updated. This desk does not take payment.");
}

export async function updateProfile(formData: FormData) {
  const user = await requireUser();
  const name = requireText(text(formData.get("name")), "Name", 2, 80);
  const title = text(formData.get("title")).slice(0, 80);
  if (!name.ok) go("/desk/account", "error", name.error);
  await prisma.user.update({ where: { id: user.id }, data: { name: name.value, title } });
  await setSession({ id: user.id, email: user.email, name: name.value, role: user.role });
  await writeAudit({ userId: user.id, action: "profile.update", entityType: "User", entityId: user.id });
  go("/desk/account", "notice", "Account updated.");
}

export async function updatePassword(formData: FormData) {
  const user = await requireUser();
  const current = text(formData.get("current"));
  const next = requireText(text(formData.get("next")), "New password", 8, 72);
  if (!next.ok) go("/desk/account", "error", next.error);
  const existing = await prisma.user.findUnique({ where: { id: user.id } });
  if (!existing) go("/login", "error", "Sign in again.");
  const match = await bcrypt.compare(current, existing.passwordHash);
  if (!match) go("/desk/account", "error", "The current password did not match.");
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: await bcrypt.hash(next.value, 10) },
  });
  await writeAudit({ userId: user.id, action: "profile.password", entityType: "User", entityId: user.id });
  go("/desk/account", "notice", "Password updated.");
}

export async function markNoticeRead(formData: FormData) {
  const user = await requireUser();
  const id = text(formData.get("id"));
  const notice = await prisma.notice.findUnique({ where: { id } });
  if (!notice || notice.userId !== user.id) go("/desk/notices", "error", "That notice was not found.");
  await prisma.notice.update({ where: { id }, data: { read: true } });
  go("/desk/notices", "notice", "Notice marked read.");
}
