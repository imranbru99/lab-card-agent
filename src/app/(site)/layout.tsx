import type { ReactNode } from "react";
import { MarketingShell } from "@/components/shells";

export const dynamic = "force-dynamic";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <MarketingShell>{children}</MarketingShell>;
}
