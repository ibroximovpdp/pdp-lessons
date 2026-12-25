import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideProps } from "../../types/presentation";
import { MathFormula } from "../MathFormula";
import { computeHalfMSE, fitLinear1D, Point2D } from "../../utils/math";
import { t } from "../../utils/i18n";

// Dataset: x = [1, 2, 3], y = [100, 150, 200] (in $k)
// Initial w = 35, b = 75 -> predictions [110, 145, 180] or w = 35, b = 75?
// Let's use x = [1, 2, 3], y = [100, 150, 200]; with w = 35, b = 75 -> [110, 145, 180]
// Or x = [0, 1, 2], y = [100, 150, 200] -> w=35, b=110 -> [110, 145, 180].
// Even cleaner: x = [1, 2, 3], y = [100, 150, 200], initial w=35, b=75 -> [110, 145, 180]
// Wait: prompt specifies exact numbers: y=[100, 150, 200], y_hat=[110, 140, 180], diff=[10, -10, -20], sq=[100, 100, 400], sum=600, m=3, J=100!
const DEMO_POINTS: Point2D[] = [
  { x: 1, y: 100 },
  { x: 2, y: 150 },
  { x: 3, y: 200 },
];

export const Slide04CostFunction: React.FC<SlideProps> = ({ lang, stage }) => {
  const [w, setW] = useState(35);
  const [b, setB] = useState(73.3);

  const cost = computeHalfMSE(DEMO_POINTS, w, b);
  const mse = cost * 2;

  const findBestFit = () => {
    const best = fitLinear1D(DEMO_POINTS);
    setW(Number(best.w.toFixed(1)));
    setB(Number(best.b.toFixed(1)));
  };

  const toSvgX = (x: number) => 50 + ((x - 0.5) / 3) * 280;
  const toSvgY = (y: number) => 205 - ((y - 60) / 170) * 175;

  return (
    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#101820] text-[#F5F3ED]">
      <div>
        <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-slate-400">
          {t(lang, "04 / ASOSLAR • XARAJAT FUNKSIYASI", "04 / FOUNDATIONS • COST FUNCTION")}
        </span>
        <h2 className="font-display text-4xl font-extrabold tracking-tight mt-1">
          {t(lang, "O'rganish — xatoni kamaytirish demakdir.", "Learning means minimizing error.")}
        </h2>
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1 my-3 items-stretch">
        {/* Left: Formula & Numerical Example */}
        <div className="col-span-6 flex flex-col justify-between rounded-2xl bg-[#16202B] border border-white/10 p-5">
          <div className="space-y-3">
            <div className="rounded-xl bg-[#0D131A] p-3 border border-white/10">
              <div className="text-xs text-slate-400 mb-1">
                {t(lang, "Qoldiq (Residual) = Haqiqiy − Bashorat", "Residual = Actual − Predicted")}
              </div>
              <div className="text-sm font-mono-num text-slate-200">
                $150k − $140k = <span className="text-rose-400 font-bold">$10k</span>
              </div>
            </div>

            {stage >= 1 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl bg-[#0D131A] p-4 border border-[#2563EB]/40 text-center"
              >
                <MathFormula
                  tex="J(w,b) = \frac{1}{2m} \sum_{i=1}^{m} \left(\hat{y}^{(i)} - y^{(i)}\right)^2"
                  display
                  className="text-xl text-[#F5F3ED]"
                />
                <p className="text-xs text-slate-400 mt-1">
                  {t(
                    lang,
                    "1/2 omili hosila olishda 2 daraja bilan qisqarib ketishi uchun qulay. Oddiy MSE = 2 × J(w,b).",
                    "The 1/2 factor cancels the exponent 2 when differentiating. Ordinary MSE = 2 × J(w,b)."
                  )}
                </p>
              </motion.div>
            )}

            {stage >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl bg-white/5 p-3.5 text-xs font-mono-num space-y-1.5"
              >
                <div className="text-amber-400 font-sans font-bold uppercase tracking-wider text-[11px]">
                  {t(lang, "SONLI MISOL (m = 3, $ ming)", "NUMERICAL EXAMPLE (m = 3, $k)")}
                </div>
                <div>y = [100, 150, 200] &nbsp;|&nbsp; ŷ = [110, 140, 180]</div>
                <div>{t(lang, "Farqlar", "Differences")}: [10, −10, −20]</div>
                <div>{t(lang, "Kvadratlar", "Squared")}: [100, 100, 400] → Σ = 600</div>
                <div className="text-emerald-400 font-bold">
                  J(w,b) = 600 / (2 × 3) = 100 &nbsp; (MSE = 200)
                </div>
              </motion.div>
            )}
          </div>

          {stage >= 3 && (
            <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
              <div className="text-xs text-slate-300">
                {t(
                  lang,
                  "Maqsad: J(w,b) ni minimallashtiruvchi w va b ni topish.",
                  "Objective: Find w and b that minimize J(w,b)."
                )}
              </div>
              <button
                type="button"
                onClick={findBestFit}
                className="shrink-0 rounded-lg bg-[#2563EB] hover:bg-blue-500 px-3.5 py-2 text-xs font-bold text-white transition"
              >
                {t(lang, "Eng mos chiziqni topish", "Find best-fitting line")}
              </button>
            </div>
          )}
        </div>

        {/* Right: Interactive Error & Cost Graph */}
        <div className="col-span-6 flex flex-col justify-between rounded-2xl bg-[#16202B] border border-white/10 p-5">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-mono-num text-slate-300">
              {t(lang, "JONLI XARAJAT: ", "LIVE COST: ")}
              <span className="text-rose-400 font-bold text-sm">J(w,b) = {cost.toFixed(1)}</span>
              <span className="text-slate-400 ml-2">(MSE = {mse.toFixed(1)})</span>
            </span>
            <span className="font-mono-num text-slate-400">
              w = {w.toFixed(1)}, b = {b.toFixed(1)}
            </span>
          </div>

          <svg viewBox="0 0 360 225" className="w-full flex-1">
            <line x1="45" y1="205" x2="345" y2="205" stroke="#334155" strokeWidth="1.5" />
            <line x1="45" y1="15" x2="45" y2="205" stroke="#334155" strokeWidth="1.5" />

            {/* Fitted line */}
            <line
              x1={toSvgX(0.6)}
              y1={toSvgY(w * 0.6 + b)}
              x2={toSvgX(3.4)}
              y2={toSvgY(w * 3.4 + b)}
              stroke="#2563EB"
              strokeWidth="3"
            />

            {/* Residuals */}
            {DEMO_POINTS.map((p, idx) => {
              const predY = w * p.x + b;
              const px = toSvgX(p.x);
              const py = toSvgY(p.y);
              const pyHat = toSvgY(predY);
              return (
                <g key={idx}>
                  <line
                    x1={px}
                    y1={py}
                    x2={px}
                    y2={pyHat}
                    stroke="#E11D48"
                    strokeWidth="2.5"
                    strokeDasharray="4 2"
                  />
                  <circle cx={px} cy={py} r="6" fill="#F5F3ED" stroke="#101820" strokeWidth="2" />
                  <circle cx={px} cy={pyHat} r="4" fill="#2563EB" />
                </g>
              );
            })}
          </svg>

          <div className="grid grid-cols-2 gap-4 mt-2">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>w</span>
                <span className="font-mono-num text-amber-400">{w.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={10}
                max={80}
                step={1}
                value={w}
                onChange={(e) => setW(Number(e.target.value))}
                className="sci-slider w-full text-amber-400 bg-white/15"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>b</span>
                <span className="font-mono-num text-emerald-400">{b.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={120}
                step={2}
                value={b}
                onChange={(e) => setB(Number(e.target.value))}
                className="sci-slider w-full text-emerald-400 bg-white/15"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="text-xs text-slate-400 flex justify-between">
        <span>{t(lang, "Chiziqli regressiyani yopiq formula yoki gradient tushish orqali o'qitish mumkin", "Linear regression can be solved analytically or via gradient descent")}</span>
        <span className="font-mono-num">{stage + 1} / 4</span>
      </div>
    </div>
  );
};
