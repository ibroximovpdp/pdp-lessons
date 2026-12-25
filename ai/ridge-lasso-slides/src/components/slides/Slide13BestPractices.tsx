import React, { useState } from "react";
import { SlideProps } from "../../types/presentation";
import { MathFormula } from "../MathFormula";
import modelsData from "../../data/models.json";
import { t } from "../../utils/i18n";

export const Slide13BestPractices: React.FC<SlideProps> = ({ lang, stage }) => {
  const [scaled, setScaled] = useState(false);

  const areaMean = modelsData.scaler.means[0];
  const areaStd = modelsData.scaler.stds[0];
  const roomsMean = modelsData.scaler.means[1];
  const roomsStd = modelsData.scaler.stds[1];

  return (
    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#F5F3ED] text-[#18212B]">
      <div>
        <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-slate-500">
          {t(lang, "13 / AMALIYOT • TO'G'RI QO'LLASH", "13 / PRACTICE • USING REGULARIZATION CORRECTLY")}
        </span>
        <h2 className="font-display text-4xl font-extrabold tracking-tight mt-1">
          {t(lang, "Eng kuchli jarimadan ko'ra, to'g'ri jarima muhimroq.", "The right penalty matters more than the strongest penalty.")}
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-5 flex-1 my-4 items-stretch">
        {/* Stage A: Feature Scaling */}
        <div className="flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                {t(lang, "1. XUSUSIYATLARNI MASSHTABLASH", "1. FEATURE SCALING")}
              </span>
              <button
                type="button"
                onClick={() => setScaled((s) => !s)}
                className="px-2.5 py-1 rounded bg-[#18212B] text-white text-[11px] font-semibold hover:bg-[#2563EB] transition"
              >
                {scaled ? t(lang, "Asl holat", "Raw") : t(lang, "Standartlashtirish", "Standardize")}
              </button>
            </div>
            <MathFormula tex="x_{\text{std}} = \frac{x - \mu}{\sigma}" display className="text-base" />
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              {t(
                lang,
                "Maydon (m²) va xonalar soni turlicha birliklarda. Masshtablashsiz jarima adolatsiz taqsimlanadi. μ va σ faqat o'quv to'plamidan olinadi!",
                "Area (m²) and rooms have different scales. Without scaling, penalties are unfair. Fit μ and σ on training data only!"
              )}
            </p>
          </div>

          <div className="rounded-xl bg-[#F5F3ED] p-3 text-xs font-mono-num space-y-2 mt-3">
            <div>
              <div className="flex justify-between">
                <span>{t(lang, "Maydon", "Area")}</span>
                <span>{scaled ? "μ=0, σ=1.0" : `μ=${areaMean.toFixed(0)} m², σ=${areaStd.toFixed(1)}`}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 mt-1 overflow-hidden">
                <div
                  className="h-full bg-[#2563EB] transition-all duration-300"
                  style={{ width: scaled ? "45%" : "95%" }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between">
                <span>{t(lang, "Xonalar", "Rooms")}</span>
                <span>{scaled ? "μ=0, σ=1.0" : `μ=${roomsMean.toFixed(1)}, σ=${roomsStd.toFixed(1)}`}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 mt-1 overflow-hidden">
                <div
                  className="h-full bg-emerald-600 transition-all duration-300"
                  style={{ width: scaled ? "45%" : "18%" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stage B: Choosing Lambda via CV */}
        <div
          className={`flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-5 shadow-sm transition-opacity ${
            stage >= 1 ? "opacity-100" : "opacity-30"
          }`}
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
              {t(lang, "2. KROSS-VALIDATSIYA (λ TANLASH)", "2. CHOOSING λ VIA CV")}
            </span>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              {t(
                lang,
                "λ qiymati test to'plamida emas, balki K-qismli kross-validatsiya (K-fold CV) yordamida o'quv to'plami ichida tanlanadi.",
                "Select λ using K-fold cross-validation on training data. Keep the test set strictly isolated until final evaluation."
              )}
            </p>
          </div>

          <div className="space-y-1.5 my-3">
            {[0, 1, 2, 3, 4].map((fold) => (
              <div key={fold} className="grid grid-cols-5 gap-1">
                {[0, 1, 2, 3, 4].map((col) => (
                  <div
                    key={col}
                    className={`h-4 rounded text-[9px] font-mono-num flex items-center justify-center font-bold ${
                      col === fold ? "bg-amber-500 text-white" : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {col === fold ? "VAL" : "TR"}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-[#101820] text-[#F5F3ED] p-2.5 text-[11px] font-mono-num text-center">
            Train → K-Fold CV → Best λ → Test
          </div>
        </div>

        {/* Stage C: Bias-Variance Tradeoff */}
        <div
          className={`flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-5 shadow-sm transition-opacity ${
            stage >= 2 ? "opacity-100" : "opacity-30"
          }`}
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              {t(lang, "3. BIAS VA VARIANCE MUVOZANATI", "3. BIAS-VARIANCE TRADEOFF")}
            </span>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              {t(
                lang,
                "Kuchsiz λ shovqinga sezgirlikni (yuqori variance) qoldiradi. Kuchliroq λ variance'ni kamaytiradi, lekin haddan oshsa bias'ni (underfitting) oshiradi.",
                "Weak λ leaves high variance; stronger λ reduces variance but excessive λ increases bias (underfitting)."
              )}
            </p>
          </div>

          <svg viewBox="0 0 240 130" className="w-full my-2">
            <line x1="25" y1="110" x2="225" y2="110" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="25" y1="15" x2="25" y2="110" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Bias^2 increasing */}
            <path d="M 30 102 Q 130 98 220 35" fill="none" stroke="#2563EB" strokeWidth="2" />
            {/* Variance decreasing */}
            <path d="M 30 30 Q 100 92 220 102" fill="none" stroke="#D97706" strokeWidth="2" />
            {/* Total Error U-curve */}
            <path d="M 30 22 Q 115 112 220 26" fill="none" stroke="#E11D48" strokeWidth="2.5" strokeDasharray="4 2" />
            <text x="165" y="45" fontSize="9" fill="#2563EB" fontWeight="bold">Bias²</text>
            <text x="42" y="42" fontSize="9" fill="#D97706" fontWeight="bold">Variance</text>
            <text x="100" y="20" fontSize="9" fill="#E11D48" fontWeight="bold">{t(lang, "Umumiy xato (konsept)", "Total Error (conceptual)")}</text>
          </svg>

          <div className="text-[11px] text-slate-500">
            {t(lang, "Konseptual illyustratsiya: optimal λ ma'lumotga bog'liq.", "Conceptual illustration: optimal λ is dataset-dependent.")}
          </div>
        </div>
      </div>

      <div className="text-xs text-slate-500 flex justify-between">
        <span>{t(lang, "Har doim StandardScaler + modelni scikit-learn Pipeline ichida ishlating", "Always combine StandardScaler + model inside a scikit-learn Pipeline")}</span>
        <span className="font-mono-num">{stage + 1} / 3</span>
      </div>
    </div>
  );
};
