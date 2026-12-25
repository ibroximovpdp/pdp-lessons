import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SlideProps } from "../../types/presentation";
import { evalPolynomial, fitPolynomial, Point2D } from "../../utils/math";
import { t } from "../../utils/i18n";

// Reproducible synthetic dataset (x in [-1, 1])
const TRAIN_DATA: Point2D[] = [
  { x: -0.9, y: 0.45 },
  { x: -0.7, y: 0.58 },
  { x: -0.5, y: 0.48 },
  { x: -0.3, y: 0.72 },
  { x: -0.1, y: 0.85 },
  { x: 0.15, y: 1.05 },
  { x: 0.35, y: 1.12 },
  { x: 0.55, y: 1.48 },
  { x: 0.75, y: 1.62 },
  { x: 0.92, y: 1.92 },
];

const TEST_DATA: Point2D[] = [
  { x: -0.8, y: 0.48 },
  { x: -0.2, y: 0.78 },
  { x: 0.25, y: 1.15 },
  { x: 0.65, y: 1.56 },
  { x: 0.85, y: 1.82 },
];

export const Slide05Overfitting: React.FC<SlideProps> = ({ lang, stage }) => {
  const [degree, setDegree] = useState(2);

  const weights = useMemo(() => fitPolynomial(TRAIN_DATA, degree), [degree]);

  const trainRmse = useMemo(() => {
    const mse =
      TRAIN_DATA.reduce((s, p) => {
        const err = evalPolynomial(weights, p.x) - p.y;
        return s + err * err;
      }, 0) / TRAIN_DATA.length;
    return Math.sqrt(mse);
  }, [weights]);

  const valRmse = useMemo(() => {
    const mse =
      TEST_DATA.reduce((s, p) => {
        const err = evalPolynomial(weights, p.x) - p.y;
        return s + err * err;
      }, 0) / TEST_DATA.length;
    return Math.sqrt(mse);
  }, [weights]);

  const toSvgX = (x: number) => 40 + ((x + 1.05) / 2.1) * 320;
  const toSvgY = (y: number) => 205 - ((y - 0.1) / 2.1) * 180;

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const x = -0.98 + (i / 80) * 1.96;
      const y = Math.max(-0.3, Math.min(2.6, evalPolynomial(weights, x)));
      pts.push(`${i === 0 ? "M" : "L"} ${toSvgX(x).toFixed(1)} ${toSvgY(y).toFixed(1)}`);
    }
    return pts.join(" ");
  }, [weights]);

  const regimeLabel =
    degree <= 1
      ? { uz: "Kam moslashish (Underfitting)", en: "Underfitting", color: "#D97706" }
      : degree <= 3
      ? { uz: "Muvozanatli murakkablik", en: "Appropriate Complexity", color: "#10B981" }
      : { uz: "Haddan tashqari moslashish (Overfitting)", en: "Overfitting", color: "#E11D48" };

  return (
    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#F5F3ED] text-[#18212B]">
      <div>
        <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-slate-500">
          {t(lang, "05 / MUAMMO • OVERFITTING VA MULTIKOLLINEARLIK", "05 / THE PROBLEM • OVERFITTING")}
        </span>
        <h2 className="font-display text-4xl font-extrabold tracking-tight mt-1">
          {t(lang, "O'quv to'plamidagi mukammal natija chalg'itishi mumkin.", "A perfect training result can be misleading.")}
        </h2>
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1 my-3 items-stretch">
        {/* Left: Interactive Polynomial Graph */}
        <div className="col-span-7 flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span
              className="px-3 py-1 rounded-full text-xs font-bold text-white"
              style={{ backgroundColor: regimeLabel.color }}
            >
              {regimeLabel[lang]} (d = {degree})
            </span>
            <div className="flex gap-2">
              {[1, 2, 8].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDegree(d)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold border transition ${
                    degree === d
                      ? "bg-[#18212B] text-white border-[#18212B]"
                      : "bg-[#F5F3ED] text-slate-700 border-slate-300 hover:bg-slate-200"
                  }`}
                >
                  {d === 1 ? "Underfit (1)" : d === 2 ? "Good (2)" : "Overfit (8)"}
                </button>
              ))}
            </div>
          </div>

          <svg viewBox="0 0 380 220" className="w-full flex-1 my-2">
            <line x1="40" y1="205" x2="365" y2="205" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="40" y1="15" x2="40" y2="205" stroke="#CBD5E1" strokeWidth="1.5" />

            <path d={curvePath} fill="none" stroke={regimeLabel.color} strokeWidth="3" />

            {TRAIN_DATA.map((p, i) => (
              <circle
                key={`tr-${i}`}
                cx={toSvgX(p.x)}
                cy={toSvgY(p.y)}
                r="5"
                fill="#18212B"
              />
            ))}

            {stage >= 1 &&
              TEST_DATA.map((p, i) => (
                <motion.circle
                  key={`te-${i}`}
                  cx={toSvgX(p.x)}
                  cy={toSvgY(p.y)}
                  r="5.5"
                  fill="#10B981"
                  stroke="#18212B"
                  strokeWidth="1.5"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                />
              ))}
          </svg>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>{t(lang, "Model murakkabligi (Polinom darajasi)", "Model complexity (Polynomial degree)")}</span>
              <span className="font-mono-num">d = {degree}</span>
            </div>
            <input
              type="range"
              min={1}
              max={9}
              step={1}
              value={degree}
              onChange={(e) => setDegree(Number(e.target.value))}
              className="sci-slider w-full text-[#18212B] bg-slate-200"
            />
          </div>
        </div>

        {/* Right: Metrics & Multicollinearity */}
        <div className="col-span-5 flex flex-col justify-between gap-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white border border-slate-200 p-4">
              <div className="text-xs text-slate-500">{t(lang, "O'quv xatosi (Train RMSE)", "Training Error (RMSE)")}</div>
              <div className="font-display font-black text-2xl font-mono-num text-[#18212B] mt-1">
                {trainRmse.toFixed(3)}
              </div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-4">
              <div className="text-xs text-slate-500">{t(lang, "Nazorat xatosi (Val RMSE)", "Validation Error (RMSE)")}</div>
              <div
                className="font-display font-black text-2xl font-mono-num mt-1"
                style={{ color: valRmse > 0.25 ? "#E11D48" : "#10B981" }}
              >
                {stage >= 1 ? valRmse.toFixed(3) : "—"}
              </div>
            </div>
          </div>

          {stage >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-white border border-slate-200 p-4 text-xs space-y-1.5"
            >
              <div className="font-bold text-[#18212B] uppercase tracking-wider">
                {t(lang, "Signal vs Shovqin • Umumlashtirish", "Signal vs Noise • Generalization")}
              </div>
              <p className="text-slate-600 leading-relaxed">
                {t(
                  lang,
                  "Polinom regressiya egri chiziq chizsa ham, o'rganiladigan vaznlar (w) bo'yicha chiziqli bo'lib qoladi. Haddan tashqari moslashishda model signal bilan birga tasodifiy shovqinni ham yodlaydi.",
                  "Polynomial regression remains linear in its learned weights w even when plotted as a curve. Overfitting memorizes random noise instead of true signal."
                )}
              </p>
            </motion.div>
          )}

          {stage >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-[#101820] text-[#F5F3ED] p-4 text-xs space-y-2"
            >
              <div className="font-bold text-amber-400 uppercase tracking-wider">
                {t(lang, "Multikollinearlik (O'xshash xususiyatlar)", "Multicollinearity")}
              </div>
              <p className="text-slate-300 leading-relaxed">
                {t(
                  lang,
                  "Uy maydoni va xonalar soni deyarli bir xil ma'lumotni beradi. Korrelyatsiyali xususiyatlar oddiy regressiyada vaznlarning (w) beqaror va katta bo'lib ketishiga olib keladi.",
                  "House area and room count share overlapping information. Highly correlated features can make ordinary least-squares weights unstable."
                )}
              </p>
              <div className="pt-1 text-emerald-400 font-semibold">
                {t(
                  lang,
                  "Savol: Foydali ma'lumotni yo'qotmasdan modelni qanday nazorat qilish mumkin?",
                  "Question: How can we control the model without losing useful information?"
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div className="text-xs text-slate-500 flex justify-between">
        <span>{t(lang, "Qora nuqtalar: o'quv to'plami • Yashil nuqtalar: yangi test ma'lumotlari", "Dark dots: training • Green dots: unseen validation")}</span>
        <span className="font-mono-num">{stage + 1} / 4</span>
      </div>
    </div>
  );
};
