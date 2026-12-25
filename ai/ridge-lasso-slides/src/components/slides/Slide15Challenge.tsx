import React, { useState } from "react";
import { motion } from "framer-motion";
import { SlideProps } from "../../types/presentation";
import modelsData from "../../data/models.json";
import { t } from "../../utils/i18n";

export const Slide15Challenge: React.FC<SlideProps> = ({ lang, stage, audienceEstimate }) => {
  const [selectedScenario, setSelectedScenario] = useState<number | null>(null);
  const hero = modelsData.heroHouse;
  const actual = hero.actualPrice;

  const entries = [
    {
      label: t(lang, "Auditoriya taxmini", "Audience Estimate"),
      val: audienceEstimate ?? 280,
      color: "#18212B",
      visible: true,
    },
    {
      label: "Linear (OLS)",
      val: hero.olsPred,
      color: "#64748B",
      visible: stage >= 1,
    },
    {
      label: `Ridge (λ=${modelsData.bestRidge.lambda})`,
      val: hero.ridgePred,
      color: "#2563EB",
      visible: stage >= 1,
    },
    {
      label: `Lasso (λ=${modelsData.bestLasso.lambda})`,
      val: hero.lassoPred,
      color: "#D97706",
      visible: stage >= 2,
    },
  ];

  const showActual = stage >= 3;
  const minErr = Math.min(...entries.map((e) => Math.abs(e.val - actual)));

  const scenarios = [
    {
      q: t(lang, "A: Ko'p xususiyatlar kuchli korrelyatsiyali va barqaror vaznlar kerak.", "A: Many correlated features, stability is critical."),
      a: t(lang, "Javob: Ridge (L2) — korrelyatsiyali xususiyatlar orasida vaznni barqaror taqsimlaydi.", "Answer: Ridge (L2) — stabilizes correlated feature weights."),
    },
    {
      q: t(lang, "B: Siyrak model kerak va ko'p xususiyatlar ortiqcha bo'lishi mumkin.", "B: A sparse model is desired and many features may be unnecessary."),
      a: t(lang, "Javob: Lasso (L1) — ortiqcha vaznlarni aniq nolga tenglashtiradi.", "Answer: Lasso (L1) — sets irrelevant weights to exact zero."),
    },
    {
      q: t(lang, "C: Regulyarizatsiya haddan tashqari kuchli bo'lib ketdi.", "C: Regularization has become excessively strong."),
      a: t(lang, "Javob: Underfitting yuz beradi — CV yordamida λ ni kamaytirish kerak.", "Answer: Underfitting occurs — reduce λ using cross-validation."),
    },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#F5F3ED] text-[#18212B]">
      <div>
        <span className="text-xs font-mono-num uppercase tracking-[0.2em] text-slate-500">
          {t(lang, "15 / AUDITORIYA SINOVI", "15 / THE AUDIENCE CHALLENGE")}
        </span>
        <h2 className="font-display text-4xl font-extrabold tracking-tight mt-1">
          {t(lang, "Modellardan o'za olasizmi?", "Can you beat the models?")}
        </h2>
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1 my-4 items-stretch">
        {/* Left: House Challenge */}
        <div className="col-span-7 flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="text-xs text-slate-600">
              {t(lang, "2-slayddagi uy:", "Slide 02 house:")}{" "}
              <strong className="text-[#18212B]">
                {hero.features.area} m², {hero.features.rooms} {t(lang, "xona", "rooms")}, {t(lang, "joylashuv", "loc")} {hero.features.location}/10, {hero.features.age} {t(lang, "yil", "yrs")}
              </strong>
            </div>
            {showActual && (
              <motion.span
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="px-3 py-1 rounded-full bg-emerald-600 text-white font-mono-num font-bold text-sm"
              >
                {t(lang, "Haqiqiy narx:", "Actual:")} ${actual}k
              </motion.span>
            )}
          </div>

          <div className="space-y-3 my-3 flex-1 flex flex-col justify-center">
            {entries.map((entry) => {
              const err = Math.abs(entry.val - actual);
              const isWinner = showActual && Math.abs(err - minErr) < 1e-6;
              return (
                <div
                  key={entry.label}
                  className={`flex items-center justify-between rounded-xl p-3.5 border transition ${
                    entry.visible ? "opacity-100" : "opacity-20"
                  } ${isWinner ? "bg-emerald-50 border-emerald-500" : "bg-[#F5F3ED] border-slate-200"}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                    <span className="font-display font-bold text-sm">{entry.label}</span>
                  </div>
                  <div className="font-mono-num text-right">
                    <span className="text-lg font-black">
                      {entry.visible ? `$${entry.val.toFixed(1)}k` : "—"}
                    </span>
                    {showActual && (
                      <span className="ml-3 text-xs text-slate-500">
                        {t(lang, "Xato:", "Err:")} ${err.toFixed(1)}k {isWinner ? "🏆" : ""}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-[11px] text-slate-500">
            {t(
              lang,
              "Bitta misolda g'olib bo'lish modelning mutlaq ustunligini isbotlamaydi — umumiy sifat test to'plamida o'lchanadi.",
              "Winning one example does not prove universal superiority — overall quality is measured on the full test set."
            )}
          </p>
        </div>

        {/* Right: Interactive Scenario Quiz */}
        <div className="col-span-5 flex flex-col justify-between rounded-2xl bg-[#101820] text-[#F5F3ED] p-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              {t(lang, "TEZKOR VAZIYAT SAVOLLARI", "SCENARIO CHALLENGE")}
            </span>
            <p className="text-xs text-slate-400 mt-1">
              {t(lang, "Javobni ko'rish uchun vaziyatni bosing:", "Click a scenario to reveal reasoning:")}
            </p>
          </div>

          <div className="space-y-2.5 my-2 flex-1 flex flex-col justify-center">
            {scenarios.map((sc, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedScenario(selectedScenario === i ? null : i)}
                className="w-full text-left rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 p-3 transition"
              >
                <div className="text-xs font-semibold text-[#F5F3ED]">{sc.q}</div>
                {selectedScenario === i && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-xs text-emerald-400 font-medium"
                  >
                    {sc.a}
                  </motion.div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="text-xs text-slate-500 flex justify-between">
        <span>{t(lang, "Bosqichma-bosqich bashoratlarni oching", "Reveal predictions progressively")}</span>
        <span className="font-mono-num">{stage + 1} / 4</span>
      </div>
    </div>
  );
};
