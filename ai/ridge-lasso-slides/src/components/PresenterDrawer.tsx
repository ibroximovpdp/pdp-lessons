import React, { useState } from "react";
import { Lang } from "../types/presentation";
import { SPEAKER_NOTES } from "../data/speakerNotes";
import { QA_ITEMS } from "../data/qaData";
import { SLIDES_META } from "../data/slidesMeta";
import { MathFormula } from "./MathFormula";
import { t } from "../utils/i18n";

export type DrawerTab = "notes" | "qa" | "appendix" | "overview" | null;

interface PresenterDrawerProps {
  tab: DrawerTab;
  onClose: () => void;
  lang: Lang;
  currentSlide: number;
  goToSlide: (idx: number) => void;
}

export const PresenterDrawer: React.FC<PresenterDrawerProps> = ({
  tab,
  onClose,
  lang,
  currentSlide,
  goToSlide,
}) => {
  const [practiceMode, setPracticeMode] = useState(true);
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});
  const [levelFilter, setLevelFilter] = useState<"all" | "beginner" | "intermediate" | "advanced">("all");

  if (!tab) return null;

  const note = SPEAKER_NOTES[currentSlide];

  const toggleReveal = (id: number) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredQA =
    levelFilter === "all" ? QA_ITEMS : QA_ITEMS.filter((q) => q.level === levelFilter);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-6">
      <div className="w-full max-w-5xl max-h-[88vh] flex flex-col rounded-2xl bg-[#101820] border border-white/15 text-[#F5F3ED] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0B1117]">
          <div className="font-display font-bold text-lg">
            {tab === "notes" && t(lang, `Ma'ruzachi eslatmalari — Slayd ${currentSlide + 1}`, `Speaker Notes — Slide ${currentSlide + 1}`)}
            {tab === "qa" && t(lang, `Savol-Javob tayyorgarligi (${QA_ITEMS.length} ta savol)`, `Q&A Preparation (${QA_ITEMS.length} Questions)`)}
            {tab === "appendix" && t(lang, "Kengaytirilgan akademik ilova va manbalar", "Advanced Academic Appendix & References")}
            {tab === "overview" && t(lang, "Taqdimot slaydlari xaritasi (16 slayd)", "Slide Overview (16 Primary Slides)")}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition"
          >
            {t(lang, "Yopish (Esc)", "Close (Esc)")}
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {tab === "notes" && note && (
            <div className="grid grid-cols-2 gap-6 text-sm">
              <div className="space-y-4 rounded-xl bg-[#16202B] p-5 border border-white/10">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  O'ZBEKCHA MA'RUZA MATNI
                </div>
                <h3 className="font-display font-bold text-lg">{note.titleUz}</h3>
                <p className="text-slate-200 leading-relaxed">{note.scriptUz}</p>
                <div className="text-xs text-blue-300 bg-blue-950/40 p-3 rounded-lg">
                  <strong>Formula:</strong> {note.formulaGuideUz}
                </div>
                <div className="text-xs text-slate-300">
                  <strong>Bosqichlar:</strong>
                  <ul className="list-disc list-inside mt-1 space-y-0.5">
                    {note.stageCuesUz.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div className="text-xs text-rose-300 bg-rose-950/30 p-3 rounded-lg">
                  <strong>Ehtiyot bo'ling:</strong> {note.pitfallsUz}
                </div>
                <div className="text-xs text-emerald-300">
                  <strong>O'tish:</strong> {note.transitionUz}
                </div>
              </div>

              <div className="space-y-4 rounded-xl bg-[#16202B] p-5 border border-white/10">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-400">
                  ENGLISH SPEAKER NOTES
                </div>
                <h3 className="font-display font-bold text-lg">{note.titleEn}</h3>
                <p className="text-slate-200 leading-relaxed">{note.scriptEn}</p>
                <div className="text-xs text-blue-300 bg-blue-950/40 p-3 rounded-lg">
                  <strong>Formula:</strong> {note.formulaGuideEn}
                </div>
                <div className="text-xs text-slate-300">
                  <strong>Stage cues:</strong>
                  <ul className="list-disc list-inside mt-1 space-y-0.5">
                    {note.stageCuesEn.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div className="text-xs text-rose-300 bg-rose-950/30 p-3 rounded-lg">
                  <strong>Watch out:</strong> {note.pitfallsEn}
                </div>
                <div className="text-xs text-emerald-300">
                  <strong>Transition:</strong> {note.transitionEn}
                </div>
              </div>
            </div>
          )}

          {tab === "qa" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-2 text-xs">
                  {(["all", "beginner", "intermediate", "advanced"] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLevelFilter(lvl)}
                      className={`px-3 py-1.5 rounded-lg capitalize font-semibold transition ${
                        levelFilter === lvl ? "bg-[#2563EB] text-white" : "bg-white/10 text-slate-300"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setPracticeMode((p) => !p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    practiceMode ? "bg-amber-600 text-white" : "bg-white/10 text-slate-300"
                  }`}
                >
                  {practiceMode
                    ? t(lang, "Mashq rejimi: YOQILGAN (javoblar yashirin)", "Practice Mode: ON (click to reveal)")
                    : t(lang, "Mashq rejimi: O'CHIQ", "Practice Mode: OFF")}
                </button>
              </div>

              <div className="space-y-3">
                {filteredQA.map((item) => {
                  const isOpen = !practiceMode || Boolean(revealedIds[item.id]);
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl bg-[#16202B] border border-white/10 p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="text-[10px] font-mono-num uppercase px-2 py-0.5 rounded bg-white/10 text-slate-300 mr-2">
                            #{item.id} • {item.level} • Slide {item.slideRef}
                          </span>
                          <span className="font-display font-bold text-sm text-white">
                            {lang === "uz" ? item.questionUz : item.questionEn}
                          </span>
                        </div>
                        {practiceMode && (
                          <button
                            type="button"
                            onClick={() => toggleReveal(item.id)}
                            className="shrink-0 px-3 py-1 rounded bg-[#2563EB] hover:bg-blue-500 text-xs font-semibold"
                          >
                            {isOpen ? t(lang, "Yashirish", "Hide") : t(lang, "Javobni ko'rish", "Reveal")}
                          </button>
                        )}
                      </div>

                      {isOpen && (
                        <div className="mt-3 pt-3 border-t border-white/10 space-y-2 text-xs">
                          <p className="text-emerald-300 leading-relaxed">
                            <strong>UZ:</strong> {item.answerUz}
                          </p>
                          <p className="text-slate-300 leading-relaxed">
                            <strong>EN:</strong> {item.answerEn}
                          </p>
                          {item.mathDetail && (
                            <div className="bg-[#0B1117] p-2.5 rounded-lg">
                              <MathFormula tex={item.mathDetail} display className="text-sm text-amber-300" />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === "appendix" && (
            <div className="space-y-5 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#16202B] border border-white/10 p-4 space-y-2">
                  <h3 className="font-display font-bold text-blue-400">
                    {t(lang, "1. Ridge Gradient va Yopiq Yechim", "1. Ridge Gradient & Closed-Form Solution")}
                  </h3>
                  <MathFormula
                    tex="\frac{\partial J}{\partial w_j} = \frac{1}{m}\sum_{i=1}^m (\hat{y}^{(i)} - y^{(i)})x_j^{(i)} + \frac{\lambda}{m} w_j"
                    display
                    className="text-sm"
                  />
                  <MathFormula
                    tex="\frac{\partial J}{\partial b} = \frac{1}{m}\sum_{i=1}^m (\hat{y}^{(i)} - y^{(i)})"
                    display
                    className="text-sm"
                  />
                  <p className="text-xs text-slate-300">
                    {t(
                      lang,
                      "Markazlashtirilgan ma'lumotlar uchun yopiq yechim (XᵀX + λI musbat aniq va doim teskarilanuvchi):",
                      "For centered data, closed-form solution (XᵀX + λI is positive definite and invertible):"
                    )}
                  </p>
                  <MathFormula tex="w = (X^T X + \lambda I)^{-1} X^T y, \quad b = \bar{y} - \bar{x}^T w" display className="text-sm" />
                </div>

                <div className="rounded-xl bg-[#16202B] border border-white/10 p-4 space-y-2">
                  <h3 className="font-display font-bold text-amber-400">
                    {t(lang, "2. Lasso Subgradient va Soft Thresholding", "2. Lasso Subgradient & Soft Thresholding")}
                  </h3>
                  <p className="text-xs text-slate-300">
                    {t(
                      lang,
                      "|wⱼ| funksiyasi wⱼ = 0 da differensiallanmaydi. Nol bo'lmagan nuqtada jarima subgradienti:",
                      "|wⱼ| is non-differentiable at 0. For wⱼ ≠ 0, the penalty subgradient contribution is:"
                    )}
                  </p>
                  <MathFormula tex="\frac{\lambda}{2m}\,\text{sign}(w_j), \quad \text{va } w_j = 0 \text{ da } \left[-\frac{\lambda}{2m}, +\frac{\lambda}{2m}\right]" display className="text-sm" />
                  <p className="text-xs text-slate-300">
                    {t(
                      lang,
                      "Koordinata tushishi (Coordinate Descent) har bir wⱼ ni qolganlarini qotirib, soft-thresholding orqali yangilaydi.",
                      "Coordinate descent updates one wⱼ at a time via soft thresholding while holding others fixed."
                    )}
                  </p>
                </div>

                <div className="rounded-xl bg-[#16202B] border border-white/10 p-4 space-y-2">
                  <h3 className="font-display font-bold text-emerald-400">
                    {t(lang, "3. Elastic Net & Matritsa shartlanishi", "3. Elastic Net & Matrix Conditioning")}
                  </h3>
                  <MathFormula
                    tex="J_{\text{EN}}(w,b) = \frac{1}{2m}\left[\sum_{i=1}^m (\hat{y}^{(i)} - y^{(i)})^2 + \lambda_1 \sum_{j=1}^p |w_j| + \lambda_2 \sum_{j=1}^p w_j^2\right]"
                    display
                    className="text-xs"
                  />
                  <p className="text-xs text-slate-300">
                    {t(
                      lang,
                      "Multikollinearlikda XᵀX matritsasining xos qiymatlari nolga yaqinlashadi; +λI qo'shish yechimni barqarorlashtiradi.",
                      "Under multicollinearity, XᵀX has near-zero eigenvalues; adding λI stabilizes matrix inversion."
                    )}
                  </p>
                </div>

                <div className="rounded-xl bg-[#16202B] border border-white/10 p-4 space-y-2">
                  <h3 className="font-display font-bold text-slate-200">
                    {t(lang, "4. Ilmiy adabiyotlar va manbalar", "4. Verified Academic References")}
                  </h3>
                  <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                    <li>
                      Hoerl, A. E., &amp; Kennard, R. W. (1970). <em>Ridge Regression: Biased Estimation for Nonorthogonal Problems</em>. Technometrics, 12(1), 55–67.
                    </li>
                    <li>
                      Tibshirani, R. (1996). <em>Regression Shrinkage and Selection via the Lasso</em>. Journal of the Royal Statistical Society: Series B, 58(1), 267–288.
                    </li>
                    <li>
                      James, G., Witten, D., Hastie, T., &amp; Tibshirani, R. <em>An Introduction to Statistical Learning</em>.{" "}
                      <a href="https://www.statlearning.com/" target="_blank" rel="noreferrer" className="text-blue-400 underline">statlearning.com</a>
                    </li>
                    <li>
                      Hastie, T., Tibshirani, R., &amp; Friedman, J. <em>The Elements of Statistical Learning</em>.{" "}
                      <a href="https://hastie.su.domains/ElemStatLearn/" target="_blank" rel="noreferrer" className="text-blue-400 underline">ElemStatLearn</a>
                    </li>
                    <li>
                      scikit-learn Documentation: LinearRegression, Ridge, Lasso, StandardScaler, GridSearchCV.{" "}
                      <a href="https://scikit-learn.org/stable/modules/linear_model.html" target="_blank" rel="noreferrer" className="text-blue-400 underline">scikit-learn.org</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {tab === "overview" && (
            <div className="grid grid-cols-4 gap-3">
              {SLIDES_META.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    goToSlide(idx);
                    onClose();
                  }}
                  className={`text-left rounded-xl p-3.5 border transition ${
                    idx === currentSlide
                      ? "bg-[#2563EB]/25 border-[#2563EB] text-white"
                      : "bg-[#16202B] border-white/10 text-slate-300 hover:border-white/30"
                  }`}
                >
                  <div className="text-[10px] font-mono-num text-slate-400">
                    {String(s.id).padStart(2, "0")} • {lang === "uz" ? s.chapterUz : s.chapterEn}
                  </div>
                  <div className="font-display font-bold text-xs mt-1 leading-snug">
                    {lang === "uz" ? s.titleUz : s.titleEn}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
