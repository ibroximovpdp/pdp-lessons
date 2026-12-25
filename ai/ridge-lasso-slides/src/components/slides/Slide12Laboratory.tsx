import React, { useState } from "react";
import { SlideProps } from "../../types/presentation";
import modelsData from "../../data/models.json";
import { FEATURE_LABELS, INSTRUMENT_LABELS, t } from "../../utils/i18n";

export const Slide12Laboratory: React.FC<SlideProps> = ({ lang }) => {
  const [lamIdx, setLamIdx] = useState(5); // lambda = 200
  const [viewMode, setViewMode] = useState<"scientific" | "studio">("scientific");

  const ols = modelsData.ols;
  const ridge = modelsData.ridgePath[lamIdx];
  const lasso = modelsData.lassoPath[lamIdx];
  const maxAbs = Math.max(...ols.weights.map(Math.abs), 1);

  return (
    <div className="w-full h-full flex flex-col justify-between p-8 bg-[#101820] text-[#F5F3ED]">
      {/* Header & Controls */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-emerald-400">
            {t(lang, "12 / JONLI LABORATORIYA • HAQIQIY MODEL NATIJALARI", "12 / LIVE LABORATORY • PRECOMPUTED SKLEARN MODELS")}
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight mt-0.5">
            {t(lang, "Bir xil ma'lumot. Turli qarorlar.", "Same data. Different decisions.")}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-lg bg-[#16202B] p-1 border border-white/10 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setViewMode("scientific")}
              className={`px-3 py-1.5 rounded-md transition ${
                viewMode === "scientific" ? "bg-[#2563EB] text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              {t(lang, "Ilmiy ko'rinish", "Scientific View")}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("studio")}
              className={`px-3 py-1.5 rounded-md transition ${
                viewMode === "studio" ? "bg-[#D97706] text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              {t(lang, "Musiqa studiyasi", "Music Studio View")}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setLamIdx(5)}
            className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition"
          >
            {t(lang, "Qayta tiklash", "Reset")}
          </button>
        </div>
      </div>

      {/* Lambda Slider Bar */}
      <div className="rounded-xl bg-[#16202B] border border-white/10 px-5 py-3 flex items-center gap-6 my-2">
        <div className="shrink-0">
          <span className="text-xs text-slate-400 block">{t(lang, "Regulyarizatsiya kuchi", "Regularization λ")}</span>
          <span className="font-display font-black text-2xl font-mono-num text-amber-400">
            λ = {ridge.lambda}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={modelsData.ridgePath.length - 1}
          step={1}
          value={lamIdx}
          onChange={(e) => setLamIdx(Number(e.target.value))}
          className="sci-slider flex-1 text-amber-400 bg-white/15"
        />
        <div className="shrink-0 text-right text-xs font-mono-num text-slate-300">
          <div>{t(lang, `Haqiqiy uy narxi: $${modelsData.heroHouse.actualPrice}k`, `Actual price: $${modelsData.heroHouse.actualPrice}k`)}</div>
          <div className="text-slate-400">OLS: ${ols.heroPred}k</div>
        </div>
      </div>

      {/* Main Comparison: Ridge vs Lasso */}
      <div className="grid grid-cols-2 gap-5 flex-1 min-h-0">
        {[
          { title: "RIDGE (L2)", color: "#2563EB", data: ridge, border: "border-[#2563EB]/40" },
          { title: "LASSO (L1)", color: "#D97706", data: lasso, border: "border-[#D97706]/40" },
        ].map((panel) => (
          <div
            key={panel.title}
            className={`flex flex-col justify-between rounded-2xl bg-[#16202B] border ${panel.border} p-4`}
          >
            {/* Top Stats */}
            <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
              <span className="font-display font-bold text-base" style={{ color: panel.color }}>
                {panel.title}
              </span>
              <div className="flex gap-3 text-xs font-mono-num">
                <span>
                  {t(lang, "Faol", "Active")}:{" "}
                  <strong className="text-white">{panel.data.nonZeroCount}/7</strong>
                </span>
                <span>
                  Val RMSE: <strong className="text-emerald-400">{panel.data.valRmse}</strong>
                </span>
                <span>
                  ŷ: <strong className="text-white">${panel.data.heroPred}k</strong>
                </span>
              </div>
            </div>

            {/* Scientific View vs Music Studio View */}
            {viewMode === "scientific" ? (
              <div className="space-y-1.5 flex-1 flex flex-col justify-center">
                {modelsData.meta.featureNames.map((fname, idx) => {
                  const w = panel.data.weights[idx];
                  const isZero = Math.abs(w) < 1e-7;
                  const pct = (Math.abs(w) / maxAbs) * 100;
                  return (
                    <div key={fname} className="grid grid-cols-12 items-center gap-2 text-xs">
                      <span className={`col-span-4 truncate ${isZero ? "line-through text-slate-500" : "text-slate-200"}`}>
                        {FEATURE_LABELS[fname][lang]}
                      </span>
                      <div className="col-span-6 h-2.5 rounded-full bg-[#0D131A] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-200"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: isZero ? "#E11D48" : panel.color,
                          }}
                        />
                      </div>
                      <span
                        className={`col-span-2 text-right font-mono-num ${
                          isZero ? "text-rose-400 font-bold" : "text-slate-200"
                        }`}
                      >
                        {isZero ? "0.00" : w.toFixed(1)}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-7 gap-1.5 flex-1 items-end py-1">
                {modelsData.meta.featureNames.map((fname, idx) => {
                  const w = panel.data.weights[idx];
                  const isZero = Math.abs(w) < 1e-7;
                  const pct = Math.min(100, (Math.abs(w) / maxAbs) * 100);
                  return (
                    <div
                      key={fname}
                      className={`flex flex-col items-center h-full justify-between rounded-lg p-1.5 border ${
                        isZero ? "bg-[#0B1016] border-rose-500/30 opacity-55" : "bg-[#0F1720] border-white/10"
                      }`}
                    >
                      <span className={`text-[9px] font-mono-num font-bold ${isZero ? "text-rose-400" : "text-emerald-400"}`}>
                        {isZero ? "MUTE" : "ON"}
                      </span>
                      <div className="relative w-2.5 flex-1 my-1.5 rounded-full bg-black/60 overflow-hidden">
                        <div
                          className="absolute bottom-0 left-0 right-0 rounded-full transition-all duration-200"
                          style={{ height: `${pct}%`, backgroundColor: isZero ? "#E11D48" : panel.color }}
                        />
                      </div>
                      <span className="text-[9px] text-slate-300 truncate w-full text-center">
                        {INSTRUMENT_LABELS[fname][lang]}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex justify-between text-[11px] font-mono-num text-slate-400 pt-2 border-t border-white/10 mt-1">
              <span>Train RMSE: {panel.data.trainRmse}</span>
              <span>Test RMSE: {panel.data.testRmse}</span>
              <span>R²: {panel.data.testR2}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="text-xs text-slate-400 flex justify-between">
        <span>{t(lang, "Barcha ko'rsatkichlar scikit-learn (m=120 o'quv, n=40 test) da hisoblangan", "All metrics computed authentically via scikit-learn (m=120 train, n=40 test)")}</span>
        <span>{t(lang, "Ikkala model ham turlicha vazifalar uchun foydali", "Neither model universally wins; choice depends on the problem")}</span>
      </div>
    </div>
  );
};
