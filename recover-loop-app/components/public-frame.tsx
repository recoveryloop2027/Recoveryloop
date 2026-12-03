import Link from "next/link";
import type { ReactNode } from "react";
import { brand } from "@/config/brand";
import { DemoBar, Logo } from "./app-shell";

/** Simple centred frame for screens without the app navigation. */
export function PublicFrame({
  children,
  width = "max-w-lg",
  demo = true,
}: {
  children: ReactNode;
  width?: string;
  /** Show the "Demo" strip. Turn off for real pages such as Join. */
  demo?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      {demo && <DemoBar />}
      <header className={`mx-auto flex w-full ${width} items-center justify-between px-5 py-3`}>
        <Logo />
        <Link href="/" className="inline-flex min-h-11 items-center text-sm font-semibold text-ink-soft hover:text-ink">
          Home
        </Link>
      </header>
      <main className={`mx-auto w-full ${width} flex-1 px-5 pb-16`}>{children}</main>
      <SiteFooter />
    </div>
  );
}

export function SiteFooter({ note }: { note?: string }) {
  return (
    <footer className="border-t border-line px-5 py-8 text-center text-sm text-ink-soft">
      {note && <p className="mx-auto mb-3 max-w-xl">{note}</p>}
      <p className="flex flex-wrap items-center justify-center gap-x-5">
        <a href={`mailto:${brand.contactEmail}`} className="inline-flex min-h-11 items-center font-semibold text-tape">
          {brand.contactEmail}
        </a>
        <Link href="/join" className="inline-flex min-h-11 items-center font-semibold text-tape">
          Join the pilot
        </Link>
        <Link href="/sign-in" className="inline-flex min-h-11 items-center font-semibold text-tape">
          Sign in
        </Link>
      </p>
      <p>
        &copy; 2026 {brand.name}, Birmingham, UK
      </p>
    </footer>
  );
}

