import { cx } from "./ui";

// The signature device: the recovery loop as a short, real sequence.
const steps = [
  { day: "Day 0", title: "Session", body: "Your therapist records a 30-second note. You get a plain-English summary." },
  { day: "Day 3", title: "Check-in", body: "A quick message: how does it feel? Comfort and activity, 0 to 10." },
  { day: "Day 10", title: "Check-in", body: "Another short check. Your therapist sees how you're doing." },
  { day: "When ready", title: "Book again", body: "One tap to your own therapist's booking page." },
];

export function LoopStrip({ current, compact }: { current?: number; compact?: boolean }) {
  return (
    <ol className={cx("relative grid", compact ? "grid-cols-4 gap-3" : "gap-6 sm:grid-cols-4 sm:gap-4")}>
      {steps.map((s, i) => (
        <li key={s.day} className={cx("relative", !compact && "pl-11 sm:pl-0")}>
          {/* Connector to the next step. It runs through the centre of the circles:
              sideways when the steps sit in a row, downwards when they stack on phones. */}
          {i < steps.length - 1 && (
            <span
              aria-hidden
              className={cx(
                "absolute rounded-full",
                current === undefined || i < current ? "bg-tape" : "bg-line",
                compact
                  ? "top-[12px] left-8 -right-2 h-1"
                  : "top-8 bottom-[-20px] left-[12px] w-1 sm:top-[12px] sm:bottom-auto sm:left-9 sm:-right-2 sm:h-1 sm:w-auto",
              )}
            />
          )}
          <span
            className={cx(
              "z-10 grid h-7 w-7 place-items-center rounded-full border-2 text-[13px] font-bold",
              compact ? "relative" : "absolute top-0 left-0 sm:relative",
              current === undefined || i <= current
                ? "border-tape bg-tape text-white"
                : "border-line bg-paper text-ink-soft",
            )}
          >
            {i + 1}
          </span>
          <div className={compact ? "mt-3" : "pt-0.5 sm:mt-3 sm:pt-0"}>
            <div className={cx("font-semibold text-tape", compact ? "text-[13px]" : "text-sm")}>{s.day}</div>
            <div className={cx("font-display font-semibold", compact ? "text-[15px] leading-tight" : "text-lg")}>{s.title}</div>
            {!compact && <p className="mt-1 text-[15px] text-ink-soft">{s.body}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
