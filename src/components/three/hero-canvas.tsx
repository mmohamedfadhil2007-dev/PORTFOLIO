"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { supportsWebGL } from "@/lib/webgl";

const Scene = dynamic(() => import("./hero-scene"), { ssr: false, loading: () => <CanvasFallback loading /> });

function CanvasFallback({ loading = false }: { loading?: boolean }) {
  return <div className="canvas-fallback" aria-hidden><div className="fallback-panel"><span>{loading ? "loading()" : "interface.offline"}</span><i /><i /><i /></div></div>;
}

const subscribeToHydration = () => () => undefined;

export function HeroCanvas() {
  const hydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const mobile = useMediaQuery("(max-width: 760px)");
  if (!hydrated) return <CanvasFallback loading />;
  const webgl = supportsWebGL();
  if (webgl === false) return <CanvasFallback />;
  return <Scene reduced={reduced} mobile={mobile} />;
}
