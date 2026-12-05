import Link from "next/link";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import { ThemeToggle } from "./theme-toggle";
import { logout } from "@/server/auth-actions";
import { APP_NAME, CAMERA_LINE } from "@/lib/constants";
import { getCurrentUser } from "@/lib/session";
import { canManage } from "@/lib/access";
import { brand } from "@/lib/settings";

function Brand({ href = "/" }: { href?: string }) {
  return (
    <Link className="brand" href={href}>
      <span className="mark" aria-hidden="true" />
      {APP_NAME}
    </Link>
  );
}

async function currentPath() {
  return (await headers()).get("x-pathname") || "";
}

function on(path: string, href: string) {
  if (href === "/desk" || href === "/admin" || href === "/") return path === href;
  return path === href || path.startsWith(`${href}/`);
}

export async function MarketingShell({ children }: { children: ReactNode }) {
  const [path, user, desk] = await Promise.all([currentPath(), getCurrentUser(), brand()]);
  const links = [
    ["/card", "Card"],
    ["/word", "Word"],
    ["/kitchen", "Kitchen"],
    ["/features", "Features"],
    ["/pricing", "Pricing"],
    ["/blog", "Journal"],
    ["/faq", "FAQ"],
  ];
  return (
    <>
      <header className="tape-bar">
        <div className="bar-inner">
          <Brand />
          <nav className="nav" aria-label="Public">
            {links.map(([href, label]) => (
              <Link key={href} href={href} aria-current={on(path, href) ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="bar-actions">
            <ThemeToggle />
            {user ? (
              <Link className="btn btn-small" href="/desk">Desk</Link>
            ) : (
              <Link className="btn btn-small" href="/login">Sign in</Link>
            )}
          </div>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <strong>{desk.companyName}</strong>
            <p>{CAMERA_LINE}</p>
            <p>{desk.supportEmail}</p>
          </div>
          <div className="cluster">
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/accessibility">Accessibility</Link>
          </div>
        </div>
      </footer>
    </>
  );
}

export async function DeskShell({
  user,
  children,
}: {
  user: { name: string; role: "ADMIN" | "STAFF" | "USER" };
  children: ReactNode;
}) {
  const path = await currentPath();
  const links = [
    ["/desk", "Today"],
    ["/desk/cards", "Cards"],
    ["/desk/notes", "Notes"],
    ["/desk/filings", "Filings"],
    ["/desk/notices", "Notices"],
    ["/desk/export", "CSV"],
    ["/desk/guide", "Guide"],
    ["/desk/account", "Account"],
  ];
  return (
    <div className="shell">
      <aside className="rail">
        <Brand href="/desk" />
        <nav aria-label="Desk">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={on(path, href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
          {canManage(user.role) ? <Link href="/admin">Admin</Link> : null}
        </nav>
      </aside>
      <div>
        <div className="rail-top">
          <span>{user.name}</span>
          <ThemeToggle />
          <form action={logout}>
            <button className="btn btn-secondary btn-small" type="submit">Sign out</button>
          </form>
        </div>
        <main id="main">{children}</main>
      </div>
    </div>
  );
}

export async function AdminShell({
  user,
  children,
}: {
  user: { name: string; role: "ADMIN" | "STAFF" | "USER" };
  children: ReactNode;
}) {
  const path = await currentPath();
  const links = [
    ["/admin", "Overview"],
    ["/admin/users", "Users"],
    ["/admin/roles", "Roles"],
    ["/admin/cards", "Cards"],
    ["/admin/notes", "Notes"],
    ["/admin/filings", "Filings"],
    ["/admin/jobs", "Jobs"],
    ["/admin/blog", "Journal"],
    ["/admin/contacts", "Messages"],
    ["/admin/plans", "Plans"],
    ["/admin/export", "CSV"],
    ["/admin/audit", "Audit"],
    ["/admin/settings", "Settings"],
  ];
  return (
    <div className="shell">
      <aside className="rail">
        <Brand href="/admin" />
        <nav aria-label="Admin">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={on(path, href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <div>
        <div className="rail-top">
          <span>{user.name}</span>
          <ThemeToggle />
          <Link className="btn btn-secondary btn-small" href="/desk">Desk</Link>
          <form action={logout}>
            <button className="btn btn-secondary btn-small" type="submit">Sign out</button>
          </form>
        </div>
        <main id="main">{children}</main>
      </div>
    </div>
  );
}
