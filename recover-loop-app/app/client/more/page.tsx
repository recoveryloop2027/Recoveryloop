import { BellRing, BookOpen, FileBarChart, FileLock2, MessagesSquare, GraduationCap, HeartHandshake, MapPinned, NotebookPen, Sparkles, UserRound } from "lucide-react";
import { LinkList, LinkRow } from "@/components/release";
import { PageHeader, SectionTitle } from "@/components/ui";

export default function ClientMore() {
  return (
    <>
      <PageHeader title="More" intro="Everything else in your Recovery Passport." />

      <SectionTitle>Your passport</SectionTitle>
      <LinkList>
        <LinkRow href="/client/profile" Icon={UserRound} title="About me" body="Your activities, goals and areas of tension." release="MVP" />
        <LinkRow href="/client/privacy" Icon={FileLock2} title="Privacy, download and delete" body="Your consents, a copy of everything, and deleting your account." release="MVP" />
        <LinkRow href="/client/notifications" Icon={BellRing} title="How we reach you" body="Email, text or WhatsApp. Pause follow-ups at any time." release="v1" />
        <LinkRow href="/client/care-team" Icon={HeartHandshake} title="Your care team" body="Everyone who works with you, and the notes they added." release="v1" />
      </LinkList>

      <div className="mt-8">
        <SectionTitle>Learn</SectionTitle>
        <LinkList>
          <LinkRow href="/client/terms" Icon={BookOpen} title="What these words mean" body="Plain-English explanations of the words in your summaries." release="v1" />
          <LinkRow href="/client/learn" Icon={GraduationCap} title="From your therapist" body="Short videos your therapist picked for you." release="v2" />
          <LinkRow href="/client/report" Icon={FileBarChart} title="My body report (Premium)" body="Patterns in your body, what helps you, and stretches for your areas." release="Later" />
          <LinkRow href="/client/ask" Icon={MessagesSquare} title="Ask about my history (Premium)" body="Questions answered from your own sessions and check-ins." release="Later" />
          <LinkRow href="/client/plus" Icon={Sparkles} title="Free and Premium" body="What's free forever, and what Premium adds." release="Later" />
        </LinkList>
      </div>

      <div className="mt-8">
        <SectionTitle>Between sessions and moving on</SectionTitle>
        <LinkList>
          <LinkRow href="/client/log" Icon={NotebookPen} title="Log how you feel" body="Add a check-in of your own, and see your training load." release="Later" />
          <LinkRow href="/client/find" Icon={MapPinned} title="Find a therapist" body="Moved city? Send your passport to a verified therapist." release="v2" />
        </LinkList>
      </div>
    </>
  );
}
