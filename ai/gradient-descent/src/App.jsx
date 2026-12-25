import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Calculator,
  Gamepad2,
  HelpCircle,
  Play,
  FastForward,
  RotateCcw,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Trophy,
  Zap,
  ArrowRight,
  Target,
  TrendingDown,
  Info,
  X,
  Award,
  Flame,
  ChevronRight,
} from 'lucide-react';

// ============================================================================
// GLOSSARY DATA (O'zbekcha sodda analogiyalar bilan)
// ============================================================================
const GLOSSARY = {
  weight: {
    term: 'Weight (w) — Vazn',
    color: 'purple',
    short: "Kirish ma'lumoti (x) ning javobga ta'sir kuchi.",
    analogy:
      "Tasavvur qiling, siz osh pishiryapsiz. Weight (w) — bu har bir masalliqdan (masalan, guruchdan) necha qoshiq solish kerakligini belgilaydigan koeffitsient. Model o'rgangani sari eng to'g'ri miqdorni topadi!",
    formula: 'ŷ = w · x + b',
  },
  bias: {
    term: 'Bias (b) — Siljish',
    color: 'purple',
    short: "Hech qanday x bo'lmasa ham natijaga qo'shiladigan boshlang'ich qiymat.",
    analogy:
      "Taksiga o'tirganingizda mashina hali 1 metr ham yurmasdan (x = 0) hisoblagichda boshlang'ich summa (masalan, 5000 so'm) turadi. Mana shu boshlang'ich tayanch nuqta — Bias (b)!",
    formula: 'ŷ = w · x + b',
  },
  loss: {
    term: 'Loss — Xatolik',
    color: 'red',
    short: "Modelning bashorati haqiqiy javobdan qanchalik uzoqligi.",
    analogy:
      "Kamondan nishonga o'q uzdingiz: o'q markazdan 3 metr chapga tushdi. Ana shu 3 metr og'ish — Loss. Maqsadimiz bu xatoni 0 ga tushirish!",
    formula: 'Loss = ŷ - y_actual',
  },
  gradient: {
    term: 'Gradient (dw, db) — Aybdorni topish',
    color: 'amber',
    short: "Xatoga w va b qay darajada sababchi ekanini ko'rsatuvchi yo'nalish.",
    analogy:
      "Jamoangiz yutqazdi. Murabbiy 'Kim ko'proq xato qildi va qaysi tomonga tuzatish kerak?' deb tekshiradi. dw — vazn (w) ning aybi, db — siljish (b) ning aybi!",
    formula: 'dw = Loss · x,  db = Loss',
  },
  lr: {
    term: 'Learning Rate (LR) — Qadam kattaligi',
    color: 'blue',
    short: "Model har bir xatodan keyin o'zini qanchalik tez o'zgartirishi.",
    analogy:
      "Ko'zingiz bog'langan holda chuqurga tushyapsiz. Juda kichik qadam tashlasangiz — kechgacha yetolmaysiz. Juda katta sakrasangiz — chuqurning narigi devoriga otilib ketasiz!",
    formula: 'w_yangi = w - LR · dw',
  },
  epoch: {
    term: 'Epoch — 1 to\'liq mashq davri',
    color: 'emerald',
    short: "Modelning bir marta bashorat qilib, xatoni ko'rib, o'zini tuzatish sikli.",
    analogy:
      "Sportchi 1 marta to'p tepadi, xatosini ko'radi va keyingi zarbani to'g'rilaydi. Shu bitta urinish va tuzatish — 1 Epoch deyiladi.",
    formula: 'Bashorat → Xato → Tuzatish',
  },
};

