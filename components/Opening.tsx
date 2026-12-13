"use client";

import { useEffect, useRef, useState } from "react";
import envelope from "@/assets/envelope.webp";

type Stage = "closed" | "opening" | "playing" | "dissolving" | "done";

const icon = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export default function Opening() {
  const video = useRef<HTMLVideoElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const [stage, setStage] = useState<Stage>("closed");
  const [musicOn, setMusicOn] = useState(false);

  // Let the envelope image paint first, then buffer the film in the background.
  useEffect(() => {
    const buffer = () => {
      const v = video.current;
      if (v?.paused && v.preload === "none") {
        v.preload = "auto";
        v.load();
      }
    };
    if (document.readyState === "complete") buffer();
    else window.addEventListener("load", buffer, { once: true });
    return () => window.removeEventListener("load", buffer);
  }, []);

  useEffect(() => {
    if (stage === "closed") return;
    if (stage === "done") {
      document.body.classList.add("opened");
      window.scrollTo(0, 0);
      return;
    }
    // The first two are safety nets, so a stalled film never traps a guest.
    const delay = { opening: 8000, playing: 15000, dissolving: 1500 }[stage];
    const timer = setTimeout(() => setStage(stage === "dissolving" ? "done" : "dissolving"), delay);
    return () => clearTimeout(timer);
  }, [stage]);

  // Pause the music when the guest leaves the tab, resume when they return.
  useEffect(() => {
    let resume = false;
    const onVisibility = () => {
      const a = audio.current;
      if (!a) return;
      if (document.hidden) {
        resume = !a.paused;
        a.pause();
      } else if (resume) {
        a.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const playMusic = () => {
    const a = audio.current;
    if (!a) return;
    a.volume = 0.3;
    a.play().catch(() => {});
  };

  const open = () => {
    if (stage !== "closed") return;
    setStage("opening");
    video.current?.play().catch(() => setStage("dissolving"));
    playMusic();
  };

  return (
    <>
      <audio
        ref={audio}
        src="/media/music.mp3"
        loop
        preload="none"
        onPlay={() => setMusicOn(true)}
        onPause={() => setMusicOn(false)}
      />

      <button
        type="button"
        className="music-toggle"
        aria-label={musicOn ? "Mute music" : "Play music"}
        onClick={() => (musicOn ? audio.current?.pause() : playMusic())}
      >
        <svg {...icon} width="20" height="20" strokeWidth="2">
          <path d="M11 5 6 9H2v6h4l5 4z" />
          {musicOn ? (
            <path d="M15.5 8.500a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
          ) : (
            <path d="m22 9-6 6M16 9l6 6" />
          )}
        </svg>
      </button>

      {stage !== "done" && (
        <section className={`hero ${stage}`}>
          <div className="hero-frame">
            <video
              ref={video}
              src="/media/opening.mp4"
              playsInline
              preload="none"
              onPlaying={() => setStage((s) => (s === "opening" ? "playing" : s))}
              onEnded={() => setStage("dissolving")}
            />
            <img className="hero-poster" src={envelope.src} alt="" fetchPriority="high" />
            <button type="button" className="hero-overlay" onClick={open}>
              <span className="play-button">
                <svg {...icon} width="36" height="36" strokeWidth="1.6">
                  <path d="M18 11v-1a2 2 0 0 0-4 0M14 10V9a2 2 0 0 0-4 0v1M10 9.500V4a2 2 0 0 0-4 0v10" />
                  <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.860-5.990-2.340l-3.600-3.600a2 2 0 0 1 2.830-2.820L7 15" />
                </svg>
              </span>
              <span className="tap-text">Open Invitation</span>
            </button>
          </div>
        </section>
      )}
    </>
  );
}
