import { PlayCircle } from "lucide-react";
import type { ModuleVideo } from "@/lib/mock-extra";

/** Plays a module's real video, or a placeholder when the demo has none. */
export function ModuleVideoPlayer({ title, video, iconSize = 44 }: { title: string; video?: ModuleVideo; iconSize?: number }) {
  if (!video) {
    return (
      <div className="grid aspect-video place-items-center rounded-xl bg-ink/90 text-white">
        <PlayCircle size={iconSize} aria-hidden />
        <span className="sr-only">Video not available in the demo</span>
      </div>
    );
  }
  if (video.kind === "youtube") {
    // Privacy-enhanced mode: YouTube sets no cookies until the viewer presses play.
    return (
      <iframe
        className="aspect-video w-full rounded-xl bg-ink"
        src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&modestbranding=1`}
        title={title}
        loading="lazy"
        allow="encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }
  return (
    <video
      controls
      preload="metadata"
      playsInline
      className="aspect-video w-full rounded-xl bg-ink object-contain"
      // The media fragment plays only the part of the source that shows this module.
      src={`${video.src}#t=${video.start},${video.end}`}
      aria-label={title}
    >
      <a href={video.sourceUrl}>Watch {title}</a>
    </video>
  );
}

/** Credit and licence line, required wherever a third-party video is shown. */
export function ModuleVideoCredit({ video }: { video?: ModuleVideo }) {
  if (!video) return null;
  return (
    <p className="mt-2 text-xs text-ink-soft">
      Video:{" "}
      <a href={video.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
        {video.sourceTitle}
      </a>
      , {video.author}. {video.licence}. {video.licenceNote}
    </p>
  );
}
