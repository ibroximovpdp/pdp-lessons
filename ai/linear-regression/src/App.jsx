import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  GitBranch,
  Sliders,
  Trophy,
  Sparkles,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sun,
  Users,
  Wallet,
  ArrowRight,
  Zap,
  RotateCcw,
  Activity,
  ChevronRight,
  X,
} from "lucide-react";

// ============================================================================
// COLOR SYSTEM & CONSTANTS
// ============================================================================
const COLORS = {
  input: "#0ea5e9", // Sky Blue (x1, x2)
  weight: "#7c3aed", // Royal Purple (w1, w2, b)
  sum: "#f59e0b", // Amber Orange (z)
  active: "#10b981", // Emerald Green (1 / Faol)
  inactive: "#ef4444", // Coral Red (0 / O'chiq)
};

// ============================================================================
// GLOSSARY DATA (UZBEK ANALOGIES)
// ============================================================================
const GLOSSARY = {
  weight: {
    term: "Weight (w) — Vazn / Muhimlik",
    color: COLORS.weight,
    short: "Kirish signalining qarorga ta'sir kuchi.",
    analogy:
      "Tasavvur qiling, piknikka borishda ob-havo siz uchun juda muhim (w = +5), do'stlar esa o'rtacha muhim (w = +2). Agar biror omil sizni fikringizdan qaytarsa, uning vazni manfiy bo'ladi (masalan, w = -3).",
  },
  bias: {
    term: "Bias (b) — Boshlang'ich chegara",
    color: COLORS.weight,
    short: "Neyronning uyg'onish ostonasi (siljish).",
    analogy:
      "Bu sizning ichki kayfiyatingizga o'xshaydi. Agar siz tabiatni yaxshi ko'rsangiz, b musbat bo'ladi (osonroq rozi bo'lasiz). Agar dangasalik qilsangiz, b manfiy bo'ladi (masalan, b = -5 — qaror qabul qilish uchun kuchliroq sabablar kerak).",
  },
  sum: {
    term: "Weighted Sum (z) — Vaznli yig'indi",
    color: COLORS.sum,
    short: "Barcha kirishlar va vaznlar ko'paytmasining yig'indisi.",
    analogy:
      "Tarozi kabi: har bir dalilni (x) uning muhimligiga (w) ko'paytirib, umumiy ball (z) chiqaramiz: z = w₁x₁ + w₂x₂ + b. Bu xuddi Chiziqli Regressiyaning o'zi!",
  },
  activation: {
    term: "Activation Function — Faollashtirish funksiyasi",
    color: COLORS.active,
    short: "Oddiy sonni aqlli qarorga aylantiruvchi filtr.",
    analogy:
      "Chiziqli regressiya -100 dan +1000 gacha istalgan sonni chiqarishi mumkin. Lekin neyron 'Ha (1)' yoki 'Yo'q (0)' deyishi kerak. Faollashtirish funksiyasi z sonini ko'rib, yakuniy javobni beradi.",
  },
  sigmoid: {
    term: "Sigmoid — Ehtimollik egri chizig'i",
    color: COLORS.active,
    short: "Har qanday z sonini 0 va 1 oralig'iga siqadi.",
    analogy:
      "Keskin 'Ha' yoki 'Yo'q' deyish o'rniga, '88% ehtimol bilan boramiz' (0.88) deb yumshoq javob beradi. S-harfiga o'xshash chiroyli egri chiziq hosil qiladi.",
  },
  relu: {
    term: "ReLU — Musbat chiziqli filtr",
    color: COLORS.sum,
    short: "Manfiy sonlarni 0 ga, musbatlarni o'ziga tenglaydi.",
    analogy:
      "Juda oddiy qoida: agar yig'indi (z) 0 dan kichik bo'lsa — 'jim tur' (0). Agar 0 dan katta bo'lsa — 'aynan shu kuch bilan uzat' (z). Zamonaviy neyron tarmoqlarda eng ko'p ishlatiladi!",
  },
};

// ============================================================================
// HELPER: GLOWING "?" GLOSSARY BADGE
// ============================================================================
function GlossaryBadge({ itemKey, label, inline = false }) {
  const [open, setOpen] = useState(false);
  const info = GLOSSARY[itemKey];
  if (!info) return null;

  return (
    <span className={`relative ${inline ? "inline-flex" : "inline-flex"} items-center gap-1.5`}>
      {label && <span className="font-medium text-slate-700">{label}</span>}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={`${info.term} haqida tushuntirish`}
        className="group relative inline-flex h-5 w-5 items-center justify-center rounded-full border border-purple-200 bg-purple-50 text-purple-700 transition-all hover:scale-110 hover:bg-purple-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-purple-400 opacity-20 group-hover:opacity-40" />
        <HelpCircle className="h-3.5 w-3.5 relative z-10" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.95 }}
              transition={{ duration: 0.18 }}
              className="fixed left-4 right-4 bottom-4 sm:absolute sm:left-0 sm:right-auto sm:bottom-auto sm:top-7 z-50 sm:w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: info.color }}
                  />
                  <h4 className="text-sm font-bold text-slate-900 leading-tight">
                    {info.term}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="text-xs font-semibold text-slate-700 mb-1.5">
                {info.short}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                💡 <span className="font-medium text-slate-800">Oddiy misol:</span>{" "}
                {info.analogy}
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </span>
  );
}

