"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type SceneState = "loading" | "ready" | "unavailable";

export default function ThreeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sceneState, setSceneState] = useState<SceneState>("loading");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let dispose: (() => void) | undefined;

    function showFallback(error: unknown) {
      if (cancelled) return;
      setSceneState("unavailable");
      console.warn("The portfolio is using its static 3D scene fallback.", error);
    }

    void import("./dogScene")
      .then(({ mountDogScene }) => {
        if (cancelled) return;
        dispose = mountDogScene(container, () => setSceneState("ready"), showFallback);
      })
      .catch(showFallback);

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return (
    <div className="pointer-events-none relative h-[99vh] w-full overflow-hidden" data-scene-state={sceneState} aria-hidden="true">
      <div ref={containerRef} className="absolute inset-0" />
      {sceneState !== "ready" && (
        <Image
          src="/dog-house.svg"
          alt=""
          width={220}
          height={220}
          className="absolute inset-0 m-auto h-auto w-[clamp(100px,24vw,220px)]"
        />
      )}
    </div>
  );
}
