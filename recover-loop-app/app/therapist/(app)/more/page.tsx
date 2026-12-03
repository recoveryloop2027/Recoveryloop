import { BellRing, ClipboardList, FileBarChart, FileText, MessageCircleHeart, FileUp, Gift, GraduationCap, HeartHandshake, LayoutTemplate, Settings, UsersRound } from "lucide-react";
import { LinkList, LinkRow } from "@/components/release";
import { PageHeader, SectionTitle } from "@/components/ui";

export default function TherapistMore() {
  return (
    <>
      <PageHeader title="More tools" intro="Everything beyond your client list and new sessions." />

      <SectionTitle>Before and after sessions</SectionTitle>
      <LinkList>
        <LinkRow href="/therapist/pre-session" Icon={ClipboardList} title="Before a first visit" body="One-screen summary of a passport a new client shared with you." release="v1" />
        <LinkRow href="/therapist/check-ins" Icon={BellRing} title="Check-in settings" body="Default follow-up days, channels, and pausing per client." release="v1" />
        <LinkRow href="/therapist/templates" Icon={LayoutTemplate} title="Note templates" body="Technique lists for each kind of massage you do." release="v1" />
        <LinkRow href="/therapist/modules" Icon={GraduationCap} title="Module library" body="Short videos you can attach to a client's passport." release="v2" />
      </LinkList>

      <div className="mt-8">
        <SectionTitle>Results and growth</SectionTitle>
        <LinkList>
          <LinkRow href="/therapist/feedback" Icon={MessageCircleHeart} title="Client feedback (Premium)" body="Strengths, what clients liked, what to improve, and why clients stopped coming." release="v1" />
          <LinkRow href="/therapist/clients/c1/report" Icon={FileBarChart} title="Client report (Premium)" body="One client's check-ins, home care, booking rhythm and care elsewhere." release="v1" />
          <LinkRow href="/therapist/evidence" Icon={FileText} title="Evidence report" body="What your clients report, and rebooking against your baseline." release="v1" />
          <LinkRow href="/therapist/co-care" Icon={HeartHandshake} title="Co-care notes" body="Notes from physios and trainers your clients share with." release="v1" />
          <LinkRow href="/therapist/referrals" Icon={Gift} title="Referral credit" body="Credit when a client you looked after moves to another therapist." release="v2" />
        </LinkList>
      </div>

      <div className="mt-8">
        <SectionTitle>Your practice</SectionTitle>
        <LinkList>
          <LinkRow href="/therapist/clients/import-notes" Icon={FileUp} title="Import past notes" body="Bring old notes in from a PDF export or a photo of paper notes." release="v2" />
          <LinkRow href="/therapist/team" Icon={UsersRound} title="Studio team" body="Shared client list and team figures for studios." release="v2" />
          <LinkRow href="/therapist/settings" Icon={Settings} title="Settings, plan and billing" body="Business details, verification and your plan." release="MVP" />
        </LinkList>
      </div>
    </>
  );
}
