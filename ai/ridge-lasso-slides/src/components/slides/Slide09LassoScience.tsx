import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideProps } from "../../types/presentation";
import { MathFormula } from "../MathFormula";
import { t } from "../../utils/i18n";

export const Slide09LassoScience: React.FC<SlideProps> = ({ lang, stage }) => {
  const [wSample, setWSample] = useState(3);
  const wAbs = Math.abs(wSample);

  const toSvgX = (w: number) => 170 + (w / 4.5) * 140;
  const toSvgY = (y: number) => 175 - (y / 5) * 145;

  return (
    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#101820] text-[#F5F3ED] border-t-4 border-[#D97706]">
      <div>
        <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-amber-400">
          {t(lang, "09 / LASSO REGRESSIYA • L1 REGULYARIZATSIYA", "09 / LASSO REGRESSION • L1 REGULARIZATION")}
        </span>
        <h2 className="font-display text-4xl font-extrabold tracking-tight mt-1">
          {t(lang, "Lasso — tanlash orqali soddalik.", "Lasso — Simplicity through selection.")}
        </h2>
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1 my-3 items-stretch">
        <div className="col-span-6 flex flex-col justify-between gap-3">
          <div className="rounded-xl bg-[#16202B] border border-[#D97706]/40 p-4">
            <div className="text-xs font-bold text-amber-400 uppercase mb-1">
              Least Absolute Shrinkage and Selection Operator
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              {t(
                lang,
                "Lasso regressiya — bu optimallashtirish maqsadiga vaznlarning mutlaq qiymatlari (modullari) yig'indisidan iborat L1 jarimasini qo'shadigan usul.",
                "Lasso Regression adds an absolute-weight penalty (L1) to the optimization objective."
              )}
            </p>
          </div>

          {stage >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-[#0D131A] border border-[#D97706]/50 p-4 text-center"
            >
              <MathFormula
                tex="J(w,b) = \frac{1}{2m} \left[ \sum_{i=1}^{m} \left(\hat{y}^{(i)} - y^{(i)}\right)^2 + \lambda \sum_{j=1}^{p} |w_j| \right]"
                display
                className="text-lg text-white"
              />
              <div className="text-xs text-amber-300 mt-1">
                {t(
                  lang,
                  "Ridge'dagi wⱼ² o'rniga |wⱼ| ishlatiladi — bu chiziqli jarima.",
                  "Replaces wⱼ² from Ridge with |wⱼ| — a linear absolute-value penalty."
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
                {t(lang, "SONLI HISOB-KITOB (Bir xil nomzod: w = [4, 3, −2])", "NUMERICAL EXAMPLE (Same candidate: w = [4, 3, −2])")}
              </div>
              <div>m = 5, &nbsp; λ = 2, &nbsp; Σ(ŷ−y)² = 100</div>
              <div>Σ|wⱼ| = |4| + |3| + |−2| = 4 + 3 + 2 = <span className="text-amber-400 font-bold">9</span></div>
              <div>λΣ|wⱼ| = 2 × 9 = <span className="text-amber-400 font-bold">18</span></div>
              <div className="text-emerald-400 font-bold">
                J(w,b) = (100 + 18) / (2 × 5) = 11.8
              </div>
            </motion.div>
          )}

          {stage >= 3 && (
            <div className="rounded-xl bg-[#D97706]/15 border border-[#D97706]/40 p-3 text-xs text-slate-200">
              {t(
                lang,
                "Asosiy xususiyat: Lasso ba'zi vaznlarni aniq nolga (0) tenglashtira oladi. Bu siyrak (sparse) model va avtomatik xususiyat tanlash (feature selection) beradi.",
                "Key characteristic: Lasso can set some learned weights to exact zero, creating a sparse model with built-in feature selection."
              )}
            </div>
          )}
        </div>

        {/* Right: Interactive f(w) = |w| */}
        <div className="col-span-6 flex flex-col justify-between rounded-2xl bg-[#16202B] border border-white/10 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              f(w) = |w|
            </span>
            <span className="font-mono-num text-sm">
              w = {wSample} → |w| = <span className="text-amber-400 font-bold">{wAbs}</span>
            </span>
          </div>

          <svg viewBox="0 0 340 195" className="w-full flex-1 my-2">
            <line x1="20" y1="175" x2="320" y2="175" stroke="#334155" strokeWidth="1.5" />
            <line x1="170" y1="15" x2="170" y2="180" stroke="#334155" strokeWidth="1.5" />
            <polyline
              points={`${toSvgX(-4.2)},${toSvgY(4.2)} ${toSvgX(0)},${toSvgY(0)} ${toSvgX(4.2)},${toSvgY(4.2)}`}
              fill="none"
              stroke="#D97706"
              strokeWidth="3"
            />
            <circle cx={toSvgX(wSample)} cy={toSvgY(wAbs)} r="6.5" fill="#F5F3ED" stroke="#D97706" strokeWidth="2.5" />
            <text x={toSvgX(wSample) + 8} y={toSvgY(wAbs) - 6} fill="#FCD34D" fontSize="11" fontWeight="bold">
              ({wSample}, {wAbs})
            </text>
          </svg>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span>{t(lang, "Vazn qiymati w", "Weight value w")}</span>
              <span className="font-mono-num">1→1, 2→2, 3→3, 4→4, −4→4</span>
            </div>
            <input
              type="range"
              min={-4}
              max={4}
              step={1}
              value={wSample}
              onChange={(e) => setWSample(Number(e.target.value))}
              className="sci-slider w-full text-[#D97706] bg-white/15"
            />
            <p className="text-[11px] text-slate-400 mt-2">
              {t(
                lang,
                "Eslatma: 11.8 < 15.8 bo'lishi Lasso yaxshiroq degani emas — ularning jarima funksiyalari har xil.",
                "Note: 11.8 < 15.8 does not mean Lasso is better — the two methods use different penalty functions."
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="text-xs text-slate-400 flex justify-between">
        <span>{t(lang, "w = 0 bo'lishi xususiyat ushbu model bashoratida qatnashmasligini bildiradi", "A zero weight means the feature has no direct contribution in this fitted model")}</span>
        <span className="font-mono-num">{stage + 1} / 4</span>
      </div>
    </div>
  );
};
