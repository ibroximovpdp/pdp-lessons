import { useCallback, useEffect, useState } from "react";
import { SLIDES_META } from "./data/slidesMeta";
import { Lang } from "./types/presentation";
import { DrawerTab, PresenterDrawer } from "./components/PresenterDrawer";
import { t } from "./utils/i18n";

import { Slide01Intro } from "./components/slides/Slide01Intro";
import { Slide02Regression } from "./components/slides/Slide02Regression";
import { Slide03LinearRegression } from "./components/slides/Slide03LinearRegression";
import { Slide04CostFunction } from "./components/slides/Slide04CostFunction";
import { Slide05Overfitting } from "./components/slides/Slide05Overfitting";
import { Slide06Regularization } from "./components/slides/Slide06Regularization";
import { Slide07RidgeScience } from "./components/slides/Slide07RidgeScience";
import { Slide08RidgeAction } from "./components/slides/Slide08RidgeAction";
import { Slide09LassoScience } from "./components/slides/Slide09LassoScience";
import { Slide10LassoAction } from "./components/slides/Slide10LassoAction";
import { Slide11Geometry } from "./components/slides/Slide11Geometry";
import { Slide12Laboratory } from "./components/slides/Slide12Laboratory";
import { Slide13BestPractices } from "./components/slides/Slide13BestPractices";
import { Slide14Python } from "./components/slides/Slide14Python";
import { Slide15Challenge } from "./components/slides/Slide15Challenge";
import { Slide16Conclusion } from "./components/slides/Slide16Conclusion";

const SLIDE_COMPONENTS = [
  Slide01Intro,
  Slide02Regression,
  Slide03LinearRegression,
  Slide04CostFunction,
  Slide05Overfitting,
  Slide06Regularization,
  Slide07RidgeScience,
  Slide08RidgeAction,
  Slide09LassoScience,
  Slide10LassoAction,
  Slide11Geometry,
  Slide12Laboratory,
  Slide13BestPractices,
  Slide14Python,
  Slide15Challenge,
  Slide16Conclusion,
];

