import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";

// Internal area: not linked from the public site and hidden from search engines.
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AppShell role="admin">{children}</AppShell>;
}