// ============================================================================
// ANIMATED NUMBER COMPONENT
// ============================================================================
function AnimatedNumber({ value, decimals = 2, className = "" }) {
  const formatted =
    typeof value === "number" ? value.toFixed(decimals).replace(/\.00$/, "") : value;
  return (
    <motion.span
      key={formatted}
      initial={{ opacity: 0.5, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className={className}
    >
      {formatted}
    </motion.span>
  );
}

// ============================================================================
// TAB 1: CHIZIQLI REGRESSIYA VS NEYRON (ASOSIY G'OYA)
// ============================================================================
function TabOneOverview() {
  const [mode, setMode] = useState("neuron"); // 'regression' | 'neuron'

  // Piknikka boramizmi? state
  const [x1, setX1] = useState(1); // Ob-havo yaxshimi?
  const [x2, setX2] = useState(1); // Do'stlar boradimi?
  const [x3, setX3] = useState(0); // Pul bormi?

  const [w1, setW1] = useState(4);
  const [w2, setW2] = useState(2);
  const [w3, setW3] = useState(3);
  const [bias, setBias] = useState(-5);

  const z = x1 * w1 + x2 * w2 + x3 * w3 + bias;
  const decision = z >= 0 ? 1 : 0;

  return (
    <div className="space-y-8">
      {/* Section 1: Visual Transformation Diagram */}
      <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-5 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-semibold text-sky-700 mb-2">
              <GitBranch className="h-3.5 w-3.5" />
              Asosiy Ko'prik
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Chiziqli Regressiyadan Sun'iy Neyrongacha
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Sun'iy neyron — bu aslida{" "}
              <span className="font-semibold text-slate-800">Chiziqli Regressiya</span>{" "}
              formulasiga bitta{" "}
              <span className="font-semibold text-emerald-700">
                qaror qabul qiluvchi filtr (Aktivatsiya)
              </span>{" "}
              qo'shilgan shaklidir!
            </p>
          </div>

          {/* Toggle Switch */}
          <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm self-start">
            <button
              type="button"
              onClick={() => setMode("regression")}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                mode === "regression"
                  ? "bg-amber-500 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              1. Chiziqli Regressiya
            </button>
            <button
              type="button"
              onClick={() => setMode("neuron")}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                mode === "neuron"
                  ? "bg-emerald-500 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              2. Sun'iy Neyron (Perceptron)
            </button>
          </div>
        </div>

        {/* Interactive Morphing Pipeline */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
            {/* Step 1: Inputs */}
            <div className="md:col-span-3 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-1">
                Kirishlar (Ma'lumotlar)
              </div>
              <div className="flex items-center justify-between rounded-xl border border-sky-200 bg-sky-50/70 px-3.5 py-2.5">
                <span className="text-sm font-semibold text-slate-800">
                  x₁ {mode === "regression" ? "(Uy maydoni)" : "(Ob-havo)"}
                </span>
                <span className="rounded-lg bg-sky-500 px-2 py-0.5 text-xs font-bold text-white">
                  {mode === "regression" ? "120 m²" : "1"}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-sky-200 bg-sky-50/70 px-3.5 py-2.5">
                <span className="text-sm font-semibold text-slate-800">
                  x₂ {mode === "regression" ? "(Xonalar)" : "(Do'stlar)"}
                </span>
                <span className="rounded-lg bg-sky-500 px-2 py-0.5 text-xs font-bold text-white">
                  {mode === "regression" ? "3 ta" : "1"}
                </span>
              </div>
            </div>

            {/* Arrow */}
            <div className="md:col-span-1 flex justify-center">
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.6 }}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-50 border border-purple-200 text-purple-600 rotate-90 md:rotate-0"
              >
                <ArrowRight className="h-4 w-4" />
              </motion.div>
            </div>

            {/* Step 2: Weighted Sum (Common Core!) */}
            <div className="md:col-span-3 rounded-2xl border-2 border-amber-300 bg-amber-50/70 p-4 text-center relative">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 mb-1">
                Bir xil formula!
              </div>
              <div className="text-sm sm:text-base font-bold text-slate-900 font-mono">
                z = w₁x₁ + w₂x₂ + b
              </div>
              <p className="text-xs text-slate-600 mt-1.5">
                {mode === "regression"
                  ? "Natija to'g'ridan-to'g'ri chiqariladi"
                  : "Xuddi shu yig'indi keyingi bosqichga o'tadi"}
              </p>
            </div>

            {/* Arrow + Optional Activation Morph */}
            <div className="md:col-span-4 flex flex-col sm:flex-row items-center gap-3">
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, delay: 0.3 }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-50 border border-amber-200 text-amber-600 rotate-90 sm:rotate-0"
              >
                <ArrowRight className="h-4 w-4" />
              </motion.div>

              <AnimatePresence mode="wait">
                {mode === "neuron" ? (
                  <motion.div
                    key="activation-box"
                    initial={{ opacity: 0, scale: 0.85, x: -12 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.85, x: -12 }}
                    transition={{ duration: 0.28 }}
                    className="flex items-center gap-3 w-full"
                  >
                    <div className="flex-1 rounded-2xl border-2 border-purple-300 bg-purple-50 p-3 text-center">
                      <div className="text-[11px] font-bold uppercase text-purple-700">
                        Aktivatsiya σ(z)
                      </div>
                      <div className="text-xs font-semibold text-slate-700 mt-0.5">
                        z ≥ 0 bo'lsa → 1
                      </div>
                    </div>

                    <ArrowRight className="h-4 w-4 text-emerald-500 shrink-0 hidden sm:block" />

                    <div className="flex-1 rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-3.5 text-center shadow-[0_0_20px_rgba(16,185,129,0.18)]">
                      <div className="text-[11px] font-bold uppercase text-emerald-700">
                        Qaror (0 yoki 1)
                      </div>
                      <div className="text-lg font-extrabold text-emerald-600">
                        1 (FAOL)
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="regression-output"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.25 }}
                    className="w-full rounded-2xl border-2 border-amber-400 bg-amber-50 p-4 text-center shadow-[0_0_20px_rgba(245,158,11,0.15)]"
                  >
                    <div className="text-[11px] font-bold uppercase text-amber-700">
                      Uzluksiz Son (Chiqish)
                    </div>
                    <div className="text-2xl font-extrabold text-amber-600 mt-0.5">
                      85,000$
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Istalgan son chiqishi mumkin
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Comparison Strip */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-slate-100">
            <div
              className={`rounded-xl p-3.5 border transition-all ${
                mode === "regression"
                  ? "border-amber-300 bg-amber-50/50"
                  : "border-slate-200 bg-slate-50/50 opacity-75"
              }`}
            >
              <div className="text-xs font-bold text-amber-700 mb-1">
                Chiziqli Regressiya qachon kerak?
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Aniq bir <strong>sonni bashorat qilish</strong> kerak bo'lganda: uy narxi
                (85,000$), harorat (+24°C), yoki ball (92.5).
              </p>
            </div>
            <div
              className={`rounded-xl p-3.5 border transition-all ${
                mode === "neuron"
                  ? "border-emerald-300 bg-emerald-50/50"
                  : "border-slate-200 bg-slate-50/50 opacity-75"
              }`}
            >
              <div className="text-xs font-bold text-emerald-700 mb-1">
                Sun'iy Neyron qachon kerak?
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Qaror qabul qilish</strong> kerak bo'lganda: "Spammi yoki yo'q?",
                "Mushukmi yoki it?", "Piknikka boramizmi (1) yoki yo'qmi (0)?".
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Real-Life Analogy ("Piknikka boramizmi?") */}
      <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-5 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 border border-purple-200 px-3 py-1 text-xs font-semibold text-purple-700 mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              Hayotiy Misol
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              "Piknikka boramizmi?" — Neyron qanday fikrlaydi?
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Quyidagi shartlarni yoqib/o'chirib ko'ring va vaznlar (w) hamda chegara (b)
              yakuniy qarorni qanday o'zgartirishini kuzating.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setX1(1);
              setX2(1);
              setX3(0);
              setW1(4);
              setW2(2);
              setW3(3);
              setBias(-5);
            }}
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Qayta tiklash
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: 3 Toggles + Weights */}
          <div className="lg:col-span-7 space-y-3.5">
            {[
              {
                id: "x1",
                label: "Ob-havo yaxshimi?",
                sub: "x₁ (Kirish 1)",
                val: x1,
                setVal: setX1,
                w: w1,
                setW: setW1,
                icon: Sun,
                hint: "Quyoshli kun bo'lsa 1, yomg'ir bo'lsa 0",
              },
              {
                id: "x2",
                label: "Do'stlar boradimi?",
                sub: "x₂ (Kirish 2)",
                val: x2,
                setVal: setX2,
                w: w2,
                setW: setW2,
                icon: Users,
                hint: "Jamoa yig'ilsa 1, hamma band bo'lsa 0",
              },
              {
                id: "x3",
                label: "Pul bormi?",
                sub: "x₃ (Kirish 3)",
                val: x3,
                setVal: setX3,
                w: w3,
                setW: setW3,
                icon: Wallet,
                hint: "Byudjet yetarli bo'lsa 1, yo'q bo'lsa 0",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          item.val === 1
                            ? "border-sky-300 bg-sky-50 text-sky-600"
                            : "border-slate-200 bg-slate-50 text-slate-400"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-sky-600">
                            {item.sub}
                          </span>
                          <span className="text-sm font-bold text-slate-900">
                            {item.label}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">{item.hint}</p>
                      </div>
                    </div>

                    {/* 0 / 1 Toggle */}
                    <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                      <button
                        type="button"
                        onClick={() => item.setVal(0)}
                        className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                          item.val === 0
                            ? "bg-slate-700 text-white shadow-sm"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        0 (Yo'q)
                      </button>
                      <button
                        type="button"
                        onClick={() => item.setVal(1)}
                        className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                          item.val === 1
                            ? "bg-sky-500 text-white shadow-sm"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        1 (Ha)
                      </button>
                    </div>
                  </div>

                  {/* Weight slider */}
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-3">
                    <span className="text-xs font-semibold text-purple-700 whitespace-nowrap">
                      Muhimlik (w): <span className="font-mono font-bold">{item.w}</span>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={6}
                      step={1}
                      value={item.w}
                      onChange={(e) => item.setW(Number(e.target.value))}
                      className="w-full accent-purple-600 cursor-pointer"
                    />
                  </div>
                </div>
              );
            })}

            {/* Bias control */}
            <div className="rounded-2xl border border-purple-200 bg-purple-50/50 p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-purple-900">
                    Bias (b) — Boshlang'ich chegara
                  </span>
                  <GlossaryBadge itemKey="bias" />
                </div>
                <span className="rounded-lg bg-purple-600 px-2.5 py-0.5 text-xs font-bold text-white font-mono">
                  b = {bias}
                </span>
              </div>
              <input
                type="range"
                min={-10}
                max={2}
                step={1}
                value={bias}
                onChange={(e) => setBias(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer"
              />
              <p className="text-xs text-purple-800 mt-1.5">
                {bias <= -6
                  ? "Juda talabchan kayfiyat: piknikka chiqish uchun deyarli barcha shartlar bajarilishi kerak."
                  : bias >= 0
                  ? "Juda ijobiy kayfiyat: hatto shartlar kam bo'lsa ham borishga tayyorsiz!"
                  : "Muvozanatli chegara: umumiy ball 5 dan oshgandagina piknikka borasiz."}
              </p>
            </div>
          </div>

          {/* Right: Live Math & Decision */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-3">
                Jonli Hisob-Kitob
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 font-mono text-sm space-y-2">
                <div className="flex justify-between text-slate-600">
                  <span>Ob-havo (x₁·w₁):</span>
                  <span className="font-bold text-slate-900">
                    {x1} · {w1} = {x1 * w1}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Do'stlar (x₂·w₂):</span>
                  <span className="font-bold text-slate-900">
                    {x2} · {w2} = {x2 * w2}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Pul (x₃·w₃):</span>
                  <span className="font-bold text-slate-900">
                    {x3} · {w3} = {x3 * w3}
                  </span>
                </div>
                <div className="flex justify-between text-purple-700 border-b border-amber-200 pb-2">
                  <span>Chegara (b):</span>
                  <span className="font-bold">{bias}</span>
                </div>
                <div className="flex justify-between items-center pt-1 text-base font-extrabold text-amber-700">
                  <span>Umumiy yig'indi (z):</span>
                  <AnimatedNumber value={z} decimals={0} className="text-xl" />
                </div>
              </div>
            </div>

            {/* Final Decision Box */}
            <motion.div
              key={decision}
              initial={{ scale: 0.96, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className={`mt-6 rounded-2xl border-2 p-5 text-center transition-colors ${
                decision === 1
                  ? "border-emerald-400 bg-emerald-50 shadow-[0_0_28px_rgba(16,185,129,0.2)]"
                  : "border-red-300 bg-red-50 shadow-[0_0_24px_rgba(239,68,68,0.15)]"
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-wider mb-1 text-slate-500">
                Aktivatsiya Natijasi (z ≥ 0 ?)
              </div>
              <div
                className={`text-3xl font-black mb-1 ${
                  decision === 1 ? "text-emerald-600" : "text-red-500"
                }`}
              >
                {decision === 1 ? "1 — PIKNIKKA BORAMIZ!" : "0 — UYDA QOLAMIZ"}
              </div>
              <p className="text-xs text-slate-600">
                {decision === 1
                  ? `z = ${z} (0 dan katta yoki teng) bo'lgani uchun neyron faollashdi!`
                  : `z = ${z} (0 dan kichik) bo'lgani uchun neyron o'chiq qoldi.`}
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// ACTIVATION MINI SVG GRAPH
// ============================================================================
function ActivationMiniGraph({ fnType, z, output }) {
  const width = 260;
  const height = 140;
  const padX = 26;
  const padY = 18;

  // Map z in [-8, 8] to x pixel
  const clampZ = Math.max(-8, Math.min(8, z));
  const mapX = (val) => padX + ((val + 8) / 16) * (width - padX * 2);

  // Map y depending on fnType
  const yMax = fnType === "relu" ? 8 : 1.2;
  const yMin = fnType === "relu" ? -1 : -0.2;
  const mapY = (val) => {
    const clamped = Math.max(yMin, Math.min(yMax, val));
    return height - padY - ((clamped - yMin) / (yMax - yMin)) * (height - padY * 2);
  };

  // Build curve path
  const points = [];
  for (let i = -8; i <= 8; i += 0.25) {
    let yVal = 0;
    if (fnType === "step") {
      yVal = i >= 0 ? 1 : 0;
    } else if (fnType === "sigmoid") {
      yVal = 1 / (1 + Math.exp(-i));
    } else {
      yVal = Math.max(0, i);
    }
    points.push(`${mapX(i).toFixed(1)},${mapY(yVal).toFixed(1)}`);
  }

  const dotX = mapX(clampZ);
  const dotY = mapY(output);
  const zeroX = mapX(0);
  const zeroY = mapY(0);

  const isActive = fnType === "sigmoid" ? output >= 0.5 : output > 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-bold text-slate-700">
          Aktivatsiya grafigi
        </span>
        <span className="text-[11px] font-mono text-slate-500">
          z = {z.toFixed(1)} → y = {output.toFixed(2)}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-36 overflow-visible"
      >
        {/* Grid Axes */}
        <line
          x1={padX}
          y1={zeroY}
          x2={width - padX}
          y2={zeroY}
          stroke="#cbd5e1"
          strokeWidth="1.2"
        />
        <line
          x1={zeroX}
          y1={padY}
          x2={zeroX}
          y2={height - padY}
          stroke="#cbd5e1"
          strokeWidth="1.2"
        />

        {/* Axis labels */}
        <text x={width - padX + 4} y={zeroY + 4} fontSize="10" fill="#64748b">
          z
        </text>
        <text x={zeroX - 10} y={padY - 4} fontSize="10" fill="#64748b">
          y
        </text>

        {/* Curve */}
        <polyline
          fill="none"
          stroke="#7c3aed"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points.join(" ")}
        />

        {/* Guide lines from dot to axes */}
        <line
          x1={dotX}
          y1={dotY}
          x2={dotX}
          y2={zeroY}
          stroke="#f59e0b"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <line
          x1={zeroX}
          y1={dotY}
          x2={dotX}
          y2={dotY}
          stroke={isActive ? COLORS.active : COLORS.inactive}
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />

        {/* Current Point */}
        <motion.circle
          cx={0}
          cy={0}
          r={6}
          fill={isActive ? COLORS.active : COLORS.inactive}
          stroke="#ffffff"
          strokeWidth="2"
          initial={{ x: dotX, y: dotY }}
          animate={{ x: dotX, y: dotY }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
        />
      </svg>
    </div>
  );
}

// ============================================================================
// TAB 2: JONLI NEYRON LABORATORIYASI (INTERACTIVE NEURON SIMULATOR)
// ============================================================================
function TabTwoSimulator() {
  const [x1, setX1] = useState(1);
  const [x2, setX2] = useState(0);
  const [w1, setW1] = useState(2.5);
  const [w2, setW2] = useState(-1.5);
  const [bias, setBias] = useState(-0.5);
  const [activationFn, setActivationFn] = useState("step"); // 'step' | 'sigmoid' | 'relu'

  const z = useMemo(() => x1 * w1 + x2 * w2 + bias, [x1, x2, w1, w2, bias]);

  const output = useMemo(() => {
    if (activationFn === "step") return z >= 0 ? 1 : 0;
    if (activationFn === "sigmoid") return 1 / (1 + Math.exp(-z));
    return Math.max(0, z);
  }, [z, activationFn]);

  const isActive =
    activationFn === "step"
      ? output === 1
      : activationFn === "sigmoid"
      ? output >= 0.5
      : output > 0;

  // Dynamic synapse styling
  const getSynapseProps = (w) => {
    const thickness = Math.max(1.5, Math.min(9, Math.abs(w) * 1.8 + 1.5));
    const color =
      w > 0 ? COLORS.weight : w < 0 ? COLORS.inactive : "#94a3b8";
    return { thickness, color };
  };

  const syn1 = getSynapseProps(w1);
  const syn2 = getSynapseProps(w2);

  return (
    <div className="space-y-6">
      {/* Header + Glossary Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Jonli Neyron Laboratoriyasi
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Kirishlar (x), vaznlar (w) va chegarani (b) o'zgartirib, neyronning jonli
            ishlashini kuzating.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <GlossaryBadge itemKey="weight" label="Vazn (w)" />
          <GlossaryBadge itemKey="bias" label="Bias (b)" />
          <GlossaryBadge itemKey="sum" label="Yig'indi (z)" />
          <GlossaryBadge itemKey="activation" label="Aktivatsiya" />
        </div>
      </div>

      {/* Main Simulator Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left/Center: Interactive SVG Neural Diagram */}
        <div className="xl:col-span-8 rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Interaktiv Neyron Sxemasi
            </span>
            <div className="flex items-center gap-4 text-[11px] font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-purple-600" />
                Musbat vazn (+w)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                Manfiy vazn (-w)
              </span>
            </div>
          </div>

          {/* SVG Diagram */}
          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 720 340"
              className="w-full min-w-[540px] h-auto select-none"
            >
              <defs>
                <filter id="glow-green" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="glow-red" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* SYNAPSE 1: x1 (110, 95) -> Core (350, 170) */}
              <motion.line
                x1={110}
                y1={95}
                x2={350}
                y2={170}
                stroke={syn1.color}
                strokeOpacity={0.35}
                strokeLinecap="round"
                animate={{ strokeWidth: syn1.thickness }}
                transition={{ duration: 0.2 }}
              />
              {/* Animated Pulse 1 */}
              {x1 > 0 && (
                <motion.circle
                  r={4.5}
                  cx={0}
                  cy={0}
                  fill={COLORS.input}
                  initial={{ x: 110, y: 95, opacity: 0 }}
                  animate={{
                    x: [110, 350],
                    y: [95, 170],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              )}

              {/* SYNAPSE 2: x2 (110, 245) -> Core (350, 170) */}
              <motion.line
                x1={110}
                y1={245}
                x2={350}
                y2={170}
                stroke={syn2.color}
                strokeOpacity={0.35}
                strokeLinecap="round"
                animate={{ strokeWidth: syn2.thickness }}
                transition={{ duration: 0.2 }}
              />
              {/* Animated Pulse 2 */}
              {x2 > 0 && (
                <motion.circle
                  r={4.5}
                  cx={0}
                  cy={0}
                  fill={COLORS.input}
                  initial={{ x: 110, y: 245, opacity: 0 }}
                  animate={{
                    x: [110, 350],
                    y: [245, 170],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 1.4,
                    delay: 0.45,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              )}

              {/* SYNAPSE OUT: Core (350, 170) -> Output (605, 170) */}
              <line
                x1={425}
                y1={170}
                x2={560}
                y2={170}
                stroke={isActive ? COLORS.active : COLORS.inactive}
                strokeWidth={4}
                strokeOpacity={0.4}
                strokeLinecap="round"
              />
              <motion.circle
                r={5}
                cx={0}
                cy={0}
                fill={isActive ? COLORS.active : COLORS.inactive}
                initial={{ x: 425, y: 170, opacity: 0 }}
                animate={{
                  x: [425, 560],
                  y: [170, 170],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Weight Badges on Synapses */}
              <g transform="translate(215, 118)">
                <rect
                  x="-32"
                  y="-14"
                  width="64"
                  height="26"
                  rx="13"
                  fill="#ffffff"
                  stroke={syn1.color}
                  strokeWidth="1.5"
                />
                <text
                  textAnchor="middle"
                  y="4"
                  fontSize="12"
                  fontWeight="700"
                  fill={syn1.color}
                >
                  w₁ = {w1.toFixed(1)}
                </text>
              </g>

              <g transform="translate(215, 222)">
                <rect
                  x="-32"
                  y="-14"
                  width="64"
                  height="26"
                  rx="13"
                  fill="#ffffff"
                  stroke={syn2.color}
                  strokeWidth="1.5"
                />
                <text
                  textAnchor="middle"
                  y="4"
                  fontSize="12"
                  fontWeight="700"
                  fill={syn2.color}
                >
                  w₂ = {w2.toFixed(1)}
                </text>
              </g>

              {/* INPUT NODE 1 */}
              <g transform="translate(80, 95)">
                <circle
                  r={36}
                  fill="#f0f9ff"
                  stroke={COLORS.input}
                  strokeWidth="2.5"
                />
                <text
                  textAnchor="middle"
                  y="-6"
                  fontSize="12"
                  fontWeight="700"
                  fill="#0369a1"
                >
                  x₁
                </text>
                <text
                  textAnchor="middle"
                  y="15"
                  fontSize="17"
                  fontWeight="800"
                  fill="#0f172a"
                >
                  {x1.toFixed(1)}
                </text>
              </g>

              {/* INPUT NODE 2 */}
              <g transform="translate(80, 245)">
                <circle
                  r={36}
                  fill="#f0f9ff"
                  stroke={COLORS.input}
                  strokeWidth="2.5"
                />
                <text
                  textAnchor="middle"
                  y="-6"
                  fontSize="12"
                  fontWeight="700"
                  fill="#0369a1"
                >
                  x₂
                </text>
                <text
                  textAnchor="middle"
                  y="15"
                  fontSize="17"
                  fontWeight="800"
                  fill="#0f172a"
                >
                  {x2.toFixed(1)}
                </text>
              </g>

              {/* BIAS BADGE ABOVE CORE */}
              <g transform="translate(350, 52)">
                <rect
                  x="-42"
                  y="-15"
                  width="84"
                  height="28"
                  rx="14"
                  fill="#f5f3ff"
                  stroke={COLORS.weight}
                  strokeWidth="1.5"
                />
                <text
                  textAnchor="middle"
                  y="4"
                  fontSize="12"
                  fontWeight="700"
                  fill={COLORS.weight}
                >
                  b = {bias.toFixed(1)}
                </text>
                <line
                  x1={0}
                  y1={13}
                  x2={0}
                  y2={38}
                  stroke={COLORS.weight}
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
              </g>

              {/* CENTER NEURON CORE */}
              <g transform="translate(350, 170)">
                <circle
                  r={80}
                  fill="#fffbeb"
                  stroke={COLORS.sum}
                  strokeWidth="3"
                />
                <text
                  textAnchor="middle"
                  y="-42"
                  fontSize="11"
                  fontWeight="700"
                  fill="#b45309"
                >
                  VAZNLI YIG'INDI (z)
                </text>
                <text
                  textAnchor="middle"
                  y="-18"
                  fontSize="11"
                  fontFamily="monospace"
                  fill="#475569"
                >
                  ({x1.toFixed(1)}·{w1.toFixed(1)}) + ({x2.toFixed(1)}·{w2.toFixed(1)})
                </text>
                <text
                  textAnchor="middle"
                  y="0"
                  fontSize="11"
                  fontFamily="monospace"
                  fill="#475569"
                >
                  + ({bias.toFixed(1)})
                </text>
                <line
                  x1="-48"
                  y1="12"
                  x2="48"
                  y2="12"
                  stroke="#fde68a"
                  strokeWidth="1.5"
                />
                <text
                  textAnchor="middle"
                  y="36"
                  fontSize="20"
                  fontWeight="800"
                  fill="#d97706"
                >
                  z = {z.toFixed(2)}
                </text>
              </g>

              {/* ACTIVATION LABEL ON OUTGOING LINE */}
              <g transform="translate(492, 146)">
                <rect
                  x="-38"
                  y="-12"
                  width="76"
                  height="22"
                  rx="11"
                  fill="#ffffff"
                  stroke="#cbd5e1"
                  strokeWidth="1.2"
                />
                <text
                  textAnchor="middle"
                  y="3"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#475569"
                >
                  {activationFn === "step"
                    ? "Step(z)"
                    : activationFn === "sigmoid"
                    ? "Sigmoid(z)"
                    : "ReLU(z)"}
                </text>
              </g>

              {/* RIGHT OUTPUT NODE */}
              <g transform="translate(615, 170)">
                <motion.circle
                  r={54}
                  fill={isActive ? "#ecfdf5" : "#fef2f2"}
                  stroke={isActive ? COLORS.active : COLORS.inactive}
                  strokeWidth="3.5"
                  filter={isActive ? "url(#glow-green)" : "url(#glow-red)"}
                  animate={{ scale: isActive ? [1, 1.03, 1] : 1 }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />
                <text
                  textAnchor="middle"
                  y="-14"
                  fontSize="11"
                  fontWeight="700"
                  fill={isActive ? "#047857" : "#b91c1c"}
                >
                  {isActive ? "FAOL" : "O'CHIQ"}
                </text>
                <text
                  textAnchor="middle"
                  y="14"
                  fontSize="24"
                  fontWeight="900"
                  fill={isActive ? "#059669" : "#dc2626"}
                >
                  {activationFn === "step" ? output : output.toFixed(2)}
                </text>
              </g>
            </svg>
          </div>

          {/* Live Step-by-Step Text Explanation */}
          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-xs sm:text-sm text-slate-700 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-bold text-amber-600">Formula: </span>
              <span className="font-mono">
                z = ({x1.toFixed(1)} × {w1.toFixed(1)}) + ({x2.toFixed(1)} ×{" "}
                {w2.toFixed(1)}) + ({bias.toFixed(1)}) ={" "}
                <strong className="text-amber-700">{z.toFixed(2)}</strong>
              </span>
            </div>
            <div
              className={`font-bold px-3 py-1 rounded-full text-xs ${
                isActive
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              Chiqish y = {activationFn === "step" ? output : output.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Right: Controls & Activation Graph */}
        <div className="xl:col-span-4 space-y-4">
          {/* Inputs & Weights Sliders */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Boshqaruv Paneli
            </div>

            {/* x1 */}
            <div className="rounded-2xl bg-white p-3.5 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sky-600">
                  Kirish x₁ = {x1.toFixed(1)}
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setX1(0)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      x1 === 0 ? "bg-slate-700 text-white" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    0
                  </button>
                  <button
                    type="button"
                    onClick={() => setX1(1)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      x1 === 1 ? "bg-sky-500 text-white" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    1
                  </button>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.1}
                value={x1}
                onChange={(e) => setX1(Number(e.target.value))}
                className="w-full accent-sky-500 cursor-pointer"
              />
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-bold text-purple-700">
                  Vazn w₁ = {w1.toFixed(1)}
                </span>
              </div>
              <input
                type="range"
                min={-4}
                max={4}
                step={0.5}
                value={w1}
                onChange={(e) => setW1(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>

            {/* x2 */}
            <div className="rounded-2xl bg-white p-3.5 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sky-600">
                  Kirish x₂ = {x2.toFixed(1)}
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setX2(0)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      x2 === 0 ? "bg-slate-700 text-white" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    0
                  </button>
                  <button
                    type="button"
                    onClick={() => setX2(1)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      x2 === 1 ? "bg-sky-500 text-white" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    1
                  </button>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.1}
                value={x2}
                onChange={(e) => setX2(Number(e.target.value))}
                className="w-full accent-sky-500 cursor-pointer"
              />
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-bold text-purple-700">
                  Vazn w₂ = {w2.toFixed(1)}
                </span>
              </div>
              <input
                type="range"
                min={-4}
                max={4}
                step={0.5}
                value={w2}
                onChange={(e) => setW2(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>

            {/* Bias */}
            <div className="rounded-2xl bg-white p-3.5 border border-slate-200 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-700">
                  Bias (b) = {bias.toFixed(1)}
                </span>
              </div>
              <input
                type="range"
                min={-5}
                max={5}
                step={0.5}
                value={bias}
                onChange={(e) => setBias(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Activation Function Selector + Graph */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Aktivatsiya Funksiyasi
              </span>
              <div className="flex items-center gap-2">
                <GlossaryBadge itemKey="sigmoid" />
                <GlossaryBadge itemKey="relu" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-white p-1 border border-slate-200">
              {[
                { id: "step", label: "Zinapoya" },
                { id: "sigmoid", label: "Sigmoid" },
                { id: "relu", label: "ReLU" },
              ].map((fn) => (
                <button
                  key={fn.id}
                  type="button"
                  onClick={() => setActivationFn(fn.id)}
                  className={`rounded-lg py-1.5 text-xs font-bold transition ${
                    activationFn === fn.id
                      ? "bg-purple-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {fn.label}
                </button>
              ))}
            </div>

            <ActivationMiniGraph fnType={activationFn} z={z} output={output} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// TAB 3: DOSKADAGI MISOLLAR & MINI SINOV (PRACTICE ARENA)
// ============================================================================
const PUZZLES = [
  {
    id: 1,
    title: "1-Masala: Oddiy Perceptron (Zinapoya)",
    prompt:
      "Berilgan qiymatlar asosida avval z yig'indini hisoblang, so'ng Zinapoya (Step: z ≥ 0 → 1) funksiyasi natijasini toping.",
    params: { x1: 1, w1: 3, x2: 0, w2: 5, b: -2 },
    fnName: "Step (Zinapoya: z ≥ 0 bo'lsa 1, aks holda 0)",
    correctZ: 1,
    options: ["0", "1", "3", "-2"],
    correctOption: "1",
    explanation:
      "z = (1 · 3) + (0 · 5) + (-2) = 3 + 0 - 2 = 1. Natija z = 1 ≥ 0 bo'lgani uchun Zinapoya funksiyasi 1 (FAOL) chiqaradi!",
  },
  {
    id: 2,
    title: "2-Masala: Manfiy vazn va ReLU",
    prompt:
      "Bu safar w₂ manfiy! Avval z ni toping, keyin ReLU(z) = max(0, z) funksiyasi natijasini tanlang.",
    params: { x1: 1, w1: 2, x2: 1, w2: -4, b: -1 },
    fnName: "ReLU (Manfiy bo'lsa 0, musbat bo'lsa z)",
    correctZ: -3,
    options: ["-3", "0", "2", "1"],
    correctOption: "0",
    explanation:
      "z = (1 · 2) + (1 · -4) + (-1) = 2 - 4 - 1 = -3. ReLU barcha manfiy sonlarni 0 ga aylantiradi, shuning uchun javob 0!",
  },
  {
    id: 3,
    title: "3-Masala: ReLU bilan kuchli signal",
    prompt:
      "Ikkala kirish ham faol (1). z yig'indini hisoblab, ReLU(z) natijasini toping.",
    params: { x1: 1, w1: 4, x2: 1, w2: 2, b: -1 },
    fnName: "ReLU (Manfiy bo'lsa 0, musbat bo'lsa z)",
    correctZ: 5,
    options: ["0", "1", "5", "6"],
    correctOption: "5",
    explanation:
      "z = (1 · 4) + (1 · 2) + (-1) = 4 + 2 - 1 = 5. Son musbat bo'lgani uchun ReLU uni o'zgarishsiz qoldiradi: javob 5!",
  },
];

function TabThreePractice() {
  const [answers, setAnswers] = useState({}); // { [puzzleId]: { zInput, selectedOption, checked } }

  const handleSelectOption = (puzzleId, opt) => {
    setAnswers((prev) => ({
      ...prev,
      [puzzleId]: {
        ...prev[puzzleId],
        selectedOption: opt,
        checked: true,
      },
    }));
  };

  const handleZChange = (puzzleId, val) => {
    setAnswers((prev) => ({
      ...prev,
      [puzzleId]: {
        ...prev[puzzleId],
        zInput: val,
      },
    }));
  };

  const solvedCount = PUZZLES.filter(
    (p) => answers[p.id]?.selectedOption === p.correctOption
  ).length;

  return (
    <div className="space-y-8">
      {/* Header + Score */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700 mb-2">
            <Trophy className="h-3.5 w-3.5" />
            Amaliy Mashq
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Doskadagi Misollar & Mini Sinov
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Quyidagi 3 ta tezkor misolni yechib, neyron formulasini mustahkamlang.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm self-start shrink-0">
          <div className="text-right">
            <div className="text-[11px] font-bold uppercase text-slate-400">
              Natija
            </div>
            <div className="text-xl font-black text-emerald-600 whitespace-nowrap">
              {solvedCount} / {PUZZLES.length}
            </div>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Zap className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Puzzles Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {PUZZLES.map((puzzle) => {
          const state = answers[puzzle.id] || {};
          const isCorrect = state.selectedOption === puzzle.correctOption;
          const zVal = Number(state.zInput);
          const zIsRight =
            state.zInput !== undefined &&
            state.zInput !== "" &&
            zVal === puzzle.correctZ;

          return (
            <div
              key={puzzle.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
            >
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1.5">
                  {puzzle.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {puzzle.prompt}
                </p>

                {/* Given Parameters */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs space-y-1.5 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sky-600 font-bold">
                      x₁ = {puzzle.params.x1}
                    </span>
                    <span className="text-purple-700 font-bold">
                      w₁ = {puzzle.params.w1}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sky-600 font-bold">
                      x₂ = {puzzle.params.x2}
                    </span>
                    <span className="text-purple-700 font-bold">
                      w₂ = {puzzle.params.w2}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-1.5">
                    <span className="text-purple-700 font-bold">
                      Bias (b) = {puzzle.params.b}
                    </span>
                  </div>
                </div>

                {/* Step 1: Optional Z input */}
                <div className="mb-4">
                  <label className="block text-xs font-bold text-amber-700 mb-1.5">
                    1-qadam: z = w₁x₁ + w₂x₂ + b nechiga teng?
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="z qiymatini yozing..."
                      value={state.zInput ?? ""}
                      onChange={(e) => handleZChange(puzzle.id, e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-mono focus:border-amber-400 focus:bg-white focus:outline-none"
                    />
                    {state.zInput !== undefined && state.zInput !== "" && (
                      <span
                        className={`text-xs font-bold px-2 py-1 rounded-lg ${
                          zIsRight
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {zIsRight ? "To'g'ri!" : "Tekshiring"}
                      </span>
                    )}
                  </div>
                </div>

                {/* Step 2: Activation Output Choice */}
                <div>
                  <div className="text-xs font-bold text-slate-700 mb-2">
                    2-qadam: {puzzle.fnName}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {puzzle.options.map((opt) => {
                      const selected = state.selectedOption === opt;
                      const showRight = selected && opt === puzzle.correctOption;
                      const showWrong = selected && opt !== puzzle.correctOption;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectOption(puzzle.id, opt)}
                          className={`rounded-xl border py-2.5 text-sm font-bold font-mono transition-all ${
                            showRight
                              ? "border-emerald-500 bg-emerald-500 text-white shadow-sm"
                              : showWrong
                              ? "border-red-400 bg-red-500 text-white shadow-sm"
                              : "border-slate-200 bg-slate-50 text-slate-800 hover:border-purple-300 hover:bg-purple-50"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Animated Feedback */}
              <AnimatePresence>
                {state.checked && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-4 rounded-2xl border p-3.5 text-xs leading-relaxed ${
                      isCorrect
                        ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                        : "border-red-200 bg-red-50 text-red-900"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold mb-1">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          <span>Barakalla! To'g'ri javob!</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-red-600" />
                          <span>Qayta urinib ko'ring!</span>
                        </>
                      )}
                    </div>
                    <p>{puzzle.explanation}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Interactive Glossary Strip */}
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-3">
          <HelpCircle className="h-4 w-4 text-purple-600" />
          <h3 className="text-sm font-bold text-slate-900">
            Tezkor Lug'at — "?" belgilarini bosib oddiy tushuntirishni o'qing
          </h3>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2">
            <GlossaryBadge itemKey="weight" label="Weight (w)" />
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2">
            <GlossaryBadge itemKey="bias" label="Bias (b)" />
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2">
            <GlossaryBadge itemKey="sum" label="Weighted Sum (z)" />
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2">
            <GlossaryBadge itemKey="activation" label="Activation Function" />
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2">
            <GlossaryBadge itemKey="sigmoid" label="Sigmoid" />
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2">
            <GlossaryBadge itemKey="relu" label="ReLU" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APP SHELL
// ============================================================================
const TABS = [
  {
    id: "tab1",
    title: "1. Chiziqli Regressiya vs. Neyron",
    subtitle: "Asosiy G'oya",
    icon: GitBranch,
  },
  {
    id: "tab2",
    title: "2. Jonli Neyron Laboratoriyasi",
    subtitle: "Interaktiv Simulyator",
    icon: Sliders,
  },
  {
    id: "tab3",
    title: "3. Doskadagi Misollar & Mini Sinov",
    subtitle: "Amaliy Mashqlar",
    icon: Trophy,
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("tab1");

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Educational Header */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur sticky top-0 z-30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-purple-600 to-emerald-500 text-white shadow-sm">
                <Brain className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                  Chiziqli Regressiya → Sun'iy Neyron
                </h1>
                <p className="text-xs text-slate-500">
                  Interaktiv o'quv laboratoriyasi (Perceptron asoslari)
                </p>
              </div>
            </div>

            {/* Color Legend Pills */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-sky-700">
                <span className="h-2 w-2 rounded-full bg-sky-500" />
                Kirish (x)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-2.5 py-1 text-purple-700">
                <span className="h-2 w-2 rounded-full bg-purple-600" />
                Vazn & Bias (w, b)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-amber-700">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                Yig'indi (z)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Natija (y)
              </span>
            </div>
          </div>

          {/* 3 Clean Tabs */}
          <nav className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 text-left transition-all ${
                    isActive
                      ? "border-purple-300 bg-purple-50/80 text-purple-950 shadow-sm"
                      : "border-slate-200 bg-slate-50/70 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                        isActive
                          ? "bg-purple-600 text-white"
                          : "bg-white border border-slate-200 text-slate-500"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold leading-snug">
                        {tab.title}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {tab.subtitle}
                      </div>
                    </div>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isActive ? "text-purple-600 translate-x-0.5" : "text-slate-300"
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "tab1" && <TabOneOverview />}
            {activeTab === "tab2" && <TabTwoSimulator />}
            {activeTab === "tab3" && <TabThreePractice />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
