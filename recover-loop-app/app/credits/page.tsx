import type { Metadata } from "next";
import { PublicFrame } from "@/components/public-frame";
import { Panel } from "@/components/ui";

export const metadata: Metadata = { title: "Credits" };

const link = "font-semibold text-tape break-words";

// Attribution required by the licence of the 3D anatomy model. Keep this page linked from the body map.
export default function Credits() {
  return (
    <PublicFrame width="max-w-2xl" demo={false}>
      <h1 className="mt-4 text-[30px] leading-tight font-semibold">Credits</h1>
      <p className="mt-2 text-ink-soft">The 3D muscle anatomy on our body map is built on openly licensed work.</p>

      <Panel className="mt-6">
        <h2 className="text-xl font-semibold">3D anatomy model</h2>
        <ul className="mt-3 space-y-3 text-[15px]">
          <li>
            &ldquo;Z-Anatomy - The libre 3D atlas of anatomy - CC-BY-SA 4.0&rdquo;.{" "}
            <a className={link} href="https://github.com/Z-Anatomy/Models-of-human-anatomy" target="_blank" rel="noreferrer">
              github.com/Z-Anatomy/Models-of-human-anatomy
            </a>
          </li>
          <li>
            &ldquo;BodyParts3D, &copy; The Database Center for Life Science licensed under CC Attribution 4.0
            International&rdquo; (earlier releases: CC Attribution-Share Alike 2.1 Japan).{" "}
            <a className={link} href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html" target="_blank" rel="noreferrer">
              dbarchive.biosciencedbc.jp/en/bodyparts3d
            </a>
          </li>
          <li>
            Mobile-ready adaptation (muscles, skeleton and connective tissue extracted and simplified) by the Fit Mit
            With anatomy atlas project.{" "}
            <a className={link} href="https://github.com/slfresh/fitmitwith-anatomy-atlas" target="_blank" rel="noreferrer">
              github.com/slfresh/fitmitwith-anatomy-atlas
            </a>
          </li>
        </ul>
        <p className="mt-4 text-[15px] text-ink-soft">
          The model file is used unchanged and is available under the{" "}
          <a className={link} href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">
            Creative Commons Attribution-ShareAlike 4.0 International licence
          </a>
          . Recovery Loop colours the body areas when the page is shown; the file itself is not altered. You can
          download the file we use{" "}
          <a className={link} href="/models/anatomy-muscles.glb" download>
            here
          </a>
          .
        </p>
        <p className="mt-3 text-[15px] text-ink-soft">
          The model is an illustration to help describe where it feels tight or sore. It is not a medical reference.
        </p>
      </Panel>
    </PublicFrame>
  );
}
