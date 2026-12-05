import type { ReactNode } from "react";
import { DeskShell } from "@/components/shells";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function DeskLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();
  return <DeskShell user={user}>{children}</DeskShell>;
}
