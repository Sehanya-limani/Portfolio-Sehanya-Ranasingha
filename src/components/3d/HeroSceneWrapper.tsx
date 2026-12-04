import { useSyncExternalStore, type ReactNode } from "react";
import HeroScene from "./HeroScene";

interface HeroSceneWrapperProps {
  children?: ReactNode;
}

function subscribe(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  window.addEventListener("resize", callback);
  return () => {
    media.removeEventListener("change", callback);
    window.removeEventListener("resize", callback);
  };
}

function getSnapshot() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDesktop = window.innerWidth >= 768;
  return isDesktop && !prefersReduced;
}

export default function HeroSceneWrapper({ children }: HeroSceneWrapperProps) {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, () => false);

  return (
    <>
      {enabled && <HeroScene />}
      {children}
    </>
  );
}
