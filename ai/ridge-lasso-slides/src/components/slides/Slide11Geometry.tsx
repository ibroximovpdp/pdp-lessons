import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideProps } from "../../types/presentation";
import { MathFormula } from "../MathFormula";
import { projectL1Ball, projectL2Ball } from "../../utils/math";
import { t } from "../../utils/i18n";

export const Slide11Geometry: React.FC<SlideProps> = ({ lang, stage }) => {
  const [radius, setRadius] = useState(1.4);
  const [lamOrtho, setLamOrtho] = useState(4.0);

  // Unconstrained isotropic quadratic minimum z = (z1, z2)
  // Choosing z = (2.4, 0.7) so L1 projection hits the corner (t, 0) while L2 projection stays strictly interior (both non-zero)!
  const z1 = 2.4;
  const z2 = 0.7;

  const [w1L2, w2L2] = projectL2Ball(z1, z2, radius);
  const [w1L1, w2L1] = projectL1Ball(z1, z2, radius);

  // SVG coordinates: center (140, 110), scale 42 px per unit
  const cx = 135;
  const cy = 115;
  const sc = 40;
  const px = (w1: number) => cx + w1 * sc;
  const py = (w2: number) => cy - w2 * sc;

  const distL2 = Math.hypot(w1L2 - z1, w2L2 - z2);
  const distL1 = Math.hypot(w1L1 - z1, w2L1 - z2);

  // Orthogonal-feature closed-form comparison (m = 5, z = 1.2)
  const mOrtho = 5;
  const zOrtho = 1.2;
  const wRidgeOrtho = zOrtho / (1 + lamOrtho / mOrtho);
  const wLassoOrtho = Math.sign(zOrtho) * Math.max(Math.abs(zOrtho) - lamOrtho / (2 * mOrtho), 0);

  return (
    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#101820] text-[#F5F3ED]">
      <div>
        <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-slate-400">
          {t(lang, "11 / GEOMETRIYA • NEGA LASSO NOL BERADI?", "11 / GEOMETRY • WHY DOES LASSO PRODUCE ZEROS?")}
        </span>
        <h2 className="font-display text-4xl font-extrabold tracking-tight mt-1">
          {t(lang, "Javob — cheklovlar geometriyasida yashiringan.", "The answer is hidden in the mathematics.")}
        </h2>
      </div>

      <div className="grid grid-cols-12 gap-5 flex-1 my-3 items-stretch">
        {/* Ridge L2 Circle */}
        <div className="col-span-4 flex flex-col justify-between rounded-2xl bg-[#16202B] border border-[#2563EB]/40 p-4">
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-blue-400 text-sm">Ridge (L2)</span>
            <MathFormula tex="w_1^2 + w_2^2 \le t^2" className="text-xs text-slate-200" />
          </div>

          <svg viewBox="0 0 280 210" className="w-full flex-1">
            <line x1="20" y1={cy} x2="265" y2={cy} stroke="#334155" strokeWidth="1" />
            <line x1={cx} y1="15" x2={cx} y2="195" stroke="#334155" strokeWidth="1" />
            <text x="255" y={cy - 5} fontSize="10" fill="#94A3B8">w₁</text>
            <text x={cx + 5} y="25" fontSize="10" fill="#94A3B8">w₂</text>

            {/* L2 Ball */}
            <circle
              cx={cx}
              cy={cy}
              r={radius * sc}
              fill="#2563EB"
              fillOpacity="0.22"
              stroke="#2563EB"
              strokeWidth="2.5"
            />

            {/* Loss contours around z */}
            {stage >= 1 && (
              <>
                <circle cx={px(z1)} cy={py(z2)} r={distL2 * sc} fill="none" stroke="#E11D48" strokeWidth="1.5" strokeDasharray="4 3" />
                <circle cx={px(z1)} cy={py(z2)} r={distL2 * sc * 0.55} fill="none" stroke="#E11D48" strokeWidth="1" opacity="0.5" />
                <circle cx={px(z1)} cy={py(z2)} r="4" fill="#E11D48" />
                <text x={px(z1) - 10} y={py(z2) - 8} fontSize="10" fill="#FDA4AF">z</text>
                <circle cx={px(w1L2)} cy={py(w2L2)} r="5.5" fill="#10B981" stroke="#fff" strokeWidth="1.5" />
              </>
            )}
          </svg>

          <div className="text-xs font-mono-num text-center bg-[#0D131A] rounded-lg py-2">
            w* = ({w1L2.toFixed(2)}, <span className="text-blue-400 font-bold">{w2L2.toFixed(2)}</span>)
          </div>
        </div>

        {/* Lasso L1 Diamond */}
        <div className="col-span-4 flex flex-col justify-between rounded-2xl bg-[#16202B] border border-[#D97706]/40 p-4">
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-amber-400 text-sm">Lasso (L1)</span>
            <MathFormula tex="|w_1| + |w_2| \le t" className="text-xs text-slate-200" />
          </div>

          <svg viewBox="0 0 280 210" className="w-full flex-1">
            <line x1="20" y1={cy} x2="265" y2={cy} stroke="#334155" strokeWidth="1" />
            <line x1={cx} y1="15" x2={cx} y2="195" stroke="#334155" strokeWidth="1" />
            <text x="255" y={cy - 5} fontSize="10" fill="#94A3B8">w₁</text>
            <text x={cx + 5} y="25" fontSize="10" fill="#94A3B8">w₂</text>

            {/* L1 Diamond */}
            <polygon
              points={`${px(radius)},${py(0)} ${px(0)},${py(radius)} ${px(-radius)},${py(0)} ${px(0)},${py(-radius)}`}
              fill="#D97706"
              fillOpacity="0.22"
              stroke="#D97706"
              strokeWidth="2.5"
            />

            {stage >= 1 && (
              <>
                <circle cx={px(z1)} cy={py(z2)} r={distL1 * sc} fill="none" stroke="#E11D48" strokeWidth="1.5" strokeDasharray="4 3" />
                <circle cx={px(z1)} cy={py(z2)} r={distL1 * sc * 0.55} fill="none" stroke="#E11D48" strokeWidth="1" opacity="0.5" />
                <circle cx={px(z1)} cy={py(z2)} r="4" fill="#E11D48" />
                <text x={px(z1) - 10} y={py(z2) - 8} fontSize="10" fill="#FDA4AF">z</text>
                <circle cx={px(w1L1)} cy={py(w2L1)} r="5.5" fill="#10B981" stroke="#fff" strokeWidth="1.5" />
              </>
            )}
          </svg>

          <div className="text-xs font-mono-num text-center bg-[#0D131A] rounded-lg py-2">
            w* = ({w1L1.toFixed(2)},{" "}
            <span className={w2L1 === 0 ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
              {w2L1.toFixed(2)} {w2L1 === 0 ? "✓" : ""}
            </span>
            )
          </div>
        </div>

        {/* Right: Controls + Orthogonal Closed-Form */}
        <div className="col-span-4 flex flex-col justify-between gap-3">
          <div className="rounded-2xl bg-[#16202B] border border-white/10 p-4 space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span>{t(lang, "Cheklov o'lchami (t)", "Constraint size (t)")}</span>
              <span className="font-mono-num text-emerald-400">t = {radius.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={2.2}
              step={0.1}
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              className="sci-slider w-full text-emerald-400 bg-white/15"
            />
            {stage >= 2 && (
              <p className="text-xs text-slate-300 leading-relaxed pt-1">
                {t(
                  lang,
                  "Rombning o'tkir uchlari koordinata o'qlarida joylashgan. Yo'qotish konturi ko'pincha aynan shu uchga tegadi va w₂ = 0 bo'ladi!",
                  "The diamond's corners lie directly on the coordinate axes, making exact zero solutions possible."
                )}
              </p>
            )}
          </div>

          {stage >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-[#0D131A] border border-white/10 p-4 flex-1 flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-1">
                  {t(lang, "ORTOGONAL XUSUSIYATLAR (XᵀX/m = I)", "ORTHOGONAL ASSUMPTION (XᵀX/m = I)")}
                </div>
                <div className="space-y-1 text-xs">
                  <MathFormula tex="w_{\text{Ridge}} = \frac{z}{1 + \lambda/m}" className="block text-blue-300" />
                  <MathFormula tex="w_{\text{Lasso}} = \text{sign}(z)\max\left(|z| - \frac{\lambda}{2m},\, 0\right)" className="block text-amber-300" />
                </div>
              </div>

              <div className="mt-2 pt-2 border-t border-white/10">
                <div className="flex justify-between text-[11px] mb-1">
                  <span>z = 1.2, m = 5, λ = {lamOrtho.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={16}
                  step={0.5}
                  value={lamOrtho}
                  onChange={(e) => setLamOrtho(Number(e.target.value))}
                  className="sci-slider w-full text-amber-400 bg-white/15 mb-2"
                />
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-blue-400">Ridge: {wRidgeOrtho.toFixed(2)}</span>
                  <span className={wLassoOrtho === 0 ? "text-emerald-400 font-bold" : "text-amber-400"}>
                    Lasso: {wLassoOrtho.toFixed(2)}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div className="text-xs text-slate-400 flex justify-between">
        <span>{t(lang, "Izotrop kvadratik yo'qotish misoli (anizotrop ellipslar o'rniga aniq proyeksiya)", "Isotropic quadratic loss example with exact L1/L2 ball projections")}</span>
        <span className="font-mono-num">{stage + 1} / 4</span>
      </div>
    </div>
  );
};
