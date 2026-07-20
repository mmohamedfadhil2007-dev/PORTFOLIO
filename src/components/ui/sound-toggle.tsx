"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useCallback, useRef, useState } from "react";

export function SoundToggle() {
  const [enabled, setEnabled] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);

  const ping = useCallback((tone: "soft" | "click" = "soft") => {
    const AudioContextClass = window.AudioContext ?? window.webkitAudioContext;
    if (!AudioContextClass) return;
    const context = contextRef.current ?? new AudioContextClass();
    contextRef.current = context;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = tone === "soft" ? 340 : 520;
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.035, context.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.09);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.1);
  }, []);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    document.documentElement.dataset.sound = next ? "on" : "off";
    if (next) ping("click");
  };

  return (
    <button className="sound-toggle" type="button" onClick={toggle} aria-label={`${enabled ? "Disable" : "Enable"} interface sounds`} aria-pressed={enabled} title="Interface sounds are off by default">
      {enabled ? <Volume2 size={16} aria-hidden /> : <VolumeX size={16} aria-hidden />}
      <span>{enabled ? "Sound on" : "Sound off"}</span>
    </button>
  );
}

declare global {
  interface Window { webkitAudioContext?: typeof AudioContext; }
}

