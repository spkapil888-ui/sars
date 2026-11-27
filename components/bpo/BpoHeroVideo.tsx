"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Play } from "lucide-react";

export function BpoHeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Autoplay muted as standard browser policy
    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, []);

  const toggleSound = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted && video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const togglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="sars-bpo-hero-video-wrapper" aria-label="SARS Global Managed BPO Video Feature">
      {/* Decorative ambient background glow behind phone */}
      <div className="sars-bpo-hero-video-glow" aria-hidden="true" />

      {/* Main phone-style video container: Clean, unobstructed */}
      <div
        className="sars-bpo-phone-card"
        onClick={togglePlay}
        title={isPlaying ? "Click to pause video" : "Click to play video"}
        role="region"
        aria-label="Interactive vertical video reel"
      >
        {/* Phone Notch / Speaker line */}
        <div className="sars-bpo-phone-notch" aria-hidden="true">
          <span className="sars-bpo-phone-camera" />
        </div>

        {/* Floating Top Header inside Phone (positioned above video content area) */}
        <div className="sars-bpo-phone-header">
          <div className="sars-bpo-phone-live-tag">
            <span className="sars-bpo-live-pulse" />
            <span>SARS BPO</span>
          </div>
          <button
            type="button"
            className="sars-bpo-sound-toggle-btn"
            onClick={toggleSound}
            aria-label={isMuted ? "Unmute video audio" : "Mute video audio"}
            title={isMuted ? "Unmute audio (Hindi Voiceover)" : "Mute audio"}
          >
            {isMuted ? (
              <>
                <VolumeX size={14} />
                <span className="sars-bpo-sound-label">Muted</span>
              </>
            ) : (
              <>
                <Volume2 size={14} />
                <span className="sars-bpo-sound-label">Audio On</span>
              </>
            )}
          </button>
        </div>

        {/* Video Element: 100% visible, no overlapping card */}
        <video
          ref={videoRef}
          className="sars-bpo-hero-video-media"
          src="/assets/aistudio/WhatsApp_Video_2026-10-21_at_4.47.58_PM_a7d77151.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="SARS Global Managed BPO Video Presentation"
        />

        {/* Subtle play state indicator if paused */}
        {!isPlaying && (
          <div className="sars-bpo-phone-paused-overlay" aria-hidden="true">
            <span className="sars-bpo-phone-paused-pill">
              <Play size={18} />
              <span>Paused &bull; Tap to Play</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
