import React from "react";
import { motion } from "framer-motion";
import { Lang } from "../types/presentation";
import { INSTRUMENT_LABELS, t } from "../utils/i18n";

interface StudioFallbackProps {
  mode: "ridge" | "lasso" | "finale";
  lang: Lang;
  reducedMotion?: boolean;
}

const CHANNELS = [
  { key: "area", raw: 0.88, ridge: 0.72, lasso: 0.78 },
  { key: "rooms", raw: 0.62, ridge: 0.45, lasso: 0.0 },
  { key: "location", raw: 0.85, ridge: 0.70, lasso: 0.76 },
  { key: "age", raw: 0.54, ridge: 0.41, lasso: 0.35 },
  { key: "condition", raw: 0.48, ridge: 0.36, lasso: 0.28 },
  { key: "garden", raw: 0.35, ridge: 0.24, lasso: 0.0 },
  { key: "noise", raw: 0.42, ridge: 0.14, lasso: 0.0 },
];

export const StudioFallback: React.FC<StudioFallbackProps> = ({
  mode,
  lang,
  reducedMotion = false,
}) => {
  const renderConsole = (variant: "ridge" | "lasso", compact = false) => {
    const accent = variant === "ridge" ? "#2563EB" : "#D97706";
    const title =
      variant === "ridge"
        ? t(lang, "Ridge Studiya: Barcha kanallar faol, balandlik pasaytirilgan", "Ridge Studio: All channels active, levels balanced")
        : t(lang, "Lasso Studiya: Keraksiz kanallar o'chirilgan (MUTE)", "Lasso Studio: Selected channels muted (0)");

    return (
      <div className="flex flex-col justify-between h-full bg-[#121B24] rounded-xl border border-white/10 p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span
              className="inline-block w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: accent }}
            />
            <span className={`font-display font-bold tracking-wide text-[#F5F3ED] ${compact ? "text-xs" : "text-sm"}`}>
              {title}
            </span>
          </div>
          <span className="text-[11px] font-mono-num text-slate-400">
            {variant === "ridge" ? "L2 MIXING CONSOLE" : "L1 MIXING CONSOLE"}
          </span>
        </div>

        <div className="grid grid-cols-7 gap-2 flex-1 items-end py-2">
          {CHANNELS.map((ch, idx) => {
            const target = variant === "ridge" ? ch.ridge : ch.lasso;
            const isMuted = target === 0;
            const label = INSTRUMENT_LABELS[ch.key][lang];
            return (
              <div
                key={ch.key}
                className={`flex flex-col items-center h-full justify-between rounded-lg p-1.5 border ${
                  isMuted
                    ? "bg-[#0D131A] border-rose-500/30 opacity-60"
                    : "bg-[#17222D] border-white/10"
                }`}
              >
                {/* VU Meter */}
                <div className="w-full flex items-center justify-between text-[10px] font-mono-num px-1">
                  <span className={isMuted ? "text-rose-400 font-bold" : "text-emerald-400"}>
                    {isMuted ? "MUTE" : "ON"}
                  </span>
                  <span className="text-slate-400">{Math.round(target * 100)}%</span>
                </div>

                {/* Fader track */}
                <div className="relative w-3 flex-1 my-2 rounded-full bg-[#0B1016] border border-white/10 overflow-hidden">
                  {/* Raw level ghost */}
                  <div
                    className="absolute bottom-0 left-0 right-0 bg-slate-600/25"
                    style={{ height: `${ch.raw * 100}%` }}
                  />
                  {/* Animated active level */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 rounded-full"
                    style={{ backgroundColor: isMuted ? "#E11D48" : accent }}
                    initial={{ height: `${ch.raw * 100}%` }}
                    animate={{ height: `${target * 100}%` }}
                    transition={{
                      duration: reducedMotion ? 0 : 1.1,
                      delay: reducedMotion ? 0 : idx * 0.08,
                      ease: "easeOut",
                    }}
                  />
                </div>

                <span className="text-[10px] font-medium text-center text-slate-200 leading-tight truncate w-full">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  if (mode === "finale") {
    return (
      <div className="grid grid-cols-2 gap-3 w-full h-full bg-[#0C1218] p-3">
        {renderConsole("ridge", true)}
        {renderConsole("lasso", true)}
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#0C1218] p-2">
      {renderConsole(mode, false)}
    </div>
  );
};
