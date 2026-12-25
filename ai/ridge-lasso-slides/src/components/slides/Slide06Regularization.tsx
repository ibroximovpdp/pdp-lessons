import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideProps } from "../../types/presentation";
import { MathFormula } from "../MathFormula";
import { t } from "../../utils/i18n";

export const Slide06Regularization: React.FC<SlideProps> = ({ lang, stage }) => {
  const [lambda, setLambda] = useState(2);

  // Mathematically valid 1D quadratic toy example:
  // Unregularized min at z = 4: data_loss(w) = 0.5 * (w - 4)^2
  // Ridge penalty: (lambda / (2*m)) * w^2 with m = 5 => (lambda / 10) * w^2
  // Optimal w*(lambda) = 4 / (1 + lambda / 5)
  const m = 5;
  const z = 4.0;
  const wOpt = z / (1 + lambda / m);
  const dataLoss = 0.5 * (wOpt - z) * (wOpt - z) + 2.0;
  const penalty = (lambda / (2 * m)) * wOpt * wOpt;
  const totalCost = dataLoss + penalty;

  return (
    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#101820] text-[#F5F3ED]">
      <div>
        <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-slate-400">
          {t(lang, "06 / YECHIM • REGULYARIZATSIYA VA LAMBDA", "06 / SOLUTION • REGULARIZATION & LAMBDA")}
        </span>
        <h2 className="font-display text-4xl font-extrabold tracking-tight mt-1">
          {t(lang, "Agar katta vaznlar uchun jarima bo'lsa-chi?", "What if large weights had a cost?")}
        </h2>
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1 my-3 items-stretch">
        {/* Left: Formula Transformation & Lambda explanation */}
        <div className="col-span-6 flex flex-col justify-between rounded-2xl bg-[#16202B] border border-white/10 p-5">
          <div className="space-y-4">
            <div className="rounded-xl bg-[#0D131A] p-4 border border-white/10">
              <div className="text-xs text-slate-400 mb-2">
                {t(lang, "OPTIMALLASHTIRISH MAQSADINI O'ZGARTIRISH", "MODIFYING THE OPTIMIZATION OBJECTIVE")}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-lg font-display font-bold">
                <span className="text-slate-300">
                  {t(lang, "Yangi xarajat =", "Regularized cost =")}
                </span>
                <span className="px-2.5 py-1 rounded bg-slate-700/60 text-slate-100">
                  {t(lang, "Bashorat xatosi", "Prediction error")}
                </span>
                {stage >= 1 && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-2"
                  >
                    <span className="text-amber-400">+</span>
                    <span className="px-2.5 py-1 rounded bg-[#2563EB]/25 border border-[#2563EB] text-blue-300">
                      {t(lang, "λ × Vazn jarimasi", "λ × Weight penalty")}
                    </span>
                  </motion.span>
                )}
              </div>
            </div>

            {stage >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl bg-white/5 p-4 text-xs space-y-2"
              >
                <div className="font-bold text-amber-400 uppercase tracking-wider">
                  {t(lang, "λ (Lambda) — Regulyarizatsiya kuchi", "λ (Lambda) — Regularization Strength")}
                </div>
                <ul className="space-y-1 text-slate-300 list-disc list-inside">
                  <li>
                    {t(lang, "λ — giperparametr (model o'rganmaydi, biz tanlaymiz).", "λ is a hyperparameter chosen before fitting.")}
                  </li>
                  <li>
                    {t(lang, "λ = 0 bo'lganda jarima yo'qoladi (oddiy chiziqli regressiya).", "λ = 0 removes the penalty (ordinary linear regression).")}
                  </li>
                  <li>
                    {t(lang, "λ oshgani sari vaznlar kichrayadi; haddan tashqari katta λ underfittingga olib keladi.", "Increasing λ shrinks weights; excessive λ causes underfitting.")}
                  </li>
                </ul>
              </motion.div>
            )}
          </div>

          {stage >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-2 gap-3 mt-3"
            >
              <div className="rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/50 p-3.5">
                <div className="font-display font-bold text-blue-400 text-sm">Ridge (L2)</div>
                <MathFormula tex="\lambda \sum_{j=1}^p w_j^2" className="text-sm text-white block mt-1" />
                <p className="text-[11px] text-slate-300 mt-1">
                  {t(lang, "Vaznlar kvadratiga jarima", "Squared weight penalty")}
                </p>
              </div>
              <div className="rounded-xl bg-[#D97706]/15 border border-[#D97706]/50 p-3.5">
                <div className="font-display font-bold text-amber-400 text-sm">Lasso (L1)</div>
                <MathFormula tex="\lambda \sum_{j=1}^p |w_j|" className="text-sm text-white block mt-1" />
                <p className="text-[11px] text-slate-300 mt-1">
                  {t(lang, "Vaznlar moduliga jarima", "Absolute weight penalty")}
                </p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Right: Interactive Lambda Simulator */}
        <div className="col-span-6 flex flex-col justify-between rounded-2xl bg-[#16202B] border border-white/10 p-5">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono-num uppercase tracking-wider text-slate-400">
                {t(lang, "JONLI LAMBDA SIMULYATORI (m = 5)", "LIVE LAMBDA SIMULATOR (m = 5)")}
              </span>
              <span className="font-mono-num text-lg font-bold text-amber-400">
                λ = {lambda.toFixed(1)}
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={20}
              step={0.5}
              value={lambda}
              onChange={(e) => setLambda(Number(e.target.value))}
              className="sci-slider w-full text-amber-400 bg-white/15 mb-5"
            />

            {/* Visual Bars */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>{t(lang, "Optimal vazn |w*|", "Optimal weight |w*|")}</span>
                  <span className="font-mono-num font-bold text-blue-400">{wOpt.toFixed(2)}</span>
                </div>
                <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-[#2563EB] transition-all duration-150"
                    style={{ width: `${(wOpt / 4) * 100}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>{t(lang, "Ma'lumotga moslashish xatosi", "Data-fitting loss")}</span>
                  <span className="font-mono-num font-bold text-slate-200">{dataLoss.toFixed(2)}</span>
                </div>
                <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-slate-400 transition-all duration-150"
                    style={{ width: `${Math.min(100, (dataLoss / 12) * 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>{t(lang, "Jarima miqdori", "Weight penalty")}</span>
                  <span className="font-mono-num font-bold text-amber-400">{penalty.toFixed(2)}</span>
                </div>
                <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-[#D97706] transition-all duration-150"
                    style={{ width: `${Math.min(100, (penalty / 12) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#0D131A] p-4 border border-white/10 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-300">
              {t(lang, "Umumiy regulyarizatsiyalangan xarajat:", "Total regularized cost:")}
            </span>
            <span className="font-display font-black text-2xl font-mono-num text-emerald-400">
              {totalCost.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="text-xs text-slate-400 flex justify-between">
        <span>{t(lang, "Regulyarizatsiya umumlashtirishni yaxshilashi mumkin, lekin har doim kafolatlamaydi", "Regularization may improve generalization, though it does not guarantee it")}</span>
        <span className="font-mono-num">{stage + 1} / 4</span>
      </div>
    </div>
  );
};
