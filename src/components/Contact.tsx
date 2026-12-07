"use client";

import { useSyncExternalStore } from "react";
import { ParallaxProvider, useParallax } from "react-scroll-parallax";
import TopDivider from "./dividers/TopDivider";
import BottomDivider from "./dividers/BottomDivider";
import Image from "next/image";
import { reducedMotionQuery } from "../browser/motion";

function subscribeToMotion(onChange: () => void) {
  const preference = window.matchMedia(reducedMotionQuery);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

const getReducedMotion = () => window.matchMedia(reducedMotionQuery).matches;
const getServerReducedMotion = () => true;

function ContactContent() {
  const { ref } = useParallax<HTMLDivElement>({ speed: 25 });

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-label="Contact"
      className={`
        relative mt-[15vh] flex h-[90vh] items-center bg-[url('/bgalt.svg')] max-desktop:w-screen
        max-desktop:flex-col max-tablet:justify-center max-tablet:py-[40vh] tablet:py-[10vh]
      `}
    >
      <TopDivider />
      <div className="flex w-full flex-col items-center justify-center max-tablet:z-[99] max-tablet:pt-20 tablet:max-desktop:py-[10vh] desktop:w-1/2">
        <a
          href="mailto:anderson.d.cardoso92@gmail.com"
          className={`
            contact-link-effect flex h-20 w-1/2 items-center justify-center font-display
            text-[clamp(15px,2.5vw,35px)] leading-[88px] font-thin tracking-[3px] text-accent
            focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent max-tablet:z-[100]
            tablet:w-2/5
          `}
        >
          LETS CHAT
        </a>
      </div>
      <div ref={ref} className="parallax-portrait relative hidden h-full w-full tablet:grid desktop:w-2/5">
        <Image
          src="/anderface.svg"
          alt=""
          fill
          sizes="(min-width: 993px) 40vw, 100vw"
          className="object-contain"
        />
      </div>
      <BottomDivider className="fill-panel" />
    </section>
  );
}

export default function Contact() {
  const reduceMotion = useSyncExternalStore(
    subscribeToMotion,
    getReducedMotion,
    getServerReducedMotion,
  );

  return (
    <ParallaxProvider isDisabled={reduceMotion}>
      <ContactContent />
    </ParallaxProvider>
  );
}
