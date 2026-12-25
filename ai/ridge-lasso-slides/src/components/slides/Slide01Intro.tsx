import React from "react";
import { motion } from "framer-motion";
import { SlideProps } from "../../types/presentation";
import { VideoStage } from "../VideoStage";
import { t } from "../../utils/i18n";

const TRAIN_PTS = [
  { x: 40, y: 170 },
  { x: 80, y: 145 },
  { x: 120, y: 152 },
  { x: 165, y: 112 },
  { x: 210, y: 118 },
  { x: 255, y: 80 },
  { x: 300, y: 74 },
  { x: 345, y: 55 },
];
const UNSEEN_PT = { x: 235, y: 98 };

export const Slide01Intro: React.FC<SlideProps> = ({ lang, stage, reducedMotion }) => {
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-10 bg-[#101820] text-[#F5F3ED] overflow-hidden">
      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #F5F3ED 1px, transparent 1px), linear-gradient(to bottom, #F5F3ED 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Top Tag */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs font-mono-num uppercase tracking-[0.22em] text-slate-400">
          {t(lang, "01 / KIRISH • MASHINAVIY O'RGANISH", "01 / OPENING • MACHINE LEARNING")}
        </span>
        <span className="text-xs font-mono-num text-slate-400">
          {t(lang, "Asosiy savol", "Opening Question")}
        </span>
      </div>

      {/* Main Split Stage */}
      <div className="relative z-10 grid grid-cols-12 gap-8 items-center flex-1 my-2">
        {/* Left: Title & Story */}
        <div className="col-span-6 flex flex-col justify-center space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.5 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2">
              {t(lang, "Mashina haddan tashqari ko'p o'rganishi mumkinmi?", "Can a machine learn too much?")}
            </p>
            <h1 className="font-display text-5xl xl:text-6xl font-black tracking-tight leading-[1.03] text-[#F5F3ED]">
              RIDGE &amp; LASSO
            </h1>
            <p className="mt-2 text-2xl font-display font-semibold text-amber-400">
              {t(lang, "Kamroq o'rganish san'ati.", "The Art of Learning Less.")}
            </p>
          </motion.div>

          {stage >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border-l-2 border-slate-500 pl-4 text-sm text-slate-300 leading-relaxed"
            >
              {t(
                lang,
                "Model tarixiy uy narxlarini o'rganadi. Ammo shovqinli nuqtalarni ham yodlab olsa, yangi uylarda xato qiladi.",
                "A model learns from historical house prices. Yet if it memorizes noisy observations, it fails on unseen houses."
              )}
            </motion.div>
          )}

          {stage >= 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-xl bg-white/5 border border-white/10 p-4"
            >
              <p className="text-base font-display font-bold text-emerald-400">
                {t(
                  lang,
                  "Agar kamroq o'rganish yaxshiroq bashorat qilishga yordam bersa-chi?",
                  "What if learning less could help us predict better?"
                )}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {t(
                  lang,
                  "Gap foydali ma'lumotdan voz kechishda emas — shovqinni eslab qolishni cheklashda.",
                  "This is not about ignoring useful data — it is about preventing the model from fitting noise."
                )}
              </p>
            </motion.div>
          )}
        </div>

        {/* Right: Video / Scientific SVG Fallback */}
        <div className="col-span-6 h-[380px] rounded-2xl border border-white/10 bg-[#0B1117] overflow-hidden shadow-2xl">
          <VideoStage
            src="/videos/intro.mp4"
            lang={lang}
            captionUz="Uy narxlari: oddiy chiziq vs shovqinga moslashgan murakkab egri chiziq"
            captionEn="House prices: simple line vs overly complex curve fitting noise"
            fallback={
              <div className="w-full h-full flex flex-col justify-between p-5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono-num">
                    {t(lang, "UY NARXI MODELI (SIMULYATSIYA)", "HOUSE PRICE MODEL (SIMULATION)")}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-0.5 bg-slate-400 inline-block" />
                      {t(lang, "Oddiy", "Simple")}
                    </span>
                    {stage >= 2 && (
                      <span className="flex items-center gap-1.5 text-rose-400">
                        <span className="w-2.5 h-0.5 bg-rose-500 inline-block" />
                        {t(lang, "Shovqinga moslashgan", "Overfit")}
                      </span>
                    )}
                  </div>
                </div>

                <svg viewBox="0 0 380 210" className="w-full h-full">
                  {/* Miniature architectural house */}
                  <g transform="translate(18, 16)" opacity="0.85">
                    <polygon points="24,4 46,20 2,20" fill="none" stroke="#F5F3ED" strokeWidth="1.5" />
                    <rect x="6" y="20" width="36" height="24" fill="none" stroke="#F5F3ED" strokeWidth="1.5" />
                    <rect x="19" y="29" width="10" height="15" fill="none" stroke="#2563EB" strokeWidth="1.3" />
                  </g>

                  {/* Axes */}
                  <line x1="30" y1="190" x2="365" y2="190" stroke="#334155" strokeWidth="1.5" />
                  <line x1="30" y1="20" x2="30" y2="190" stroke="#334155" strokeWidth="1.5" />

                  {/* Simple linear regression line (stage >= 1) */}
                  {stage >= 1 && (
                    <motion.line
                      x1="35"
                      y1="175"
                      x2="355"
                      y2="50"
                      stroke="#94A3B8"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: reducedMotion ? 0 : 0.9 }}
                    />
                  )}

                  {/* Overly complex wiggly curve (stage >= 2) */}
                  {stage >= 2 && (
                    <motion.path
                      d="M 40 170 C 60 120, 70 140, 80 145 C 95 155, 110 170, 120 152 C 135 120, 150 90, 165 112 C 185 140, 195 145, 210 118 C 225 45, 240 50, 255 80 C 275 110, 285 60, 300 74 C 318 90, 330 42, 345 55"
                      fill="none"
                      stroke="#E11D48"
                      strokeWidth="2.5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: reducedMotion ? 0 : 1.2 }}
                    />
                  )}

                  {/* Historical training points */}
                  {TRAIN_PTS.map((pt, i) => (
                    <motion.circle
                      key={i}
                      cx={pt.x}
                      cy={pt.y}
                      r="5"
                      fill="#F5F3ED"
                      stroke="#101820"
                      strokeWidth="1.5"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: reducedMotion ? 0 : i * 0.05 }}
                    />
                  ))}

                  {/* Unseen observation (stage >= 3) */}
                  {stage >= 3 && (
                    <g>
                      <motion.circle
                        cx={UNSEEN_PT.x}
                        cy={UNSEEN_PT.y}
                        r="7"
                        fill="#10B981"
                        stroke="#F5F3ED"
                        strokeWidth="2"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      />
                      {/* Error gap to wiggly curve */}
                      <line
                        x1={UNSEEN_PT.x}
                        y1={UNSEEN_PT.y}
                        x2={UNSEEN_PT.x}
                        y2={58}
                        stroke="#E11D48"
                        strokeWidth="2"
                        strokeDasharray="3 2"
                      />
                      <text
                        x={UNSEEN_PT.x + 10}
                        y={UNSEEN_PT.y + 4}
                        fill="#10B981"
                        fontSize="11"
                        fontWeight="bold"
                      >
                        {t(lang, "Yangi uy", "Unseen")}
                      </text>
                    </g>
                  )}
                </svg>
              </div>
            }
          />
        </div>
      </div>

      {/* Bottom hint */}
      <div className="relative z-10 flex items-center justify-between text-xs text-slate-400">
        <span>
          {t(lang, "Keyingi bosqich uchun Space yoki → tugmasini bosing", "Press Space or → for the next stage")}
        </span>
        <span className="font-mono-num">
          {t(lang, `Bosqich ${stage + 1} / 4`, `Stage ${stage + 1} / 4`)}
        </span>
      </div>
    </div>
  );
};
