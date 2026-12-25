import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideProps } from "../../types/presentation";
import modelsData from "../../data/models.json";
import { VideoStage } from "../VideoStage";
import { StudioFallback } from "../StudioFallback";
import { FEATURE_LABELS, t } from "../../utils/i18n";

export const Slide10LassoAction: React.FC<SlideProps> = ({ lang, stage, reducedMotion }) => {
  const [lamIdx, setLamIdx] = useState(8); // lambda = 1100 -> 5 active, 2 exact zeros
  const olsWeights = modelsData.ols.weights;
  const lassoEntry = modelsData.lassoPath[lamIdx];
  const maxAbs = Math.max(...olsWeights.map(Math.abs), 1);

  return (
    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#F5F3ED] text-[#18212B]">
      <div>
        <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-[#D97706] font-bold">
          {t(lang, "10 / LASSO AMALDA", "10 / LASSO IN ACTION")}
        </span>
        <h2 className="font-display text-4xl font-extrabold tracking-tight mt-1">
          {t(lang, "Ba'zi vaznlarni kamaytiring. Boshqalarini olib tashlang.", "Reduce some weights. Remove others from the prediction.")}
        </h2>
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1 my-3 items-stretch">
        {/* Stage A: Interactive Lasso Coefficients */}
        <div className="col-span-6 flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t(lang, "LASSO VAZNLARI (ANIQ NOLLAR)", "LASSO WEIGHTS (EXACT ZEROS)")}
            </span>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono-num px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">
                {t(lang, `Faol: ${lassoEntry.nonZeroCount}/7`, `Active: ${lassoEntry.nonZeroCount}/7`)}
              </span>
              <span className="font-mono-num text-sm font-bold text-[#D97706]">
                λ = {lassoEntry.lambda}
              </span>
            </div>
          </div>

          <div className="space-y-2 my-2 flex-1 flex flex-col justify-center">
            {modelsData.meta.featureNames.map((fname, idx) => {
              const wLasso = lassoEntry.weights[idx];
              const isZero = Math.abs(wLasso) < 1e-7;
              const pct = (Math.abs(wLasso) / maxAbs) * 100;
              return (
                <div
                  key={fname}
                  className={`text-xs rounded-lg px-2 py-1 transition ${
                    isZero ? "bg-rose-50/70 opacity-60" : ""
                  }`}
                >
                  <div className="flex justify-between font-medium mb-0.5">
                    <span className={isZero ? "line-through text-slate-400" : "text-[#18212B]"}>
                      {FEATURE_LABELS[fname][lang]}
                    </span>
                    <span className="font-mono-num">
                      {isZero ? (
                        <span className="text-rose-600 font-bold">0.00 (MUTE)</span>
                      ) : (
                        <span className="text-[#D97706] font-bold">{wLasso.toFixed(2)}</span>
                      )}
                    </span>
                  </div>
                  <div className="relative h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-200"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: isZero ? "#E11D48" : "#D97706",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div>
            <input
              type="range"
              min={0}
              max={modelsData.lassoPath.length - 1}
              step={1}
              value={lamIdx}
              onChange={(e) => setLamIdx(Number(e.target.value))}
              className="sci-slider w-full text-[#D97706] bg-slate-200"
            />
            <div className="flex justify-between text-[11px] text-slate-500 mt-1">
              <span>λ = 0</span>
              <span>
                {t(lang, `Sinov uyi bashorati: $${lassoEntry.heroPred}k`, `Held-out prediction: $${lassoEntry.heroPred}k`)}
              </span>
              <span>λ = 3500</span>
            </div>
          </div>
        </div>

        {/* Stage B & C: Video / Studio Analogy */}
        <div className="col-span-6 flex flex-col justify-between gap-3">
          {stage >= 1 ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 rounded-2xl overflow-hidden border border-slate-200 shadow-sm min-h-[220px]"
            >
              <VideoStage
                src="/videos/lasso.mp4"
                lang={lang}
                captionUz="Prodyuser keraksiz kanallarni butunlay o'chiradi (MUTE)"
                captionEn="Producer mutes selected channels completely while keeping others active"
                fallback={<StudioFallback mode="lasso" lang={lang} reducedMotion={reducedMotion} />}
              />
            </motion.div>
          ) : (
            <div className="flex-1 rounded-2xl border border-dashed border-slate-300 flex items-center justify-center text-sm text-slate-400">
              {t(lang, "Keyingi bosqichda: Lasso musiqa studiyasi", "Next stage: Lasso music studio")}
            </div>
          )}

          {stage >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-[#101820] text-[#F5F3ED] p-4 text-xs space-y-1.5"
            >
              <div className="font-bold text-amber-400 uppercase tracking-wider">
                {t(lang, "ANALOGIYA VA MATEMATIKA BOG'LIQLIGI", "SCIENTIFIC CONNECTION")}
              </div>
              <p className="text-slate-300 leading-relaxed">
                {t(
                  lang,
                  "O'chirilgan (MUTE) kanal — vazni aniq nolga (w = 0) teng bo'lgan xususiyat. Qolgan faol kanallar esa yakuniy bashoratda ishtirok etishda davom etadi.",
                  "A muted channel represents a feature whose fitted weight is exactly zero. Remaining channels continue contributing."
                )}
              </p>
              <p className="text-emerald-400 font-semibold">
                {t(
                  lang,
                  "Lasso murakkablikni nazorat qiladi va avtomatik xususiyat tanlashni amalga oshiradi.",
                  "Lasso controls complexity and can perform feature selection."
                )}
              </p>
            </motion.div>
          )}
        </div>
      </div>

      <div className="text-xs text-slate-500 flex justify-between">
        <span>{t(lang, "Haddan tashqari katta λ foydali xususiyatlarni ham o'chirib yuborishi mumkin", "Excessive λ may remove useful feature contributions")}</span>
        <span className="font-mono-num">{stage + 1} / 3</span>
      </div>
    </div>
  );
};
