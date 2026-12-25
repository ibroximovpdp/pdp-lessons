import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideProps } from "../../types/presentation";
import modelsData from "../../data/models.json";
import { VideoStage } from "../VideoStage";
import { StudioFallback } from "../StudioFallback";
import { FEATURE_LABELS, t } from "../../utils/i18n";

export const Slide08RidgeAction: React.FC<SlideProps> = ({ lang, stage, reducedMotion }) => {
  const [lamIdx, setLamIdx] = useState(4); // lambda = 80
  const olsWeights = modelsData.ols.weights;
  const ridgeEntry = modelsData.ridgePath[lamIdx];
  const maxAbs = Math.max(...olsWeights.map(Math.abs), 1);

  return (
    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#F5F3ED] text-[#18212B]">
      <div>
        <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-[#2563EB] font-bold">
          {t(lang, "08 / RIDGE AMALDA", "08 / RIDGE IN ACTION")}
        </span>
        <h2 className="font-display text-4xl font-extrabold tracking-tight mt-1">
          {t(lang, "Vaznlarni boshqaring. Ma'lumotni saqlang.", "Control the weights. Preserve the information.")}
        </h2>
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1 my-3 items-stretch">
        {/* Stage A: Real Model Coefficients */}
        <div className="col-span-6 flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t(lang, "HAQIQIY MODEL VAZNLARI (OLS vs RIDGE)", "ACTUAL MODEL WEIGHTS (OLS vs RIDGE)")}
            </span>
            <span className="font-mono-num text-sm font-bold text-[#2563EB]">
              λ = {ridgeEntry.lambda}
            </span>
          </div>

          <div className="space-y-2.5 my-2 flex-1 flex flex-col justify-center">
            {modelsData.meta.featureNames.map((fname, idx) => {
              const wOls = olsWeights[idx];
              const wRidge = ridgeEntry.weights[idx];
              const pctOls = (Math.abs(wOls) / maxAbs) * 100;
              const pctRidge = (Math.abs(wRidge) / maxAbs) * 100;
              return (
                <div key={fname} className="text-xs">
                  <div className="flex justify-between font-medium mb-0.5">
                    <span>{FEATURE_LABELS[fname][lang]}</span>
                    <span className="font-mono-num">
                      <span className="text-slate-400 mr-2">OLS: {wOls.toFixed(1)}</span>
                      <span className="text-[#2563EB] font-bold">Ridge: {wRidge.toFixed(1)}</span>
                    </span>
                  </div>
                  <div className="relative h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 left-0 bg-slate-300 rounded-full"
                      style={{ width: `${pctOls}%` }}
                    />
                    <div
                      className="absolute top-0 bottom-0 left-0 bg-[#2563EB] rounded-full transition-all duration-200"
                      style={{ width: `${pctRidge}%` }}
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
              max={modelsData.ridgePath.length - 1}
              step={1}
              value={lamIdx}
              onChange={(e) => setLamIdx(Number(e.target.value))}
              className="sci-slider w-full text-[#2563EB] bg-slate-200"
            />
            <div className="flex justify-between text-[11px] text-slate-500 mt-1">
              <span>λ = 0 (OLS)</span>
              <span>{t(lang, `Faol xususiyatlar: ${ridgeEntry.nonZeroCount}/7`, `Active features: ${ridgeEntry.nonZeroCount}/7`)}</span>
              <span>λ = 3500</span>
            </div>
          </div>
        </div>

        {/* Stage B & C: Video / Studio Analogy + Scientific Connection */}
        <div className="col-span-6 flex flex-col justify-between gap-3">
          {stage >= 1 ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 rounded-2xl overflow-hidden border border-slate-200 shadow-sm min-h-[220px]"
            >
              <VideoStage
                src="/videos/ridge.mp4"
                lang={lang}
                captionUz="Musiqa prodyuseri barcha kanallarni faol qoldirib, balandlikni pasaytiradi"
                captionEn="Music producer lowers excessive levels while keeping all channels active"
                fallback={<StudioFallback mode="ridge" lang={lang} reducedMotion={reducedMotion} />}
              />
            </motion.div>
          ) : (
            <div className="flex-1 rounded-2xl border border-dashed border-slate-300 flex items-center justify-center text-sm text-slate-400">
              {t(lang, "Keyingi bosqichda: Musiqa studiyasi analogiyasi", "Next stage: Music studio analogy")}
            </div>
          )}

          {stage >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-[#101820] text-[#F5F3ED] p-4 text-xs space-y-1.5"
            >
              <div className="font-bold text-blue-400 uppercase tracking-wider">
                {t(lang, "ANALOGIYA VA MATEMATIKA BOG'LIQLIGI", "SCIENTIFIC CONNECTION")}
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-slate-300">
                <span>• {t(lang, "Asboblar → Xususiyatlar (x)", "Instruments → Features (x)")}</span>
                <span>• {t(lang, "Ovoz balandligi → Vazn |w|", "Volume → Weight magnitude |w|")}</span>
                <span>• {t(lang, "Feyderni pasaytirish → L2 jarima", "Lowering faders → L2 penalty")}</span>
                <span>• {t(lang, "Yakuniy trek → Bashorat ŷ", "Final mix → Prediction ŷ")}</span>
              </div>
              <p className="text-emerald-400 font-semibold pt-1">
                {t(
                  lang,
                  "Ridge ortiqcha ta'sirni kamaytiradi, lekin barcha xususiyatlar ishtirokini saqlaydi.",
                  "Ridge reduces excessive influence while generally preserving feature participation."
                )}
              </p>
            </motion.div>
          )}
        </div>
      </div>

      <div className="text-xs text-slate-500 flex justify-between">
        <span>{t(lang, "Izoh: Ovoz balandligi vaznning ishorasini emas, faqat modulini (|w|) ifodalaydi", "Note: Volume represents magnitude |w|, not the sign of a weight")}</span>
        <span className="font-mono-num">{stage + 1} / 3</span>
      </div>
    </div>
  );
};
