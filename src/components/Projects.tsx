import {
  SiCsswizardry, SiGooglechrome, SiHtml5, SiJavascript, SiNextdotjs, SiReact, SiThreedotjs,
} from "react-icons/si";
import { FaGithubAlt } from "react-icons/fa";
import BottomDivider from "./dividers/BottomDivider";
import { projects, type Technology } from "../data/project-data";
import type { IconType } from "react-icons";

const technologyIcons = {
  CSS: SiCsswizardry,
  HTML: SiHtml5,
  JavaScript: SiJavascript,
  "Next.js": SiNextdotjs,
  React: SiReact,
  "Three.js": SiThreedotjs,
} satisfies Record<Technology, IconType>;

const projectLink = "group/link relative text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const linkHint =
  "absolute bottom-[200%] left-1/2 z-[99] hidden w-[4.8rem] rounded-lg bg-deep p-2 text-base tracking-[0.1rem] " +
  "text-accent group-hover/link:block group-focus-visible/link:block";
const linkIcon =
  "mb-[1vh] h-[2.8vh] w-[7vw] pr-[2vw] hover:text-accent motion-safe:transition-colors motion-safe:duration-400 " +
  "tablet:mb-[0.5vh] tablet:h-[2.5vh] tablet:w-[3.5vw] tablet:pr-[0.5vw]";

export default function Projects() {
  return (
    <section
      id="projects"
      tabIndex={-1}
      aria-label="Projects"
      className={`
        my-4 flex justify-end bg-ink pt-[2vh] pb-[0.5vh] pl-[15vw] tablet:my-0 tablet:justify-around
        tablet:px-[5vw] tablet:py-[10vh] desktop:px-[10vw] desktop:py-[5vh]
      `}
    >
      <ul
        className={`
          @container my-4 grid w-full min-w-0 grid-cols-[90%] justify-center gap-[4vw]
          tablet:my-0 tablet:grid-cols-[repeat(2,35vw)] tablet:gap-[2vw] tablet:px-8 tablet:py-20
          desktop:grid-cols-[repeat(3,22vw)] desktop:gap-[1vw] desktop:p-0
        `}
      >
        {projects.map(({ title, description, srcCodeURL, websiteURL, technologies }) => (
          <li
            key={title}
            className={`
              group/card grid h-60 rounded-[0.2rem] border-2 border-solid border-deep
              hover:shadow-[5px_5px_1px_var(--color-deep)] motion-safe:transition-[translate,box-shadow]
              motion-safe:duration-400 motion-safe:ease-[ease] motion-safe:hover:-translate-2 tablet:h-[30vh]
              tablet:p-[2cqi] desktop:h-[22vw] desktop:p-[1cqi]
            `}
          >
            <article className="relative isolate flex flex-col justify-around gap-[4%] rounded-[0.2rem] text-copy">
              <h3 className="mb-auto ml-8 pt-8 font-display text-[clamp(1.5rem,1.8vw,2.5rem)] leading-[1.8rem] tracking-[0.15rem] text-accent tablet:ml-0">
                {title}
              </h3>
              <p className="pb-[5%] pl-[5%] text-[clamp(0.6rem,0.9vw,1.1rem)] leading-6 font-extralight tracking-[0.2rem] group-hover/card:text-accent motion-safe:transition-colors motion-safe:duration-400">
                {description}
              </p>
              <ul
                role="list"
                aria-label="Technologies"
                className="mb-auto flex gap-4 group-hover/card:text-accent motion-safe:transition-colors motion-safe:duration-400"
              >
                {technologies.map((technology) => {
                  const Icon = technologyIcons[technology];
                  return (
                    <li className="grid h-full" key={technology}>
                      <Icon role="img" aria-label={technology} className="ml-[5vw] size-4 tablet:ml-0 tablet:h-[2vh] tablet:w-[2vw]" />
                    </li>
                  );
                })}
              </ul>
              <ul className="mb-2 flex w-1/2 justify-end gap-2 self-end">
                <li>
                  <a href={srcCodeURL} className={projectLink} target="_blank" rel="noreferrer" aria-label={`${title} source code`}>
                    <span className={linkHint} aria-hidden="true">source code</span>
                    <FaGithubAlt className={linkIcon} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={websiteURL} className={projectLink} target="_blank" rel="noreferrer" aria-label={`${title} website`}>
                    <span className={linkHint} aria-hidden="true">web page</span>
                    <SiGooglechrome className={linkIcon} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </article>
          </li>
        ))}
      </ul>
      <BottomDivider className="fill-ink" />
    </section>
  );
}
