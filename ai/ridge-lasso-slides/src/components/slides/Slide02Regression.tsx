import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideProps } from "../../types/presentation";
import modelsData from "../../data/models.json";
import { t } from "../../utils/i18n";

export const Slide02Regression: React.FC<SlideProps> = ({
  lang,
  stage,
  audienceEstimate,
  setAudienceEstimate,
}) => {
  const [inputVal, setInputVal] = useState(audienceEstimate ? String(audienceEstimate) : "280");
  const hero = modelsData.heroHouse.features;

  const saveEstimate = () => {
    const num = Number(inputVal);
    if (!Number.isNaN(num) && num > 0) {
      setAudienceEstimate(num);
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#F5F3ED] text-[#18212B]">
      {/* Header */}
      <div>
        <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-slate-500">
          {t(lang, "02 / ASOSLAR • REGRESSIYA NIMA?", "02 / FOUNDATIONS • WHAT IS REGRESSION?")}
        </span>
        <h2 className="font-display text-4xl font-extrabold tracking-tight mt-1">
          {t(lang, "Mashina sonni qanday bashorat qiladi?", "How can a machine predict a number?")}
        </h2>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-12 gap-6 flex-1 my-4 items-stretch">
        {/* Left: Hero House Card & Audience Estimate */}
        <div className="col-span-5 flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                {t(lang, "SINOV UYI (NAZORAT KUZATUVI)", "HELD-OUT HOUSE")}
              </span>
              {/* Architectural House SVG */}
              <svg width="42" height="34" viewBox="0 0 48 40" className="text-[#18212B]">
                <polygon points="24,2 46,18 2,18" fill="none" stroke="currentColor" strokeWidth="2.2" />
                <rect x="7" y="18" width="34" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" />
                <rect x="20" y="25" width="8" height="13" fill="#2563EB" opacity="0.25" stroke="#2563EB" strokeWidth="1.5" />
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-sm">
              <div className="rounded-lg bg-[#F5F3ED] p-2.5">
                <div className="text-xs text-slate-500">{t(lang, "Maydoni", "Area")}</div>
                <div className="font-display font-bold text-lg font-mono-num">{hero.area} m²</div>
              </div>
              <div className="rounded-lg bg-[#F5F3ED] p-2.5">
                <div className="text-xs text-slate-500">{t(lang, "Xonalar", "Rooms")}</div>
                <div className="font-display font-bold text-lg font-mono-num">{hero.rooms} ta</div>
              </div>
              <div className="rounded-lg bg-[#F5F3ED] p-2.5">
                <div className="text-xs text-slate-500">{t(lang, "Joylashuv balli", "Location")}</div>
                <div className="font-display font-bold text-lg font-mono-num">{hero.location} / 10</div>
              </div>
              <div className="rounded-lg bg-[#F5F3ED] p-2.5">
                <div className="text-xs text-slate-500">{t(lang, "Uy yoshi", "Age")}</div>
                <div className="font-display font-bold text-lg font-mono-num">{hero.age} {t(lang, "yil", "yrs")}</div>
              </div>
            </div>
          </div>

          {/* Audience Question */}
          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-sm font-bold text-[#18212B] mb-2">
              {t(lang, "Sizningcha, bu uy qancha turadi? ($ ming)", "How much do you think this house is worth? ($k)")}
            </p>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-mono-num">$</span>
                <input
                  type="number"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-[#F5F3ED] pl-7 pr-8 py-2 font-mono-num font-bold text-[#18212B] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500">k</span>
              </div>
              <button
                type="button"
                onClick={saveEstimate}
                className="rounded-lg bg-[#18212B] px-4 py-2 text-sm font-semibold text-[#F5F3ED] hover:bg-[#2563EB] transition"
              >
                {t(lang, "Saqlash", "Save")}
              </button>
            </div>
            {audienceEstimate !== null && (
              <p className="mt-2 text-xs font-medium text-emerald-700">
                {t(
                  lang,
                  `Auditoriya taxmini saqlandi: $${audienceEstimate}k (15-slaydda solishtiramiz!)`,
                  `Saved audience estimate: $${audienceEstimate}k (we will compare on Slide 15!)`
                )}
              </p>
            )}
          </div>
        </div>

        {/* Right: Concept & Historical Data */}
        <div className="col-span-7 flex flex-col justify-between gap-4">
          {stage >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-[#101820] text-[#F5F3ED] p-5"
            >
              <div className="text-xs font-mono-num uppercase tracking-wider text-amber-400 mb-1">
                {t(lang, "TA'RIF", "DEFINITION")}
              </div>
              <p className="text-base font-medium leading-relaxed">
                {t(
                  lang,
                  "Regressiya — bu kiruvchi xususiyatlar (x) asosida uzluksiz sonli qiymatni (y, masalan uy narxi) bashorat qiluvchi nazorat ostidagi mashinaviy o'rganish vazifasidir.",
                  "Regression is a supervised machine learning task that predicts a continuous numerical value (y, such as house price) from input features (x)."
                )}
              </p>
            </motion.div>
          )}

          {stage >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-white border border-slate-200 p-4 flex-1"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t(lang, "TARIXIY MA'LUMOTLAR JADVALI", "HISTORICAL DATASET")}
                </span>
                <div className="flex gap-3 text-xs">
                  <span className="px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] font-semibold">
                    x: {t(lang, "Xususiyatlar", "Features")}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold">
                    y: {t(lang, "Haqiqiy narx", "Target")}
                  </span>
                </div>
              </div>
              <table className="w-full text-xs font-mono-num text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-1.5">{t(lang, "Maydon", "Area")}</th>
                    <th className="py-1.5">{t(lang, "Xona", "Rooms")}</th>
                    <th className="py-1.5">{t(lang, "Joylashuv", "Loc")}</th>
                    <th className="py-1.5">{t(lang, "Yosh", "Age")}</th>
                    <th className="py-1.5 text-right text-emerald-700">{t(lang, "Narx (y)", "Price (y)")}</th>
                  </tr>
                </thead>
                <tbody>
                  {modelsData.sampleRows.slice(0, 4).map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-100">
                      <td className="py-1.5 text-[#2563EB]">{row.area} m²</td>
                      <td className="py-1.5 text-[#2563EB]">{row.rooms}</td>
                      <td className="py-1.5 text-[#2563EB]">{row.location}</td>
                      <td className="py-1.5 text-[#2563EB]">{row.age}</td>
                      <td className="py-1.5 text-right font-bold text-emerald-700">${row.price}k</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}

          {stage >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-2 gap-3"
            >
              <div className="rounded-xl bg-white border border-slate-200 p-3">
                <div className="text-xs font-bold text-[#2563EB] uppercase">
                  {t(lang, "O'quv jarayoni", "Learning Pipeline")}
                </div>
                <p className="text-xs text-slate-700 mt-1 font-medium">
                  {t(
                    lang,
                    "Tarixiy ma'lumot → Algoritm → O'qitilgan model → Yangi uy → Bashorat",
                    "Historical data → Algorithm → Fitted model → New input → Prediction"
                  )}
                </p>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3">
                <div className="text-xs font-bold text-amber-600 uppercase">
                  {t(lang, "Regressiya vs Klassifikatsiya", "Regression vs Classification")}
                </div>
                <p className="text-xs text-slate-700 mt-1">
                  {t(
                    lang,
                    "Klassifikatsiya toifani (Arzon / Qimmat), regressiya esa aniq sonni ($295.9k) topadi.",
                    "Classification predicts a category (Cheap / Expensive); regression predicts a number ($295.9k)."
                  )}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div className="text-xs text-slate-500 flex justify-between">
        <span>{t(lang, "Ma'lumotlar: sintetik uy-joy to'plami (m = 120 o'quv)", "Data: synthetic housing dataset (m = 120 train)")}</span>
        <span className="font-mono-num">{stage + 1} / 4</span>
      </div>
    </div>
  );
};
