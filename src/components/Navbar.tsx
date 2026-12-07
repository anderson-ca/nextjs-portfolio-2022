"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";

const sections = [
  { id: "projects", label: "Projects", icon: "/projects.svg", size: 35 },
  { id: "contact", label: "Contact", icon: "/contact.svg", size: 50 },
  { id: "about", label: "About", icon: "/votes.png", size: 30 },
] as const;

const navigationLabelIds = sections.map(({ id }) => `nav-label-${id}`).join(" ");

const focusOutline = "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent max-tablet:focus-visible:-outline-offset-3";
const mobileLink =
  "max-tablet:flex max-tablet:h-20 max-tablet:items-center max-tablet:justify-center " +
  "max-tablet:[filter:grayscale(100%)_opacity(0.7)] max-tablet:focus-visible:filter-none " +
  "max-tablet:group-data-expanded/nav:pr-2 max-tablet:group-data-expanded/nav:filter-none " +
  "max-tablet:motion-safe:transition-all max-tablet:motion-safe:duration-800 max-tablet:motion-safe:ease-[ease]";

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

const getHash = () => window.location.hash;
const getServerHash = () => "";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const hash = useSyncExternalStore(subscribeToHash, getHash, getServerHash);

  return (
    <nav
      aria-label="Main navigation"
      data-expanded={menuOpen || undefined}
      className={`
        group/nav fixed top-0 left-0 z-[100] flex min-h-[12vh] w-full flex-col font-extralight max-tablet:h-full
        max-tablet:w-14 max-tablet:bg-nav max-tablet:shadow-[0_22px_70px_4px_rgb(0_0_0/1)]
        max-tablet:data-expanded:w-screen max-tablet:motion-safe:transition-[width]
        max-tablet:motion-safe:duration-800 max-tablet:motion-safe:ease-[ease]
      `}
      onBlur={(event) => {
        if (menuOpen && !event.currentTarget.contains(event.relatedTarget)) {
          setMenuOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <ul className="fade-in flex w-full flex-col gap-12 max-tablet:h-full max-tablet:flex-1 max-tablet:overflow-hidden tablet:flex-row tablet:flex-wrap tablet:justify-center tablet:gap-8 tablet:pt-6 desktop:flex-nowrap desktop:items-center desktop:px-[10vw] desktop:pt-[2vh] desktop:pb-[1vh]">
        <li className="max-tablet:mb-24 max-tablet:w-full max-tablet:bg-deep max-tablet:text-center max-tablet:text-[1.5rem] max-tablet:font-bold max-tablet:tracking-[0.3ch] max-tablet:uppercase tablet:basis-full tablet:text-center desktop:basis-[clamp(40%,30vw,50%)] desktop:text-start">
          <a
            href="#hero"
            aria-label="Home"
            aria-current={hash === "" || hash === "#hero" ? "location" : undefined}
            className={`hidden tablet:inline ${focusOutline}`}
          >
            <span>
              <Image src="/dog-house.svg" alt="" width={70} height={70} />
            </span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            className={`w-full cursor-pointer border-0 bg-transparent p-0 [color:inherit] [font:inherit] tablet:hidden ${mobileLink} ${focusOutline}`}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls={navigationLabelIds}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="absolute -left-[170%] group-data-expanded/nav:left-0 group-data-expanded/nav:pl-6 motion-safe:transition-all motion-safe:duration-800 motion-safe:ease-[ease]">Home</span>
            <span className="mx-2 block min-h-12 w-[3.8rem] min-w-16 px-[0.8rem] group-data-expanded/nav:ml-[80vw] group-data-expanded/nav:rotate-[-540deg] motion-safe:transition-all motion-safe:duration-800 motion-safe:ease-[ease]">
              <Image src="/nav-arrow.svg" alt="" width={70} height={70} />
            </span>
          </button>
        </li>
        {sections.map(({ id, label, icon, size }) => {
          const isCurrent = hash === `#${id}`;
          return (
            <li className="max-tablet:w-full max-tablet:text-center" key={id}>
              <a
                href={`#${id}`}
                aria-label={label}
                aria-current={isCurrent ? "location" : undefined}
                className={`max-tablet:aria-[current=location]:bg-deep ${mobileLink} ${focusOutline}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="block w-[3.8rem] px-[0.8rem] tablet:hidden">
                  <Image src={icon} alt="" width={size} height={size} />
                </span>
                <span
                  id={`nav-label-${id}`}
                  className={`
                    nav-label-effect hidden max-tablet:group-data-expanded/nav:block tablet:inline tablet:p-2
                    tablet:leading-[88px] tablet:tracking-[3px] tablet:hover:text-accent desktop:p-[0.8rem]
                  `}
                >
                  {label.toUpperCase()}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
