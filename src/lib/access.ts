import type { Role } from "@prisma/client";

export function canManage(role: Role) {
  return role === "ADMIN" || role === "STAFF";
}

export function canEditCard(user: { id: string; role: Role }, ownerId: string) {
  return user.role === "ADMIN" || user.id === ownerId;
}

export function canWorkCard(user: { id: string; role: Role }, ownerId: string) {
  return canManage(user.role) || user.id === ownerId;
}

export function cardScope(user: { id: string; role: Role }) {
  if (canManage(user.role)) return {};
  return { ownerId: user.id };
}