// ============================================================================
// REUSABLE GLOSSARY BADGE COMPONENT ("?" tugmasi)
// ============================================================================
function GlossaryBadge({ id, label, className = '' }) {
  const [open, setOpen] = useState(false);
  const item = GLOSSARY[id];
  if (!item) return null;

  const colorMap = {
    purple: 'bg-violet-50 text-violet-700 border-violet-200 hover:bg-violet-100',
    red: 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100',
    blue: 'bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100',
    amber: 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100',
  };

  return (
    <span className={`relative inline-flex items-center gap-1 ${className}`}>
      {label && <span>{label}</span>}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        title={`${item.term} haqida bilish`}
        className={`inline-flex items-center justify-center w-5 h-5 rounded-full border text-[11px] font-bold transition-all cursor-pointer shadow-xs ${
          colorMap[item.color] || colorMap.purple
        }`}
      >
        ?
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.96 }}
              transition={{ duration: 0.16 }}
              className="fixed inset-x-4 top-24 mx-auto max-w-sm sm:mx-0 sm:max-w-none sm:absolute sm:left-0 sm:top-7 z-50 sm:w-80 p-4 rounded-2xl bg-white border border-slate-200 shadow-xl text-left"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="font-bold text-slate-900 text-sm">{item.term}</h4>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-slate-400 hover:text-slate-600 p-0.5 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs font-medium text-slate-700 mb-2">{item.short}</p>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 leading-relaxed mb-2">
                <span className="font-semibold text-slate-800">Hayotiy misol: </span>
                {item.analogy}
              </div>
              <div className="text-[11px] font-mono bg-slate-900 text-slate-100 px-2.5 py-1.5 rounded-lg">
                {item.formula}
              </div>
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
function AnimatedNum({ value, decimals = 2, className = '' }) {
  const formatted = Number.isFinite(value) ? value.toFixed(decimals) : '0.00';
  return (
    <motion.span
      key={formatted}
      initial={{ opacity: 0.5, y: -3 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`font-mono inline-block ${className}`}
    >
      {formatted}
    </motion.span>
  );
}

// ============================================================================
// LIVE PARABOLIC LOSS CURVE SVG
// ============================================================================
function LossBowlSVG({
  loss,
  isExploding = false,
  trail = [],
  subtitle = "Koptokning vodiy tubiga (Loss = 0) harakati",
}) {
  // Map loss in [-12, 12] to normalized x in [-1, 1]
  const maxRange = 10;
  const clampedNorm = Math.max(-1.18, Math.min(1.18, loss / maxRange));
  const svgW = 420;
  const svgH = 240;
  const cx = svgW / 2;
  const bottomY = 195;
  const heightScale = 140;

  const normToSvg = (norm) => {
    const x = cx + norm * 165;
    const y = bottomY - Math.pow(norm, 2) * heightScale;
    return { x, y };
  };

  // Generate smooth parabola path
  const points = [];
  for (let i = -110; i <= 110; i += 5) {
    const n = i / 100;
    const p = normToSvg(n);
    points.push(`${i === -110 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
  }
  const pathD = points.join(' ');

  const ballPos = normToSvg(clampedNorm);
  const isSuccess = Math.abs(loss) <= 0.15;

  return (
    <div className="relative rounded-2xl bg-slate-50 border border-slate-200 p-4 overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <TrendingDown className="w-4 h-4 text-sky-500" />
          Loss Vodiysi (Parabolic Curve)
        </span>
        <span
          className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
            isSuccess
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : isExploding
              ? 'bg-red-50 text-red-700 border-red-200 animate-pulse'
              : 'bg-white text-slate-700 border-slate-200'
          }`}
        >
          {isSuccess
            ? 'Nishon topildi! (Loss ≈ 0)'
            : isExploding
            ? 'Xavf: Koptok otilib ketdi!'
            : `Loss = ${loss.toFixed(2)}`}
        </span>
      </div>

      <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-52 overflow-visible">
        <defs>
          <radialGradient id="ballGlow" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor={isSuccess ? '#10b981' : isExploding ? '#ef4444' : '#7c3aed'}
              stopOpacity="0.45"
            />
            <stop
              offset="100%"
              stopColor={isSuccess ? '#10b981' : isExploding ? '#ef4444' : '#7c3aed'}
              stopOpacity="0"
            />
          </radialGradient>
          <linearGradient id="curveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        <line
          x1="25"
          y1={bottomY}
          x2={svgW - 25}
          y2={bottomY}
          stroke="#e2e8f0"
          strokeDasharray="4 4"
        />
        <line
          x1={cx}
          y1="20"
          x2={cx}
          y2={bottomY + 12}
          stroke="#10b981"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.6"
        />

        {/* Target marker at bottom */}
        <circle cx={cx} cy={bottomY} r="5" fill="#10b981" opacity="0.3" />
        <text
          x={cx}
          y={bottomY + 24}
          textAnchor="middle"
          className="text-[11px] fill-emerald-600 font-bold"
        >
          Ideal Tubi (Loss = 0)
        </text>
        <text x="38" y="34" className="text-[10px] fill-red-500 font-semibold">
          Manfiy Loss (Kam)
        </text>
        <text
          x={svgW - 38}
          y="34"
          textAnchor="end"
          className="text-[10px] fill-red-500 font-semibold"
        >
          Musbat Loss (Ko'p)
        </text>

        {/* Parabolic Curve */}
        <path
          d={pathD}
          fill="none"
          stroke="url(#curveGrad)"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Previous trail dots */}
        {trail.slice(-6).map((tLoss, idx) => {
          const tn = Math.max(-1.18, Math.min(1.18, tLoss / maxRange));
          const tp = normToSvg(tn);
          return (
            <circle
              key={idx}
              cx={tp.x}
              cy={tp.y}
              r="3.5"
              fill="#94a3b8"
              opacity={0.2 + (idx / 6) * 0.4}
            />
          );
        })}

        {/* Animated Ball + Glow */}
        <motion.g
          animate={{
            x: ballPos.x,
            y: ballPos.y - 10,
          }}
          transition={{
            type: 'spring',
            stiffness: isExploding ? 240 : 170,
            damping: isExploding ? 9 : 16,
          }}
        >
          <circle cx="0" cy="0" r="22" fill="url(#ballGlow)" />
          <circle
            cx="0"
            cy="0"
            r="10"
            fill={isSuccess ? '#10b981' : isExploding ? '#ef4444' : '#7c3aed'}
            stroke="#ffffff"
            strokeWidth="2.5"
          />
        </motion.g>
      </svg>

      <p className="text-xs text-slate-500 text-center mt-1">{subtitle}</p>
    </div>
  );
}

// ============================================================================
// TAB 1: POLNIY TUSHUNTIRISH (NAZARIYA & QISQA YO'LLAR)
// ============================================================================
function TheoryTab({ onGoToCalculator }) {
  const [analogyStep, setAnalogyStep] = useState(0);

  const analogySteps = [
    {
      title: "1. Ko'zi bog'langan koptok (Tasodifiy start)",
      desc: "Model boshida hech narsani bilmaydi. U w = 2.4 va b = 1.7 degan tasodifiy sonlar bilan boshlaydi. Bu — vodiyning tepasida ko'zi bog'langan koptokka o'xshaydi.",
      loss: -3.5,
      badge: 'Boshlang‘ich holat',
    },
    {
      title: '2. Qadamni hisoblash (Gradient)',
      desc: "Model oyoqlari bilan qiyalikni sezadi: 'Qaysi tomonga qancha yurishim kerak?' Mana shu qiyalik — Gradient (dw, db).",
      loss: -1.75,
      badge: 'Yo‘nalish topildi',
    },
    {
      title: '3. Vodiy tubiga yetish (Loss = 0)',
      desc: "Har bir ehtiyotkor qadam (Learning Rate) koptokni chuqur tubiga — xato nolga teng bo'lgan mukammal nuqtaga olib tushadi!",
      loss: 0,
      badge: 'Model o‘rgandi!',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Real-world Analogy Hero Card */}
      <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              Hayotiy Analogiya
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              "Ko'zi bog'langan koptok va Vodiy"
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Sun'iy intellekt (model) xuddi tog' vodiysining tepasida turgan{' '}
              <strong className="text-slate-900">ko'zi bog'langan sayyohga</strong> o'xshaydi.
              Uning maqsadi — eng past nuqtaga (<span className="text-emerald-600 font-semibold">Loss = 0</span>) tushish.
              U ko'ra olmaydi, lekin oyog'i ostidagi qiyalikni (<span className="text-violet-600 font-semibold">Gradient</span>)
              sezib, kichik qadamlar (<span className="text-sky-600 font-semibold">Learning Rate</span>) bilan pastga tushadi.
            </p>

            {/* Interactive 3-stage Analogy Stepper */}
            <div className="space-y-2.5 pt-2">
              {analogySteps.map((st, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAnalogyStep(idx)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    analogyStep === idx
                      ? 'bg-white border-violet-300 shadow-sm ring-2 ring-violet-100'
                      : 'bg-white/60 border-slate-200 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-slate-900">{st.title}</span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        analogyStep === idx
                          ? 'bg-violet-100 text-violet-700'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {st.badge}
                    </span>
                  </div>
                  {analogyStep === idx && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed"
                    >
                      {st.desc}
                    </motion.p>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <LossBowlSVG
              loss={analogySteps[analogyStep].loss}
              subtitle="Yuqoridagi bosqichlarni bosib koptok harakatini ko'ring"
            />
          </div>
        </div>
      </div>

      {/* 3-Step Whiteboard Breakdown */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Doskadagi 3 Qadam (Whiteboard Misol)
            </h3>
            <p className="text-sm text-slate-500">
              Boshlang'ich qiymatlar: <code className="text-slate-800 font-semibold">x = 2</code>,{' '}
              <code className="text-emerald-600 font-semibold">Haqiqiy y = 10</code>,{' '}
              <code className="text-violet-600 font-semibold">w = 2.4</code>,{' '}
              <code className="text-violet-600 font-semibold">b = 1.7</code>,{' '}
              <code className="text-sky-600 font-semibold">LR = 0.1</code>
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToCalculator}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-700 transition-colors cursor-pointer self-start sm:self-auto shadow-sm"
          >
            Kalkulyatorda sinab ko'rish
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Step 1 */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs hover:border-red-200 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <span className="w-8 h-8 rounded-xl bg-red-50 text-red-600 font-extrabold text-sm flex items-center justify-center border border-red-100">
                1
              </span>
              <GlossaryBadge id="loss" />
            </div>
            <h4 className="font-bold text-slate-900 text-base mb-1">
              Bashorat va Xato (Forward & Loss)
            </h4>
            <p className="text-xs text-slate-500 mb-3">
              Model avval taxmin qiladi (ŷ), keyin haqiqiy javobdan qancha adashganini tekshiradi.
            </p>
            <div className="space-y-2 font-mono text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div>
                <span className="text-slate-500">ŷ = w·x + b = </span>
                <span className="text-violet-700 font-bold">2.4·2 + 1.7 = 6.5</span>
              </div>
              <div>
                <span className="text-slate-500">Loss = ŷ - y = </span>
                <span className="text-red-600 font-bold">6.5 - 10 = -3.5</span>
              </div>
            </div>
            <p className="text-[11px] text-red-600 mt-2.5 font-medium">
              Natija: Model 3.5 ga kamroq bashorat qildi!
            </p>
          </div>

          {/* Step 2 */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs hover:border-amber-200 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <span className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 font-extrabold text-sm flex items-center justify-center border border-amber-100">
                2
              </span>
              <GlossaryBadge id="gradient" />
            </div>
            <h4 className="font-bold text-slate-900 text-base mb-1">
              Aybdorni Topish (Gradients)
            </h4>
            <p className="text-xs text-slate-500 mb-3">
              Bu xatoda <strong>w</strong> va <strong>b</strong> ning hissasi (aybi) qanchaligini topamiz.
            </p>
            <div className="space-y-2 font-mono text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div>
                <span className="text-slate-500">dw = Loss · x = </span>
                <span className="text-amber-700 font-bold">-3.5 · 2 = -7</span>
              </div>
              <div>
                <span className="text-slate-500">db = Loss = </span>
                <span className="text-amber-700 font-bold">-3.5</span>
              </div>
            </div>
            <p className="text-[11px] text-amber-700 mt-2.5 font-medium">
              x = 2 bo'lgani uchun w ning aybi 2 barobar katta!
            </p>
          </div>

          {/* Step 3 */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs hover:border-violet-200 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <span className="w-8 h-8 rounded-xl bg-violet-50 text-violet-700 font-extrabold text-sm flex items-center justify-center border border-violet-100">
                3
              </span>
              <GlossaryBadge id="lr" />
            </div>
            <h4 className="font-bold text-slate-900 text-base mb-1">
              Yangilash (Update)
            </h4>
            <p className="text-xs text-slate-500 mb-3">
              Learning Rate (0.1) bilan ehtiyotkor qadam tashlab w va b ni yangilaymiz.
            </p>
            <div className="space-y-2 font-mono text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div>
                <span className="text-slate-500">w = 2.4 - 0.1·(-7) = </span>
                <span className="text-violet-700 font-bold">3.1</span>
              </div>
              <div>
                <span className="text-slate-500">b = 1.7 - 0.1·(-3.5) = </span>
                <span className="text-violet-700 font-bold">2.05</span>
              </div>
            </div>
            <p className="text-[11px] text-emerald-600 mt-2.5 font-medium">
              w va b kattalashdi — keyingi bashorat 10 ga yaqinlashadi!
            </p>
          </div>
        </div>
      </div>

      {/* Shortcuts & Pro Tricks Card */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 p-6 sm:p-8">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="p-2 rounded-xl bg-amber-100 text-amber-700">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Qisqa Yo'llar va Oltin Qoidalar
            </h3>
            <p className="text-xs text-slate-500">
              Gradient Descent ni bir umrga eslab qolish uchun 3 ta oltin sir
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Shortcut 1 */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="text-xs font-bold text-violet-600 uppercase tracking-wider mb-1.5">
              Qoida #1 • Minus qoidasi
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-2">
              Nega formula doim MINUS (−) bilan?
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              Formula doim <code className="text-violet-700 font-bold">w - LR · dw</code> bo'ladi,
              chunki biz <strong>xatoga qarshi tomonga</strong> yurishimiz kerak!
            </p>
            <div className="p-2.5 rounded-xl bg-violet-50 border border-violet-100 text-[11px] text-violet-800 font-medium">
              Agar Loss manfiy bo'lsa (−3.5), minus bilan minus qo'shilib (+) bo'ladi va <strong>w kattalashadi</strong>!
            </div>
          </div>

          {/* Shortcut 2 */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="text-xs font-bold text-sky-600 uppercase tracking-wider mb-1.5">
              Qoida #2 • LR muvozanati
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-2">
              Learning Rate qancha bo'lishi kerak?
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li className="flex items-start gap-1.5">
                <span className="text-amber-500 font-bold">🐢</span>
                <span>
                  <code className="font-semibold">0.0001</code> — Toshbaqa yurishi (juda sekin).
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-red-500 font-bold">💥</span>
                <span>
                  <code className="font-semibold">5.0</code> — Koptok narigi devorga otilib ketadi (portlash).
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-500 font-bold">✨</span>
                <span>
                  <code className="font-semibold text-emerald-700">0.01 – 0.1</code> — Ideal oltin o'rtacha!
                </span>
              </li>
            </ul>
          </div>

          {/* Shortcut 3 */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1.5">
              Qoida #3 • Qachon to'xtaymiz?
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-2">
              Model o'rganishni qachon tugatadi?
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              <code className="text-emerald-700 font-bold">Loss ≈ 0</code> bo'lganda,{' '}
              <code className="font-bold">dw = 0</code> va <code className="font-bold">db = 0</code> bo'ladi.
            </p>
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-[11px] text-emerald-800 font-medium">
              Nolni ko'paytirsak nol chiqadi — demak <strong>w</strong> va <strong>b</strong> boshqa o'zgarmaydi. Model tayyor!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// TAB 2: JONLI GRADIENT DESCENT KALKULYATORI
// ============================================================================
function CalculatorTab() {
  const [xInput, setXInput] = useState(2);
  const [yActual, setYActual] = useState(10);
  const [initW, setInitW] = useState(2.4);
  const [initB, setInitB] = useState(1.7);
  const [lr, setLr] = useState(0.1);

  const [w, setW] = useState(2.4);
  const [b, setB] = useState(1.7);
  const [epoch, setEpoch] = useState(0);
  const [history, setHistory] = useState([]);
  const [activeStep, setActiveStep] = useState(0); // 0 = idle, 1, 2, 3
  const [isAutoTraining, setIsAutoTraining] = useState(false);

  const autoTimerRef = useRef(null);
  const stateRef = useRef({ w, b, epoch, xInput, yActual, lr });
  stateRef.current = { w, b, epoch, xInput, yActual, lr };

  // Derived current values
  const yPred = w * xInput + b;
  const currentLoss = yPred - yActual;
  const currentDw = currentLoss * xInput;
  const currentDb = currentLoss;

  // Stability check: for y_pred = wx + b, effective step multiplier on loss is lr * (x^2 + 1).
  // Divergence occurs when lr * (x^2 + 1) >= 2.
  const stabilityFactor = lr * (xInput * xInput + 1);
  const isDiverging = stabilityFactor >= 1.95 || Math.abs(currentLoss) > 25;

  const performSingleStep = (animateHighlights = true) => {
    const cur = stateRef.current;
    const pred = cur.w * cur.xInput + cur.b;
    const loss = pred - cur.yActual;
    const dw = loss * cur.xInput;
    const db = loss;
    const nextW = cur.w - cur.lr * dw;
    const nextB = cur.b - cur.lr * db;
    const nextEpoch = cur.epoch + 1;

    setHistory((prev) => [
      {
        epoch: nextEpoch,
        w: cur.w,
        b: cur.b,
        yPred: pred,
        loss,
        dw,
        db,
        nextW,
        nextB,
      },
      ...prev,
    ]);

    setW(nextW);
    setB(nextB);
    setEpoch(nextEpoch);

    if (animateHighlights) {
      setActiveStep(1);
      setTimeout(() => setActiveStep(2), 250);
      setTimeout(() => setActiveStep(3), 500);
      setTimeout(() => setActiveStep(0), 1100);
    }
  };

  const handleAutoTrain = () => {
    if (isAutoTraining) return;
    setIsAutoTraining(true);
    let count = 0;

    const tick = () => {
      if (count >= 10) {
        setIsAutoTraining(false);
        setActiveStep(0);
        return;
      }
      performSingleStep(false);
      setActiveStep((count % 3) + 1);
      count += 1;
      autoTimerRef.current = setTimeout(tick, 220);
    };
    tick();
  };

  const handleReset = () => {
    if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    setIsAutoTraining(false);
    setW(initW);
    setB(initB);
    setEpoch(0);
    setHistory([]);
    setActiveStep(0);
  };

  useEffect(() => {
    return () => {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    };
  }, []);

  const lastRow = history[0];
  const lossTrail = history.map((h) => h.loss).reverse();

  return (
    <div className="space-y-6">
      {/* Top Controls & Inputs */}
      <div className="rounded-3xl bg-slate-50 border border-slate-200 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Jonli Gradient Descent Kalkulyatori
            </h2>
            <p className="text-xs text-slate-500">
              Qiymatlarni o'zgartiring va model qanday o'rganishini real vaqtda kuzating
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700">
              Epoch: <span className="text-violet-600 font-mono">{epoch}</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          <div className="bg-white p-3 rounded-2xl border border-slate-200">
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              Kirish (x)
            </label>
            <input
              type="number"
              step="0.5"
              value={xInput}
              onChange={(e) => setXInput(parseFloat(e.target.value) || 0)}
              className="w-full font-mono text-sm font-bold text-slate-900 bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-200 focus:outline-none focus:border-violet-400"
            />
          </div>

          <div className="bg-white p-3 rounded-2xl border border-slate-200">
            <label className="block text-[11px] font-bold text-emerald-600 mb-1">
              Haqiqiy javob (y_actual)
            </label>
            <input
              type="number"
              step="1"
              value={yActual}
              onChange={(e) => setYActual(parseFloat(e.target.value) || 0)}
              className="w-full font-mono text-sm font-bold text-emerald-700 bg-emerald-50/40 rounded-lg px-2.5 py-1.5 border border-emerald-200 focus:outline-none focus:border-emerald-400"
            />
          </div>

          <div className="bg-white p-3 rounded-2xl border border-slate-200">
            <label className="block text-[11px] font-bold text-violet-600 mb-1 flex items-center justify-between">
              <span>Boshlang'ich w</span>
              <GlossaryBadge id="weight" />
            </label>
            <input
              type="number"
              step="0.1"
              value={initW}
              onChange={(e) => {
                const v = parseFloat(e.target.value) || 0;
                setInitW(v);
                if (epoch === 0) setW(v);
              }}
              className="w-full font-mono text-sm font-bold text-violet-700 bg-violet-50/40 rounded-lg px-2.5 py-1.5 border border-violet-200 focus:outline-none focus:border-violet-400"
            />
          </div>

          <div className="bg-white p-3 rounded-2xl border border-slate-200">
            <label className="block text-[11px] font-bold text-violet-600 mb-1 flex items-center justify-between">
              <span>Boshlang'ich b</span>
              <GlossaryBadge id="bias" />
            </label>
            <input
              type="number"
              step="0.1"
              value={initB}
              onChange={(e) => {
                const v = parseFloat(e.target.value) || 0;
                setInitB(v);
                if (epoch === 0) setB(v);
              }}
              className="w-full font-mono text-sm font-bold text-violet-700 bg-violet-50/40 rounded-lg px-2.5 py-1.5 border border-violet-200 focus:outline-none focus:border-violet-400"
            />
          </div>
        </div>

        {/* LR Slider */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 mb-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-sky-600">
                Learning Rate (LR) — Qadam kattaligi:
              </span>
              <GlossaryBadge id="lr" />
            </div>
            <span
              className={`font-mono text-sm font-extrabold px-2.5 py-0.5 rounded-lg ${
                isDiverging
                  ? 'bg-red-100 text-red-700'
                  : 'bg-sky-100 text-sky-700'
              }`}
            >
              {lr.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min="0.01"
            max="1.0"
            step="0.01"
            value={lr}
            onChange={(e) => setLr(parseFloat(e.target.value))}
            className="w-full accent-sky-500 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1">
            <span>0.01 (Sekin)</span>
            <span className="text-emerald-600 font-semibold">0.10 (Ideal)</span>
            <span className="text-red-500 font-semibold">0.80 - 1.00 (Xavfli!)</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={isAutoTraining}
            onClick={() => performSingleStep(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-bold hover:bg-violet-700 disabled:opacity-50 transition-all shadow-sm cursor-pointer"
          >
            <Play className="w-4 h-4" />
            1 Qadam Tashlash (1 Epoch)
          </button>

          <button
            type="button"
            disabled={isAutoTraining}
            onClick={handleAutoTrain}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 text-white text-sm font-bold hover:bg-sky-600 disabled:opacity-50 transition-all shadow-sm cursor-pointer"
          >
            <FastForward className="w-4 h-4" />
            {isAutoTraining ? 'O‘rganmoqda...' : '10 Qadam Tezlatish (Auto-Train)'}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-bold hover:bg-slate-100 transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Qayta Boshlash (Reset)
          </button>
        </div>
      </div>

      {/* Warning if LR too high */}
      <AnimatePresence>
        {isDiverging && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-3 text-red-800"
          >
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <strong className="font-bold">Diqqat! Learning Rate juda katta!</strong> Koptok
              vodiy tubida to'xtash o'rniga narigi devorga urilib otilib ketmoqda (Divergence).
              LR ni <code>0.10</code> atrofiga tushirib ko'ring!
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Split: Live Step-by-Step Math + Live SVG Loss Curve */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Live 3-Step Math */}
        <div className="lg:col-span-7 space-y-3">
          {/* Live Metrics Banner */}
          <div className="grid grid-cols-4 gap-2.5">
            <div className="p-3 rounded-2xl bg-violet-50 border border-violet-200 text-center">
              <div className="text-[11px] font-bold text-violet-600">Hozirgi w</div>
              <AnimatedNum value={w} className="text-lg font-extrabold text-violet-800" />
            </div>
            <div className="p-3 rounded-2xl bg-violet-50 border border-violet-200 text-center">
              <div className="text-[11px] font-bold text-violet-600">Hozirgi b</div>
              <AnimatedNum value={b} className="text-lg font-extrabold text-violet-800" />
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[11px] font-bold text-slate-500">Bashorat (ŷ)</div>
              <AnimatedNum value={yPred} className="text-lg font-extrabold text-slate-900" />
            </div>
            <div
              className={`p-3 rounded-2xl border text-center ${
                Math.abs(currentLoss) < 0.05
                  ? 'bg-emerald-50 border-emerald-200'
                  : 'bg-red-50 border-red-200'
              }`}
            >
              <div
                className={`text-[11px] font-bold ${
                  Math.abs(currentLoss) < 0.05 ? 'text-emerald-600' : 'text-red-600'
                }`}
              >
                Loss (Xato)
              </div>
              <AnimatedNum
                value={currentLoss}
                className={`text-lg font-extrabold ${
                  Math.abs(currentLoss) < 0.05 ? 'text-emerald-700' : 'text-red-700'
                }`}
              />
            </div>
          </div>

          {/* Step 1 Card */}
          <motion.div
            animate={{
              borderColor: activeStep === 1 ? '#ef4444' : '#e2e8f0',
              boxShadow: activeStep === 1 ? '0 0 0 3px rgba(239, 68, 68, 0.12)' : 'none',
            }}
            className="p-4 rounded-2xl bg-white border transition-colors"
          >
            <div className="text-xs font-bold text-red-600 mb-1.5">
              1-Qadam: Bashorat va Xato (Forward & Loss)
            </div>
            <div className="font-mono text-xs sm:text-sm space-y-1 text-slate-700">
              <div>
                ŷ = <span className="text-violet-700 font-bold">{w.toFixed(2)}</span> · {xInput} +{' '}
                <span className="text-violet-700 font-bold">{b.toFixed(2)}</span> ={' '}
                <span className="font-bold text-slate-900">{yPred.toFixed(2)}</span>
              </div>
              <div>
                Loss = {yPred.toFixed(2)} − {yActual} ={' '}
                <span className="text-red-600 font-bold">{currentLoss.toFixed(2)}</span>
              </div>
            </div>
          </motion.div>

          {/* Step 2 Card */}
          <motion.div
            animate={{
              borderColor: activeStep === 2 ? '#f59e0b' : '#e2e8f0',
              boxShadow: activeStep === 2 ? '0 0 0 3px rgba(245, 158, 11, 0.14)' : 'none',
            }}
            className="p-4 rounded-2xl bg-white border transition-colors"
          >
            <div className="text-xs font-bold text-amber-600 mb-1.5">
              2-Qadam: Aybdorni Topish (Gradients)
            </div>
            <div className="font-mono text-xs sm:text-sm space-y-1 text-slate-700">
              <div>
                dw = <span className="text-red-600">{currentLoss.toFixed(2)}</span> · {xInput} ={' '}
                <span className="text-amber-700 font-bold">{currentDw.toFixed(2)}</span>
              </div>
              <div>
                db = <span className="text-amber-700 font-bold">{currentDb.toFixed(2)}</span>
              </div>
            </div>
          </motion.div>

          {/* Step 3 Card */}
          <motion.div
            animate={{
              borderColor: activeStep === 3 ? '#7c3aed' : '#e2e8f0',
              boxShadow: activeStep === 3 ? '0 0 0 3px rgba(124, 58, 237, 0.14)' : 'none',
            }}
            className="p-4 rounded-2xl bg-white border transition-colors"
          >
            <div className="text-xs font-bold text-violet-700 mb-1.5">
              3-Qadam: Keyingi Yangilash (Update formulasi)
            </div>
            <div className="font-mono text-xs sm:text-sm space-y-1 text-slate-700">
              <div>
                w_yangi = {w.toFixed(2)} − <span className="text-sky-600">{lr.toFixed(2)}</span> · (
                {currentDw.toFixed(2)}) ={' '}
                <span className="text-violet-700 font-bold">
                  {(w - lr * currentDw).toFixed(2)}
                </span>
              </div>
              <div>
                b_yangi = {b.toFixed(2)} − <span className="text-sky-600">{lr.toFixed(2)}</span> · (
                {currentDb.toFixed(2)}) ={' '}
                <span className="text-violet-700 font-bold">
                  {(b - lr * currentDb).toFixed(2)}
                </span>
              </div>
            </div>
            {lastRow && (
              <div className="mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-500 font-mono">
                Oxirgi qadam (Epoch {lastRow.epoch}): {lastRow.w.toFixed(2)} − {lr.toFixed(2)}·(
                {lastRow.dw.toFixed(2)}) = <strong>{lastRow.nextW.toFixed(2)}</strong>
              </div>
            )}
          </motion.div>
        </div>

        {/* Right: Live SVG Curve */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <LossBowlSVG
            loss={currentLoss}
            isExploding={isDiverging}
            trail={lossTrail}
            subtitle="Har bir Epoch da koptok pastga qarab sakraydi"
          />

          {Math.abs(currentLoss) < 0.05 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3"
            >
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <div className="text-xs sm:text-sm text-emerald-900">
                <strong className="font-bold">Ajoyib! Model to'liq o'rgandi!</strong>{' '}
                Bashorat <code>{yPred.toFixed(2)}</code> ga yetdi va xato deyarli nolga teng.
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* History Table */}
      <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800">
            O'rganish Tarixi (Epoch History)
          </h3>
          <span className="text-xs text-slate-500">{history.length} ta qadam</span>
        </div>
        {history.length === 0 ? (
          <div className="p-8 text-center text-xs sm:text-sm text-slate-400">
            Hali qadam tashlanmadi. Boshlash uchun <strong>"1 Qadam Tashlash"</strong> tugmasini bosing.
          </div>
        ) : (
          <div className="overflow-x-auto max-h-64">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 sticky top-0">
                <tr>
                  <th className="px-4 py-2.5">Epoch</th>
                  <th className="px-4 py-2.5 text-violet-700">w</th>
                  <th className="px-4 py-2.5 text-violet-700">b</th>
                  <th className="px-4 py-2.5">Bashorat (ŷ)</th>
                  <th className="px-4 py-2.5 text-red-600">Loss</th>
                  <th className="px-4 py-2.5 text-amber-700">dw</th>
                  <th className="px-4 py-2.5 text-emerald-700">Yangi w</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {history.map((row) => (
                  <tr key={row.epoch} className="hover:bg-slate-50/70">
                    <td className="px-4 py-2 font-bold text-slate-700">#{row.epoch}</td>
                    <td className="px-4 py-2">{row.w.toFixed(2)}</td>
                    <td className="px-4 py-2">{row.b.toFixed(2)}</td>
                    <td className="px-4 py-2 font-semibold">{row.yPred.toFixed(2)}</td>
                    <td
                      className={`px-4 py-2 font-bold ${
                        Math.abs(row.loss) < 0.1 ? 'text-emerald-600' : 'text-red-600'
                      }`}
                    >
                      {row.loss.toFixed(2)}
                    </td>
                    <td className="px-4 py-2 text-amber-700">{row.dw.toFixed(2)}</td>
                    <td className="px-4 py-2 text-violet-700 font-bold">{row.nextW.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// TAB 3: O'YIN: KOPTOKNI TUBIGA TUSHIR! (GRADIENT DESCENT GAME)
// ============================================================================
const GAME_LEVELS = [
  {
    id: 1,
    name: '1-Bosqich: Oson Vodiy',
    desc: "x = 2, Nishon y = 10. Koptokni 5 ta sakrashda tubiga tushiring!",
    x: 2,
    target: 10,
    initW: 1.5,
    initB: 1.0,
    lrOptions: [0.05, 0.1, 0.25, 0.6],
    tolerance: 0.1,
    noisy: false,
    tip: "x = 2 bo'lganda, 0.1 yoki 0.25 qadamlari juda yaxshi ishlaydi. 0.6 esa koptokni oshirib yuboradi!",
  },
  {
    id: 2,
    name: "2-Bosqich: Katta x (O'rta)",
    desc: "x = 5, Nishon y = 25! Ehtiyot bo'ling: x katta bo'lsa, dw ham katta bo'ladi!",
    x: 5,
    target: 25,
    initW: 1.5,
    initB: 1.0,
    lrOptions: [0.02, 0.04, 0.1, 0.25],
    tolerance: 0.1,
    noisy: false,
    tip: "x = 5 bo'lganda 0.1 ham juda katta! Chunki gradient 5 barobar kuchayadi — kichikroq LR (0.04) tanlang!",
  },
  {
    id: 3,
    name: '3-Bosqich: Shovqinli Nishon (Boss)',
    desc: "x = 3, Nishon y ≈ 15 (har qadamda ozgina shamol/shovqin bor). 5 qadamda markazga kiring!",
    x: 3,
    target: 15,
    initW: 2.0,
    initB: 1.0,
    lrOptions: [0.03, 0.08, 0.15, 0.35],
    tolerance: 0.2,
    noisy: true,
    tip: "Real dunyoda ma'lumotlarda shovqin bo'ladi. O'rtacha LR (0.08) tanlab, barqaror yaqinlashing!",
  },
];

function GameTab() {
  const [levelIdx, setLevelIdx] = useState(0);
  const level = GAME_LEVELS[levelIdx];

  const [w, setW] = useState(level.initW);
  const [b, setB] = useState(level.initB);
  const [selectedLr, setSelectedLr] = useState(level.lrOptions[1]);
  const [stepsLeft, setStepsLeft] = useState(5);
  const [status, setStatus] = useState('playing'); // 'playing' | 'won' | 'lost'
  const [feedback, setFeedback] = useState(
    "Learning Rate tanlang va 'Sakrash' tugmasini bosing!"
  );
  const [shake, setShake] = useState(false);
  const [overshot, setOvershot] = useState(false);
  const [trail, setTrail] = useState([]);

  const yPred = w * level.x + b;
  const currentLoss = yPred - level.target;

  const resetLevel = (idx = levelIdx) => {
    const lvl = GAME_LEVELS[idx];
    setLevelIdx(idx);
    setW(lvl.initW);
    setB(lvl.initB);
    setSelectedLr(lvl.lrOptions[1]);
    setStepsLeft(5);
    setStatus('playing');
    setFeedback("Learning Rate tanlang va 'Sakrash' tugmasini bosing!");
    setShake(false);
    setOvershot(false);
    setTrail([]);
  };

  const handleJump = () => {
    if (status !== 'playing' || stepsLeft <= 0) return;

    const noise = level.noisy ? (Math.random() - 0.5) * 0.25 : 0;
    const effectiveTarget = level.target + noise;
    const pred = w * level.x + b;
    const loss = pred - effectiveTarget;

    const dw = loss * level.x;
    const db = loss;
    const nextW = w - selectedLr * dw;
    const nextB = b - selectedLr * db;
    const nextPred = nextW * level.x + nextB;
    const nextLoss = nextPred - level.target;

    const didOvershoot =
      Math.sign(loss) !== Math.sign(nextLoss) && Math.abs(nextLoss) > Math.abs(loss) * 0.6;

    setTrail((prev) => [...prev, loss]);
    setW(nextW);
    setB(nextB);

    const newStepsLeft = stepsLeft - 1;
    setStepsLeft(newStepsLeft);

    if (Math.abs(nextLoss) <= level.tolerance) {
      setStatus('won');
      setOvershot(false);
      setFeedback(
        `Tabriklaymiz! Siz ${5 - newStepsLeft} ta qadamda koptokni vodiy tubiga tushirdingiz!`
      );
      return;
    }

    if (didOvershoot || Math.abs(nextLoss) > Math.abs(loss) + 1) {
      setOvershot(true);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setFeedback(
        "Juda katta qadam! Koptok tubidan o'tib narigi devorga urildi! Kichikroq LR tanlang."
      );
    } else {
      setOvershot(false);
      setFeedback(
        `Yaxshi qadam! Hozirgi bashorat: ${nextPred.toFixed(2)} (Nishon: ${level.target}).`
      );
    }

    if (newStepsLeft === 0) {
      setStatus('lost');
      setFeedback(
        `Qadamlar tugadi! Yakuniy bashorat ${nextPred.toFixed(2)} bo'ldi. Qayta urinib ko'ring!`
      );
    }
  };

  const score = status === 'won' ? 50 + stepsLeft * 25 : 0;

  return (
    <div className={`space-y-6 ${shake ? 'animate-shake' : ''}`}>
      {/* Level Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {GAME_LEVELS.map((lvl, idx) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => resetLevel(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                levelIdx === idx
                  ? 'bg-violet-600 text-white border-violet-600 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {lvl.name}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => resetLevel(levelIdx)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Qayta boshlash
        </button>
      </div>

      {/* Main Game Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 bg-violet-100 px-3 py-1 rounded-full">
                <Target className="w-3.5 h-3.5" />
                Nishon: y = {level.target}
              </span>
              <span
                className={`text-xs font-extrabold px-3 py-1 rounded-full ${
                  stepsLeft <= 1
                    ? 'bg-red-100 text-red-700'
                    : 'bg-sky-100 text-sky-700'
                }`}
              >
                Qolgan qadam: {stepsLeft} / 5
              </span>
            </div>

            <div>
              <h3 className="text-lg font-extrabold text-slate-900">{level.name}</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{level.desc}</p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                <div className="text-[10px] text-slate-500 font-bold">w / b</div>
                <div className="font-mono text-xs font-bold text-violet-700">
                  {w.toFixed(2)} / {b.toFixed(2)}
                </div>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                <div className="text-[10px] text-slate-500 font-bold">Bashorat (ŷ)</div>
                <div className="font-mono text-xs font-bold text-slate-900">
                  {yPred.toFixed(2)}
                </div>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                <div className="text-[10px] text-slate-500 font-bold">Xato (Loss)</div>
                <div
                  className={`font-mono text-xs font-bold ${
                    Math.abs(currentLoss) <= level.tolerance
                      ? 'text-emerald-600'
                      : 'text-red-600'
                  }`}
                >
                  {currentLoss.toFixed(2)}
                </div>
              </div>
            </div>

            {/* LR Choice Buttons */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Qadam kattaligini (LR) tanlang:
              </label>
              <div className="grid grid-cols-4 gap-2">
                {level.lrOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={status !== 'playing'}
                    onClick={() => setSelectedLr(opt)}
                    className={`py-2 rounded-xl font-mono text-xs font-bold border transition-all cursor-pointer ${
                      selectedLr === opt
                        ? 'bg-sky-500 text-white border-sky-500 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              disabled={status !== 'playing'}
              onClick={handleJump}
              className="w-full py-3 rounded-2xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white font-extrabold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Flame className="w-4 h-4" />
              Sakrash (Step)
            </button>

            <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-[11px] text-amber-900">
              <strong>Maslahat:</strong> {level.tip}
            </div>
          </div>
        </div>

        {/* Right: Visual Bowl & Game Result */}
        <div className="lg:col-span-7 space-y-4">
          <LossBowlSVG
            loss={currentLoss}
            isExploding={overshot}
            trail={trail}
            subtitle={`Nishon: ±${level.tolerance} oralig'iga tushish`}
          />

          {/* Feedback Banner */}
          <AnimatePresence mode="wait">
            {status === 'won' ? (
              <motion.div
                key="won"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-3xl bg-emerald-50 border-2 border-emerald-300 text-center space-y-3"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500 text-white shadow-md">
                  <Trophy className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-extrabold text-emerald-900">
                  AI Chempioni! Oltin Medal! 🏅
                </h4>
                <p className="text-sm text-emerald-800">{feedback}</p>
                <div className="inline-flex items-center gap-4 px-4 py-2 rounded-xl bg-white border border-emerald-200 text-xs font-bold text-emerald-700">
                  <span>Ball: {score} pts</span>
                  <span>•</span>
                  <span>Sarflangan qadam: {5 - stepsLeft}</span>
                </div>
                {levelIdx < GAME_LEVELS.length - 1 && (
                  <div>
                    <button
                      type="button"
                      onClick={() => resetLevel(levelIdx + 1)}
                      className="mt-2 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
                    >
                      Keyingi bosqichga o'tish
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key={feedback}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-2xl border text-sm font-medium flex items-center gap-3 ${
                  status === 'lost' || overshot
                    ? 'bg-red-50 border-red-200 text-red-800'
                    : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                <Info className="w-5 h-5 shrink-0" />
                <span>{feedback}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// TAB 4: TEZKOR SINOV & ATAMALAR LUG'ATI (GLOSSARY)
// ============================================================================
const QUIZZES = [
  {
    id: 1,
    question:
      'Agar w = 3.1, b = 2.05, x = 2 va haqiqiy javob y = 10 bo‘lsa, keyingi dw nechaga teng bo‘ladi?',
    options: ['-1.75', '-3.50', '+3.50', '-7.00'],
    correct: '-3.50',
    explanation:
      '1) Bashorat: ŷ = 3.1 · 2 + 2.05 = 8.25.  2) Loss = 8.25 - 10 = -1.75.  3) dw = Loss · x = -1.75 · 2 = -3.50!',
  },
  {
    id: 2,
    question:
      'Agar Loss = -4 bo‘lsa va yangilash formulasi w = w - LR · dw bo‘lsa, w qanday o‘zgaradi (x > 0)?',
    options: [
      'w kichrayadi',
      'w kattalashadi (minus bilan minus qo‘shiladi)',
      'w o‘zgarmaydi',
      'Model darhol to‘xtaydi',
    ],
    correct: 'w kattalashadi (minus bilan minus qo‘shiladi)',
    explanation:
      'Loss manfiy (-4) bo‘lgani uchun dw ham manfiy bo‘ladi. Formula w - LR · (-dw) da ikkita minus qo‘shilib (+) bo‘ladi va w kattalashadi!',
  },
  {
    id: 3,
    question:
      'Qaysi holatda koptok vodiy tubida to‘xtab qolmay, narigi devorga otilib ketadi (Divergence)?',
    options: [
      'Learning Rate juda kichik (0.0001) bo‘lganda',
      'Learning Rate juda katta (masalan, 1.0 yoki 5.0) bo‘lganda',
      'Loss = 0 bo‘lganda',
      'Bias (b) nolga teng bo‘lganda',
    ],
    correct: 'Learning Rate juda katta (masalan, 1.0 yoki 5.0) bo‘lganda',
    explanation:
      'Learning Rate juda katta bo‘lsa, model haddan tashqari katta sakraydi va har safar nishondan uzoqlashib ketadi!',
  },
];

function QuizAndGlossaryTab() {
  const [answers, setAnswers] = useState({});

  const selectAnswer = (qId, opt) => {
    setAnswers((prev) => ({ ...prev, [qId]: opt }));
  };

  const correctCount = QUIZZES.filter((q) => answers[q.id] === q.correct).length;

  return (
    <div className="space-y-8">
      {/* 3 Interactive Whiteboard Puzzles */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Tezkor Sinov (3 ta Doska Topishmog'i)
            </h2>
            <p className="text-xs text-slate-500">
              Bilimingizni tekshiring — har bir javob uchun o'zbekcha tushuntirish chiqadi
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
            To'g'ri javoblar: {correctCount} / {QUIZZES.length}
          </span>
        </div>

        <div className="space-y-4">
          {QUIZZES.map((q, idx) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.correct;

            return (
              <div
                key={q.id}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3"
              >
                <div className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-violet-100 text-violet-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                    {q.question}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-8">
                  {q.options.map((opt) => {
                    const isThisPicked = picked === opt;
                    const showCorrect = picked && opt === q.correct;
                    const showWrong = isThisPicked && !isCorrect;

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => selectAnswer(q.id, opt)}
                        className={`text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                          showCorrect
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold'
                            : showWrong
                            ? 'bg-red-50 border-red-400 text-red-900'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {picked && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`ml-8 p-3.5 rounded-xl text-xs leading-relaxed border ${
                      isCorrect
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50/70 border-amber-200 text-amber-900'
                    }`}
                  >
                    <strong className="font-bold">
                      {isCorrect ? '✅ To‘g‘ri! ' : '💡 Yechim: '}
                    </strong>
                    {q.explanation}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Glossary Cards Grid */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 mb-1">
          Atamalar Lug'ati (Glossary)
        </h2>
        <p className="text-xs text-slate-500 mb-4">
          Har bir atamaning yonidagi <span className="font-bold text-violet-600">?</span> belgisini
          istalgan joyda bosib eslab olishingiz mumkin
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(GLOSSARY).map(([key, item]) => (
            <div
              key={key}
              className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="font-bold text-slate-900 text-sm">{item.term}</h4>
                  <GlossaryBadge id={key} />
                </div>
                <p className="text-xs font-medium text-slate-700 mb-2">{item.short}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{item.analogy}</p>
              </div>
              <div className="font-mono text-[11px] bg-white border border-slate-200 text-slate-800 px-3 py-1.5 rounded-lg">
                {item.formula}
              </div>
            </div>
          ))}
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
    id: 'theory',
    label: "1. Polniy Tushuntirish",
    sub: "Nazariya & Qisqa Yo'llar",
    icon: BookOpen,
  },
  {
    id: 'calc',
    label: '2. Jonli Kalkulyator',
    sub: 'Interactive Step Calculator',
    icon: Calculator,
  },
  {
    id: 'game',
    label: "3. O'yin: Koptokni Tushir",
    sub: 'Gradient Descent Game',
    icon: Gamepad2,
  },
  {
    id: 'quiz',
    label: "4. Sinov & Lug'at",
    sub: 'Puzzles & Glossary',
    icon: HelpCircle,
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('theory');

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Clean Header */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-violet-600 text-white flex items-center justify-center shadow-sm">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900">
                  Gradient Descent: Model Qanday O'rganadi?
                </h1>
                <p className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                  <span>
                    <code className="text-violet-700 font-semibold">y = wx + b</code>
                  </span>
                  <span>•</span>
                  <span className="text-red-600 font-medium">Loss</span>
                  <span>•</span>
                  <span className="text-amber-600 font-medium">Gradients (dw, db)</span>
                  <span>•</span>
                  <span className="text-sky-600 font-medium">Learning Rate</span>
                </p>
              </div>
            </div>

            {/* Quick Glossary Pill Bar */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-400 font-medium hidden md:inline">Tez yordam:</span>
              <GlossaryBadge id="weight" label="w" className="text-violet-700 font-bold" />
              <GlossaryBadge id="bias" label="b" className="text-violet-700 font-bold" />
              <GlossaryBadge id="loss" label="Loss" className="text-red-600 font-bold" />
              <GlossaryBadge id="lr" label="LR" className="text-sky-600 font-bold" />
              <GlossaryBadge id="epoch" label="Epoch" className="text-emerald-600 font-bold" />
            </div>
          </div>

          {/* 4 Clean Navigation Tabs */}
          <nav className="grid grid-cols-2 lg:grid-cols-4 gap-2 mt-4">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-violet-600 text-white border-violet-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-white' : 'text-violet-600'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold truncate">{tab.label}</div>
                    <div
                      className={`text-[10px] truncate ${
                        isActive ? 'text-violet-100' : 'text-slate-400'
                      }`}
                    >
                      {tab.sub}
                    </div>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {activeTab === 'theory' && (
              <TheoryTab onGoToCalculator={() => setActiveTab('calc')} />
            )}
            {activeTab === 'calc' && <CalculatorTab />}
            {activeTab === 'game' && <GameTab />}
            {activeTab === 'quiz' && <QuizAndGlossaryTab />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
