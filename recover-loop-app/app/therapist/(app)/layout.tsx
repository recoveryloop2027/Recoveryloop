import { AppShell } from "@/components/app-shell";

export default function TherapistLayout({ children }: { children: React.ReactNode }) {
  return <AppShell role="therapist">{children}</AppShell>;
}
