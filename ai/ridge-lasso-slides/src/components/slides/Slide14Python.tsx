import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideProps } from "../../types/presentation";
import modelsData from "../../data/models.json";
import { t } from "../../utils/i18n";

const CODE_SNIPPETS = [
  `# 1-2. Ma'lumotlarni ajratish (m_train = 120, n_test = 40)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42
)`,
  `# 3-4. Pipeline va Cross-Validation orqali o'qitish
ridge_pipe = Pipeline([("scaler", StandardScaler()),
                       ("model", Ridge(alpha=lam))])
lasso_pipe = Pipeline([("scaler", StandardScaler()),
                       ("model", Lasso(alpha=lam / (2 * len(y_train))))])
ridge_pipe.fit(X_train, y_train)
lasso_pipe.fit(X_train, y_train)`,
  `# 5-6. Bashorat va baholash
y_pred = ridge_pipe.predict(X_test)
rmse = root_mean_squared_error(y_test, y_pred)`,
];

export const Slide14Python: React.FC<SlideProps> = ({ lang, stage }) => {
  const [selectedModel, setSelectedModel] = useState<"ols" | "ridge" | "lasso">("lasso");
  const { ols, bestRidge, bestLasso, testScatter } = modelsData;

  const minVal = 80;
  const maxVal = 360;
  const toCoord = (v: number) => 30 + ((v - minVal) / (maxVal - minVal)) * 165;
  const toCoordY = (v: number) => 190 - ((v - minVal) / (maxVal - minVal)) * 165;

  return (
    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#101820] text-[#F5F3ED]">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-emerald-400">
            {t(lang, "14 / PYTHON • SCIKIT-LEARN AMALIYOTI", "14 / PYTHON • SCIKIT-LEARN IMPLEMENTATION")}
          </span>
          <h2 className="font-display text-4xl font-extrabold tracking-tight mt-1">
            {t(lang, "Keling, haqiqiy modellarni o'qitamiz.", "Let's train real models.")}
          </h2>
        </div>
        <span className="text-xs font-mono-num px-3 py-1 rounded-full bg-white/10 text-slate-300">
          scripts/generate_models.py (seed=42)
        </span>
      </div>

      <div className="grid grid-cols-12 gap-5 flex-1 my-3 items-stretch">
        {/* Left: Progressive Code + Normalization Note */}
        <div className="col-span-6 flex flex-col justify-between gap-3">
          <div className="space-y-2">
            {CODE_SNIPPETS.map((code, idx) => (
              <motion.pre
                key={idx}
                initial={{ opacity: 0.25 }}
                animate={{ opacity: stage >= idx ? 1 : 0.25 }}
                className="rounded-xl bg-[#0B1016] border border-white/10 p-3 text-[11px] font-mono-num text-slate-200 overflow-x-auto leading-relaxed"
              >
                {code}
              </motion.pre>
            ))}
          </div>

          <div className="rounded-xl bg-[#16202B] border border-amber-500/30 p-3 text-xs text-slate-300">
            <span className="font-bold text-amber-400">
              {t(lang, "Texnik eslatma (alpha normalizatsiyasi): ", "Technical note (alpha normalization): ")}
            </span>
            {t(
              lang,
              "Bizning 1/(2m) formulamizda Ridge uchun alpha = λ, Lasso uchun esa alpha = λ/(2m) bo'ladi.",
              "Under our 1/(2m) objective convention, scikit-learn Ridge uses alpha = λ while Lasso uses alpha = λ/(2m)."
            )}
          </div>
        </div>

        {/* Right: Authentic Metrics Table + Actual vs Predicted Scatter */}
        <div className="col-span-6 flex flex-col justify-between gap-3">
          <div className="rounded-2xl bg-[#16202B] border border-white/10 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              {t(lang, "TEST TO'PLAMI NATIJALARI (n = 40, SINTETIK MA'LUMOT)", "TEST SET BENCHMARK (n = 40, SYNTHETIC DATA)")}
            </div>
            <table className="w-full text-xs font-mono-num text-left">
              <thead>
                <tr className="border-b border-white/10 text-slate-400">
                  <th className="py-1.5">Model</th>
                  <th className="py-1.5">MAE</th>
                  <th className="py-1.5">RMSE</th>
                  <th className="py-1.5">R²</th>
                  <th className="py-1.5 text-right">{t(lang, "Faol w", "Non-zero")}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5">
                  <td className="py-1.5 text-slate-300">Linear (OLS)</td>
                  <td className="py-1.5">{ols.testMae}</td>
                  <td className="py-1.5">{ols.testRmse}</td>
                  <td className="py-1.5">{ols.testR2}</td>
                  <td className="py-1.5 text-right">{ols.nonZeroCount}/7</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-1.5 text-blue-400 font-bold">Ridge (λ={bestRidge.lambda})</td>
                  <td className="py-1.5">{bestRidge.testMae}</td>
                  <td className="py-1.5">{bestRidge.testRmse}</td>
                  <td className="py-1.5">{bestRidge.testR2}</td>
                  <td className="py-1.5 text-right">{bestRidge.nonZeroCount}/7</td>
                </tr>
                <tr>
                  <td className="py-1.5 text-amber-400 font-bold">Lasso (λ={bestLasso.lambda})</td>
                  <td className="py-1.5">{bestLasso.testMae}</td>
                  <td className="py-1.5 text-emerald-400 font-bold">{bestLasso.testRmse}</td>
                  <td className="py-1.5 text-emerald-400 font-bold">{bestLasso.testR2}</td>
                  <td className="py-1.5 text-right">{bestLasso.nonZeroCount}/7</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl bg-[#16202B] border border-white/10 p-4 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-bold text-slate-300">
                {t(lang, "Haqiqiy vs Bashorat qilingan narx ($k)", "Actual vs Predicted ($k)")}
              </span>
              <div className="flex gap-1">
                {(["ols", "ridge", "lasso"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSelectedModel(m)}
                    className={`px-2 py-0.5 rounded uppercase text-[10px] font-bold ${
                      selectedModel === m ? "bg-white text-[#101820]" : "bg-white/10 text-slate-300"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <svg viewBox="0 0 220 205" className="w-full h-[155px]">
              <line x1="30" y1="190" x2="195" y2="25" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" />
              {testScatter.map((pt, i) => (
                <circle
                  key={i}
                  cx={toCoord(pt.actual)}
                  cy={toCoordY(pt[selectedModel])}
                  r="3.5"
                  fill={selectedModel === "ridge" ? "#2563EB" : selectedModel === "lasso" ? "#D97706" : "#94A3B8"}
                  opacity="0.85"
                />
              ))}
            </svg>
          </div>
        </div>
      </div>

      <div className="text-xs text-slate-400 flex justify-between">
        <span>{t(lang, "Barcha modellar bir xil train/test bo'linishida sinovdan o'tkazildi", "All models evaluated on the identical train/test split")}</span>
        <span className="font-mono-num">{stage + 1} / 3</span>
      </div>
    </div>
  );
};