export function App() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [stage, setStage] = useState(0);
  const [lang, setLang] = useState<Lang>("uz");
  const [audienceEstimate, setAudienceEstimate] = useState<number | null>(null);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const meta = SLIDES_META[slideIdx];
  const maxStage = meta.stages - 1;

  const goToSlide = useCallback((idx: number, initialStage = 0) => {
    const clamped = Math.max(0, Math.min(SLIDES_META.length - 1, idx));
    setSlideIdx(clamped);
    setStage(initialStage);
  }, []);

  const nextStep = useCallback(() => {
    if (stage < maxStage) {
      setStage((s) => s + 1);
    } else if (slideIdx < SLIDES_META.length - 1) {
      setSlideIdx((i) => i + 1);
      setStage(0);
    }
  }, [stage, maxStage, slideIdx]);

  const prevStep = useCallback(() => {
    if (stage > 0) {
      setStage((s) => s - 1);
    } else if (slideIdx > 0) {
      const prevMeta = SLIDES_META[slideIdx - 1];
      setSlideIdx((i) => i - 1);
      setStage(prevMeta.stages - 1);
    }
  }, [stage, slideIdx]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || tag === "button") {
        return;
      }

      if (e.key === "Escape" && drawerTab) {
        setDrawerTab(null);
        return;
      }
      if (drawerTab) return;

      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextStep();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevStep();
      } else if (e.key.toLowerCase() === "f") {
        toggleFullscreen();
      } else if (e.key.toLowerCase() === "n") {
        setDrawerTab("notes");
      } else if (e.key.toLowerCase() === "q") {
        setDrawerTab("qa");
      } else if (e.key.toLowerCase() === "a") {
        setDrawerTab("appendix");
      } else if (e.key.toLowerCase() === "o") {
        setDrawerTab("overview");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [nextStep, prevStep, drawerTab, toggleFullscreen]);

  const CurrentSlide = SLIDE_COMPONENTS[slideIdx];
  const progressPct = ((slideIdx + 1) / SLIDES_META.length) * 100;

  return (
    <div className="w-screen h-screen bg-[#090D12] flex flex-col items-center justify-center overflow-hidden select-none">
      {/* Top Presenter Bar (subtle, unobtrusive) */}
      <div className="w-full max-w-[1360px] px-4 py-2 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-[#F5F3ED] tracking-wide">
            RIDGE &amp; LASSO
          </span>
          <span className="text-slate-600">|</span>
          <span className="font-mono-num">
            {String(slideIdx + 1).padStart(2, "0")} / {SLIDES_META.length}
          </span>
          <span className="hidden sm:inline text-slate-400">
            • {lang === "uz" ? meta.chapterUz : meta.chapterEn}
          </span>
        </div>

        {/* Stage Indicator */}
        {meta.stages > 1 && (
          <div className="flex items-center gap-1.5">
            {Array.from({ length: meta.stages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStage(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx <= stage ? "w-5 bg-[#2563EB]" : "w-1.5 bg-slate-600"
                }`}
                title={`Stage ${idx + 1}`}
              />
            ))}
          </div>
        )}

        {/* Presenter Tools */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLang((l) => (l === "uz" ? "en" : "uz"))}
            className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-[#F5F3ED] font-mono-num font-bold transition"
          >
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setDrawerTab("overview")}
            className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 transition"
          >
            {t(lang, "Slaydlar (O)", "Slides (O)")}
          </button>
          <button
            type="button"
            onClick={() => setDrawerTab("notes")}
            className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 transition"
          >
            {t(lang, "Eslatma (N)", "Notes (N)")}
          </button>
          <button
            type="button"
            onClick={() => setDrawerTab("qa")}
            className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 transition"
          >
            Q&amp;A (Q)
          </button>
          <button
            type="button"
            onClick={() => setDrawerTab("appendix")}
            className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 transition"
          >
            {t(lang, "Ilova (A)", "Appendix (A)")}
          </button>
          <button
            type="button"
            onClick={() => setReducedMotion((r) => !r)}
            className={`px-2 py-1 rounded transition ${
              reducedMotion ? "bg-amber-600 text-white" : "bg-white/10 hover:bg-white/20"
            }`}
            title="Reduced Motion"
          >
            {reducedMotion ? "Static" : "Motion"}
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 transition"
            title="Fullscreen (F)"
          >
            ⛶
          </button>
        </div>
      </div>

      {/* 16:9 Presentation Stage */}
      <div className="relative w-full max-w-[1360px] flex-1 flex items-center justify-center px-4 pb-2 min-h-0">
        <div className="w-full h-full max-h-[765px] aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative">
          <CurrentSlide
            lang={lang}
            stage={stage}
            setStage={setStage}
            audienceEstimate={audienceEstimate}
            setAudienceEstimate={setAudienceEstimate}
            reducedMotion={reducedMotion}
            goToSlide={(idx) => goToSlide(idx)}
          />

          {/* Progress Line */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
            <div
              className="h-full bg-[#2563EB] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Navigation Controls */}
      <div className="w-full max-w-[1360px] px-4 pb-2 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goToSlide(slideIdx - 1)}
            disabled={slideIdx === 0}
            className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/15 disabled:opacity-30 transition"
          >
            ← {t(lang, "Oldingi slayd", "Prev Slide")}
          </button>
          <button
            type="button"
            onClick={prevStep}
            disabled={slideIdx === 0 && stage === 0}
            className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-[#F5F3ED] disabled:opacity-30 transition"
          >
            ‹ {t(lang, "Orqaga", "Back")}
          </button>
        </div>

        <span className="hidden md:inline text-[11px] text-slate-500">
          {lang === "uz" ? meta.titleUz : meta.titleEn}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={nextStep}
            disabled={slideIdx === SLIDES_META.length - 1 && stage === maxStage}
            className="px-3 py-1 rounded bg-[#2563EB] hover:bg-blue-500 text-white font-semibold disabled:opacity-30 transition"
          >
            {stage < maxStage
              ? t(lang, "Keyingi bosqich (Space) ›", "Next Stage (Space) ›")
              : t(lang, "Keyingi slayd ›", "Next Slide ›")}
          </button>
          <button
            type="button"
            onClick={() => goToSlide(slideIdx + 1)}
            disabled={slideIdx === SLIDES_META.length - 1}
            className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/15 disabled:opacity-30 transition"
          >
            {t(lang, "O'tkazib yuborish", "Skip Slide")} →
          </button>
        </div>
      </div>

      <PresenterDrawer
        tab={drawerTab}
        onClose={() => setDrawerTab(null)}
        lang={lang}
        currentSlide={slideIdx}
        goToSlide={(idx) => goToSlide(idx)}
      />
    </div>
  );
}

export default App;
