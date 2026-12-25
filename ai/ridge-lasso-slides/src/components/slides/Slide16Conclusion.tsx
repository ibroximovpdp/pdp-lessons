import React from "react";
import { motion } from "framer-motion";
import { SlideProps } from "../../types/presentation";
import { VideoStage } from "../VideoStage";
import { StudioFallback } from "../StudioFallback";
import { t } from "../../utils/i18n";

export const Slide16Conclusion: React.FC<SlideProps> = ({ lang, stage, reducedMotion, goToSlide }) => {
  const rows = [
    { k: t(lang, "Jarima turi", "Penalty"), r: "L2 (Σwⱼ²)", l: "L1 (Σ|wⱼ|)" },
    { k: t(lang, "Vazn kichrayishi", "Shrinkage"), r: t(lang, "Nolga yaqinlashtiradi", "Shrinks toward zero"), l: t(lang, "Nolga tenglashtiradi", "Shrinks & zeros out") },
    { k: t(lang, "Xususiyat tanlash", "Feature selection"), r: t(lang, "Yo'q (saqlaydi)", "No (retains features)"), l: t(lang, "Ha (siyrak model)", "Yes (sparse model)") },
    { k: t(lang, "Multikollinearlik", "Multicollinearity"), r: t(lang, "Juda barqaror", "Very stable"), l: t(lang, "Bittasini tanlaydi", "Selects one") },
    { k: t(lang, "Qachon qulay", "Best use case"), r: t(lang, "Ko'p foydali omillar", "Many useful features"), l: t(lang, "Ko'p keraksiz omillar", "Many irrelevant features") },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#101820] text-[#F5F3ED]">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-slate-400">
            {t(lang, "16 / XULOSA VA SAVOL-JAVOB", "16 / CONCLUSION & Q&A")}
          </span>
          <h2 className="font-display text-4xl font-extrabold tracking-tight mt-1">
            {t(lang, "Turli jarimalar. Turli yechimlar.", "Different penalties. Different solutions.")}
          </h2>
        </div>

        <div className="flex gap-2 text-xs">
          <button
            type="button"
            onClick={() => goToSlide(4)}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
          >
            {t(lang, "Overfitting (05)", "Overfitting (05)")}
          </button>
          <button
            type="button"
            onClick={() => goToSlide(10)}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
          >
            {t(lang, "Geometriya (11)", "Geometry (11)")}
          </button>
          <button
            type="button"
            onClick={() => goToSlide(11)}
            className="px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-blue-500 transition font-semibold"
          >
            {t(lang, "Laboratoriya (12)", "Live Lab (12)")}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1 my-3 items-stretch">
        {/* Left: Comparison Table */}
        <div className="col-span-6 flex flex-col justify-between rounded-2xl bg-[#16202B] border border-white/10 p-5">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="py-2">{t(lang, "Mezon", "Criterion")}</th>
                <th className="py-2 text-blue-400 font-bold">Ridge (L2)</th>
                <th className="py-2 text-amber-400 font-bold">Lasso (L1)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b border-white/5">
                  <td className="py-2.5 text-slate-300 font-medium">{row.k}</td>
                  <td className="py-2.5 text-slate-100">{row.r}</td>
                  <td className="py-2.5 text-slate-100">{row.l}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {stage >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-[#0D131A] border border-emerald-500/40 p-4 mt-3"
            >
              <p className="text-sm font-display font-bold text-emerald-400">
                {t(
                  lang,
                  "Eng yaxshi model — ko'rilmagan yangi ma'lumotlarga eng yaxshi umumlashtira oladigan modeldir.",
                  "The best model is the one that generalizes best to unseen data."
                )}
              </p>
            </motion.div>
          )}
        </div>

        {/* Right: Finale Video / Dual Console */}
        <div className="col-span-6 flex flex-col justify-between gap-3">
          <div className="flex-1 rounded-2xl overflow-hidden border border-white/10">
            <VideoStage
              src="/videos/finale.mp4"
              lang={lang}
              captionUz="Chapda: Ridge (barcha kanallar faol) • O'ngda: Lasso (tanlangan kanallar o'chirilgan)"
              captionEn="Left: Ridge (all channels active) • Right: Lasso (selected channels muted)"
              fallback={<StudioFallback mode="finale" lang={lang} reducedMotion={reducedMotion} />}
            />
          </div>

          {stage >= 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-xl bg-gradient-to-r from-[#2563EB]/20 to-[#D97706]/20 border border-white/15 p-4 text-center"
            >
              <div className="font-display text-3xl font-black tracking-tight text-white">
                {t(lang, "Savollar bormi?", "Questions?")}
              </div>
              <div className="text-xs text-slate-300 mt-1">
                {t(
                  lang,
                  "Q&A tayyorgarlik va kengaytirilgan matematika bo'limi yuqori panelda (Q tugmasi)",
                  "Presenter Q&A prep and advanced appendix are available in the top bar (press Q or A)"
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div className="text-xs text-slate-400 flex justify-between">
        <span>RIDGE &amp; LASSO — {t(lang, "Kamroq o'rganish san'ati", "The Art of Learning Less")}</span>
        <span className="font-mono-num">{stage + 1} / 3</span>
      </div>
    </div>
  );
};
