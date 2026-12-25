import React, { useEffect, useRef, useState } from "react";

interface VideoStageProps {
  src: string;
  captionUz?: string;
  captionEn?: string;
  lang: "uz" | "en";
  fallback: React.ReactNode;
  className?: string;
}

export const VideoStage: React.FC<VideoStageProps> = ({
  src,
  captionUz,
  captionEn,
  lang,
  fallback,
  className = "",
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [videoAvailable, setVideoAvailable] = useState<boolean | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showCaptions, setShowCaptions] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(src, { method: "HEAD" })
      .then((res) => {
        if (!active) return;
        const ct = res.headers.get("content-type") || "";
        setVideoAvailable(res.ok && !ct.includes("text/html"));
      })
      .catch(() => {
        if (active) setVideoAvailable(false);
      });
    return () => {
      active = false;
    };
  }, [src]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const replay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play();
    setIsPlaying(true);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const caption = lang === "uz" ? captionUz : captionEn;

  if (!videoAvailable) {
    return (
      <div className={`relative w-full h-full overflow-hidden rounded-xl ${className}`}>
        {fallback}
        {caption && showCaptions && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-lg bg-[#101820]/85 px-4 py-1.5 text-xs font-medium text-[#F5F3ED] backdrop-blur-sm border border-white/10">
            {caption}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden rounded-xl bg-black ${className}`}
    >
      <video
        ref={videoRef}
        src={src}
        className="w-full h-full object-cover"
        playsInline
        onTimeUpdate={() => {
          const v = videoRef.current;
          if (v && v.duration) {
            setProgress((v.currentTime / v.duration) * 100);
          }
        }}
        onEnded={() => setIsPlaying(false)}
        onError={() => setVideoAvailable(false)}
      />

      {caption && showCaptions && (
        <div className="pointer-events-none absolute bottom-14 left-1/2 -translate-x-1/2 rounded-lg bg-[#101820]/85 px-4 py-1.5 text-sm font-medium text-[#F5F3ED] backdrop-blur-sm">
          {caption}
        </div>
      )}

      {/* Video controls */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3 rounded-lg bg-[#101820]/85 px-3 py-2 text-xs text-[#F5F3ED] backdrop-blur-sm border border-white/10">
        <button
          type="button"
          onClick={togglePlay}
          className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 font-medium transition"
        >
          {isPlaying ? (lang === "uz" ? "Pauza" : "Pause") : (lang === "uz" ? "Ijro" : "Play")}
        </button>
        <button
          type="button"
          onClick={replay}
          className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 font-medium transition"
        >
          {lang === "uz" ? "Qayta" : "Replay"}
        </button>
        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={(e) => {
            const v = videoRef.current;
            if (v && v.duration) {
              v.currentTime = (Number(e.target.value) / 100) * v.duration;
              setProgress(Number(e.target.value));
            }
          }}
          className="sci-slider flex-1 text-[#2563EB] bg-white/20"
        />
        <button
          type="button"
          onClick={() => setShowCaptions((c) => !c)}
          className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 transition"
        >
          CC
        </button>
        <button
          type="button"
          onClick={toggleFullscreen}
          className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 transition"
        >
          ⛶
        </button>
      </div>
    </div>
  );
};
