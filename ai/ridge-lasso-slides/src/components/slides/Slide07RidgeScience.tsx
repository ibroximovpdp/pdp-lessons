import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideProps } from "../../types/presentation";
import { MathFormula } from "../MathFormula";
import { t } from "../../utils/i18n";

export const Slide07RidgeScience: React.FC<SlideProps> = ({ lang, stage }) => {
  const [wSample, setWSample] = useState(3);
  const wSq = wSample * wSample;

  // SVG for f(w) = w^2 on [-4.5, 4.5]
  const toSvgX = (w: number) => 170 + (w / 4.5) * 140;
  const toSvgY = (y: number) => 175 - (y / 20) * 150;

  const parabolaPath = Array.from({ length: 61 }, (_, i) => {
    const w = -4.2 + (i / 60) * 8.4;
    return `${i === 0 ? "M" : "L"} ${toSvgX(w).toFixed(1)} ${toSvgY(w * w).toFixed(1)}`;
  }).join(" ");

  return (
    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#101820] text-[#F5F3ED] border-t-4 border-[#2563EB]">
      <div>
        <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-blue-400">
          {t(lang, "07 / RIDGE REGRESSIYA • L2 REGULYARIZATSIYA", "07 / RIDGE REGRESSION • L2 REGULARIZATION")}
        </span>
        <h2 className="font-display text-4xl font-extrabold tracking-tight mt-1">
          {t(lang, "Ridge — kichraytirish orqali barqarorlik.", "Ridge — Stability through shrinkage.")}
        </h2>
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1 my-3 items-stretch">
        {/* Left: Definition, Formula, Numerical Example */}
        <div className="col-span-6 flex flex-col justify-between gap-3">
          <div className="rounded-xl bg-[#16202B] border border-[#2563EB]/40 p-4">
            <div className="text-xs font-bold text-blue-400 uppercase mb-1">
              {t(lang, "ILMIY TA'RIF", "SCIENTIFIC DEFINITION")}
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              {t(
                lang,
                "Ridge regressiya — bu optimallashtirish maqsadiga vaznlar kvadratlari yig'indisidan iborat jarimani (L2) qo'shadigan chiziqli regressiya usulidir.",
                "Ridge Regression is a linear regression method that adds a squared-weight penalty (L2) to the optimization objective."
              )}
            </p>
          </div>

          {stage >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-[#0D131A] border border-[#2563EB]/50 p-4 text-center"
            >
              <MathFormula
                tex="J(w,b) = \frac{1}{2m} \left[ \sum_{i=1}^{m} \left(\hat{y}^{(i)} - y^{(i)}\right)^2 + \lambda \sum_{j=1}^{p} w_j^2 \right]"
                display
                className="text-lg text-white"
              />
              <div className="text-xs text-blue-300 mt-1">
                {t(
                  lang,
                  "Birinchi yig'indi m ta kuzatuv xatolari, ikkinchisi p ta vazn kvadratlari (b jarimaga tortilmaydi).",
                  "First sum runs over m observations; second sum runs over p features (b is not penalized)."
                )}
              </div>
            </motion.div>
          )}

          {stage >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-[#16202B] border border-white/10 p-4 text-xs font-mono-num space-y-1"
            >
              <div className="font-sans font-bold text-amber-400 uppercase tracking-wider text-[11px]">
                {t(lang, "SONLI HISOB-KITOB (Nomzod vaznlarni baholash)", "NUMERICAL EXAMPLE (Candidate evaluation)")}
              </div>
              <div>w = [4, 3, −2], &nbsp; m = 5, &nbsp; λ = 2, &nbsp; Σ(ŷ−y)² = 100</div>
              <div>Σwⱼ² = 4² + 3² + (−2)² = 16 + 9 + 4 = <span className="text-blue-400 font-bold">29</span></div>
              <div>λΣwⱼ² = 2 × 29 = <span className="text-blue-400 font-bold">58</span></div>
              <div className="text-emerald-400 font-bold">
                J(w,b) = (100 + 58) / (2 × 5) = 15.8
              </div>
            </motion.div>
          )}

          {stage >= 3 && (
            <div className="rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/40 p-3 text-xs text-slate-200">
              {t(
                lang,
                "Asosiy natija: Ridge vaznlarni nolga yaqinlashtirib kichraytiradi, lekin odatda barcha xususiyatlarni modelda saqlab qoladi.",
                "Key result: Ridge shrinks weights toward zero while generally retaining all features in the model."
              )}
            </div>
          )}
        </div>

        {/* Right: Interactive f(w) = w^2 */}
        <div className="col-span-6 flex flex-col justify-between rounded-2xl bg-[#16202B] border border-white/10 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
              f(w) = w²
            </span>
            <span className="font-mono-num text-sm">
              w = {wSample} → w² = <span className="text-blue-400 font-bold">{wSq}</span>
            </span>
          </div>

          <svg viewBox="0 0 340 195" className="w-full flex-1 my-2">
            <line x1="20" y1="175" x2="320" y2="175" stroke="#334155" strokeWidth="1.5" />
            <line x1="170" y1="15" x2="170" y2="180" stroke="#334155" strokeWidth="1.5" />
            <path d={parabolaPath} fill="none" stroke="#2563EB" strokeWidth="3" />
            <circle cx={toSvgX(wSample)} cy={toSvgY(wSq)} r="6.5" fill="#F5F3ED" stroke="#2563EB" strokeWidth="2.5" />
            <text x={toSvgX(wSample) + 8} y={toSvgY(wSq) - 6} fill="#93C5FD" fontSize="11" fontWeight="bold">
              ({wSample}, {wSq})
            </text>
          </svg>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span>{t(lang, "Vazn qiymati w", "Weight value w")}</span>
              <span className="font-mono-num">1→1, 2→4, 3→9, 4→16, −4→16</span>
            </div>
            <input
              type="range"
              min={-4}
              max={4}
              step={1}
              value={wSample}
              onChange={(e) => setWSample(Number(e.target.value))}
              className="sci-slider w-full text-[#2563EB] bg-white/15"
            />
            <p className="text-[11px] text-slate-400 mt-2">
              {t(
                lang,
                "Kattaroq vaznlar kvadrat tufayli nomutanosib ravishda katta jarima oladi.",
                "Larger absolute weights receive disproportionately larger penalties."
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="text-xs text-slate-400 flex justify-between">
        <span>{t(lang, "Korrelyatsiyali xususiyatlar ko'p bo'lganda Ridge juda foydali", "Ridge is especially useful when many features are correlated")}</span>
        <span className="font-mono-num">{stage + 1} / 4</span>
      </div>
    </div>
  );
};
