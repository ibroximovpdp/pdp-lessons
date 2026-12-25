import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideProps } from "../../types/presentation";
import { MathFormula } from "../MathFormula";
import { t } from "../../utils/i18n";

export const Slide03LinearRegression: React.FC<SlideProps> = ({ lang, stage }) => {
  const [xVal, setXVal] = useState(100);
  const [wVal, setWVal] = useState(1.2);
  const [bVal, setBVal] = useState(20);

  const yHat = wVal * xVal + bVal;

  // SVG coordinate helpers: x in [0, 200], y in [0, 320]
  const toSvgX = (x: number) => 40 + (x / 200) * 320;
  const toSvgY = (y: number) => 210 - (Math.max(0, Math.min(320, y)) / 320) * 185;

  const multiFeatures = [
    { name: t(lang, "Maydon (x₁)", "Area (x₁)"), x: 120, w: 0.85, color: "#2563EB" },
    { name: t(lang, "Joylashuv (x₂)", "Location (x₂)"), x: 8, w: 11.5, color: "#10B981" },
    { name: t(lang, "Uy yoshi (x₃)", "Age (x₃)"), x: 10, w: -0.95, color: "#E11D48" },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#F5F3ED] text-[#18212B]">
      <div>
        <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-slate-500">
          {t(lang, "03 / ASOSLAR • CHIZIQLI REGRESSIYA", "03 / FOUNDATIONS • LINEAR REGRESSION")}
        </span>
        <h2 className="font-display text-4xl font-extrabold tracking-tight mt-1">
          {t(lang, "Bashorat vaznlar yordamida quriladi.", "A prediction is built from weights.")}
        </h2>
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1 my-3 items-stretch">
        {/* Left: Equation + Interactive Sliders */}
        <div className="col-span-6 flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <div>
            <div className="rounded-xl bg-[#101820] text-[#F5F3ED] px-5 py-3 text-center">
              <MathFormula
                tex={`\\hat{y} = ${wVal.toFixed(1)} \\cdot ${xVal} + ${bVal} = ${yHat.toFixed(1)}`}
                display
                className="text-xl"
              />
              <div className="text-xs text-emerald-400 font-mono-num mt-1">
                {t(lang, `Bashorat qilingan narx: $${(yHat * 1000).toLocaleString()}`, `Predicted house price: $${(yHat * 1000).toLocaleString()}`)}
              </div>
            </div>

            {/* Component explanations */}
            <div className="grid grid-cols-3 gap-2 mt-3 text-xs">
              <div className="rounded-lg bg-[#F5F3ED] p-2.5 border border-slate-200">
                <span className="font-mono-num font-bold text-[#2563EB]">x</span> —{" "}
                {t(lang, "Kirish xususiyati (masalan, m²)", "Input feature (e.g., m²)")}
              </div>
              {stage >= 1 && (
                <div className="rounded-lg bg-[#F5F3ED] p-2.5 border border-slate-200">
                  <span className="font-mono-num font-bold text-amber-600">w</span> —{" "}
                  {t(lang, "Vazn (model parametri)", "Weight (model parameter)")}
                </div>
              )}
              {stage >= 2 && (
                <div className="rounded-lg bg-[#F5F3ED] p-2.5 border border-slate-200">
                  <span className="font-mono-num font-bold text-emerald-700">b</span> —{" "}
                  {t(lang, "Siljish (boshlang'ich qiymat)", "Bias (intercept)")}
                </div>
              )}
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-3 mt-3">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>{t(lang, "Kirish x (Maydon, m²)", "Input x (Area, m²)")}</span>
                <span className="font-mono-num text-[#2563EB]">{xVal}</span>
              </div>
              <input
                type="range"
                min={20}
                max={200}
                step={5}
                value={xVal}
                onChange={(e) => setXVal(Number(e.target.value))}
                className="sci-slider w-full text-[#2563EB] bg-slate-200"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>{t(lang, "Vazn w ($ ming / m²)", "Weight w ($k / m²)")}</span>
                <span className="font-mono-num text-amber-600">{wVal.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={-0.5}
                max={2.0}
                step={0.1}
                value={wVal}
                onChange={(e) => setWVal(Number(e.target.value))}
                className="sci-slider w-full text-amber-600 bg-slate-200"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>{t(lang, "Siljish b ($ ming)", "Bias b ($k)")}</span>
                <span className="font-mono-num text-emerald-700">{bVal}</span>
              </div>
              <input
                type="range"
                min={0}
                max={60}
                step={2}
                value={bVal}
                onChange={(e) => setBVal(Number(e.target.value))}
                className="sci-slider w-full text-emerald-600 bg-slate-200"
              />
            </div>
          </div>
        </div>

        {/* Right: Live Graph + Multiple Linear Regression */}
        <div className="col-span-6 flex flex-col justify-between gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 flex-1">
            <svg viewBox="0 0 380 230" className="w-full h-full max-h-[225px]">
              {/* Grid */}
              <line x1="40" y1="210" x2="365" y2="210" stroke="#CBD5E1" strokeWidth="1.5" />
              <line x1="40" y1="20" x2="40" y2="210" stroke="#CBD5E1" strokeWidth="1.5" />
              <text x="340" y="225" fontSize="10" fill="#64748B">x (m²)</text>
              <text x="8" y="25" fontSize="10" fill="#64748B">ŷ ($k)</text>

              {/* Regression line */}
              <line
                x1={toSvgX(0)}
                y1={toSvgY(bVal)}
                x2={toSvgX(200)}
                y2={toSvgY(wVal * 200 + bVal)}
                stroke="#2563EB"
                strokeWidth="3"
              />

              {/* Current point */}
              <line
                x1={toSvgX(xVal)}
                y1="210"
                x2={toSvgX(xVal)}
                y2={toSvgY(yHat)}
                stroke="#94A3B8"
                strokeDasharray="4 3"
              />
              <line
                x1="40"
                y1={toSvgY(yHat)}
                x2={toSvgX(xVal)}
                y2={toSvgY(yHat)}
                stroke="#94A3B8"
                strokeDasharray="4 3"
              />
              <circle cx={toSvgX(xVal)} cy={toSvgY(yHat)} r="6" fill="#10B981" stroke="#18212B" strokeWidth="2" />
              <text x={Math.min(285, toSvgX(xVal) + 8)} y={Math.max(30, toSvgY(yHat) - 8)} fontSize="11" fontWeight="bold" fill="#18212B">
                ŷ = ${yHat.toFixed(0)}k
              </text>
            </svg>
          </div>

          {stage >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-[#101820] text-[#F5F3ED] p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {t(lang, "KO'P O'LCHOVLI CHIZIQLI REGRESSIYA", "MULTIPLE LINEAR REGRESSION")}
                </span>
                <MathFormula tex="\hat{y} = w_1 x_1 + w_2 x_2 + \dots + w_p x_p + b" className="text-xs" />
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {multiFeatures.map((f, i) => {
                  const contrib = f.w * f.x;
                  return (
                    <div key={i} className="rounded-lg bg-white/5 p-2 border border-white/10">
                      <div className="text-slate-300 font-medium">{f.name}</div>
                      <div className="font-mono-num text-xs mt-1" style={{ color: f.color }}>
                        w = {f.w > 0 ? `+${f.w}` : f.w} → {contrib > 0 ? `+${contrib.toFixed(1)}` : contrib.toFixed(1)}k
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                {t(
                  lang,
                  "Izoh: Manfiy vazn (masalan, uy yoshi w = -0.95) narxni kamaytiradi. Vaznlar sababiy bog'liqlikni emas, statistik bog'liqlikni bildiradi.",
                  "Note: A negative weight (e.g., age w = -0.95) reduces the prediction. Weights represent fitted associations, not automatic causality."
                )}
              </p>
            </motion.div>
          )}
        </div>
      </div>

      <div className="text-xs text-slate-500 flex justify-between">
        <span>{t(lang, "Namuna: x = 100, w = 1.2, b = 20 → ŷ = 140 ($140,000)", "Example: x = 100, w = 1.2, b = 20 → ŷ = 140 ($140,000)")}</span>
        <span className="font-mono-num">{stage + 1} / 4</span>
      </div>
    </div>
  );
};
