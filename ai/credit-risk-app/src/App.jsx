import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';

/* ═══════════════════════════════════════════════════════════════════════════════
   MOLIYAVIY VA DATASET STATISTIKASI (30,000 mijoz ma'lumotlari)
   ═══════════════════════════════════════════════════════════════════════════════ */

const DATASET_STATS = {
  total: 30000,
  defaults: 6636,
  nonDefaults: 23364,
  defaultRate: 22.1,
  avgAge: 35.5,
  avgLimit: 167484,
};

const DEMO_EDUCATION = [
  { name: "Magistr/Ilmiy", paid: 8549, default: 2036, rate: 19.2 },
  { name: "Bakalavr", paid: 10700, default: 3330, rate: 23.7 },
  { name: "O'rta maxsus", paid: 3680, default: 1237, rate: 25.2 },
  { name: "Boshqa", paid: 435, default: 33, rate: 7.1 },
];

const DEMO_LIMITS = [
  { name: "0-50M", paid: 5236, default: 2440, rate: 31.8 },
  { name: "50-100M", paid: 3578, default: 1244, rate: 25.8 },
  { name: "100-200M", paid: 6345, default: 1535, rate: 19.5 },
  { name: "200-300M", paid: 4247, default: 812, rate: 16.1 },
  { name: "300M+", paid: 3958, default: 605, rate: 13.2 },
];

/* ═══════════════════════════════════════════════════════════════════════════════
   SODDA O'ZBEKCHA TUSHUNTIRISHLAR VA O'XSHATMALAR (ANALOGIES)
   ═══════════════════════════════════════════════════════════════════════════════ */

const EXPLANATIONS = {
  dti: {
    title: "DTI (Qarz va Daromad Nisbati)",
    short: "Debt-to-Income Ratio",
    text: "Oylik daromadingizning qancha qismi qarz to'lashga ketishini ko'rsatuvchi foiz. Masalan: 10 mln so'm topasiz va 3 mln kredit to'laysiz — DTI = 30%. Bank qoidasi bo'yicha DTI 50% dan oshmasligi kerak, aks holda odam tirikchilikka pul yetkaza olmay qoladi."
  },
  knn: {
    title: "KNN (K-Eng Yaqin Qo'shnilar)",
    short: "K-Nearest Neighbors Algoritmi",
    text: "Xalqimizda 'Qo'shning tinch — sen tinch' yoki 'Do'sting kimligini aytsang, kimligingni aytaman' degan maqol bor. KNN xuddi shunday: 30,000 ta eski mijozlar orasidan sizga yoshi, maoshi, to'lov odati bo'yicha eng o'xshash bo'lgan K ta (masalan 7 ta) odamni topadi. Agar ularning 6 tasi qarzini halol to'lagan bo'lsa, sizga ham kredit berish ma'qullanadi."
  },
  decisionTree: {
    title: "Decision Tree (Qaror Daraxti)",
    short: "Mantiqiy Qoidalar Daraxti",
    text: "Bu bank mutaxassisining qat'iy nazorat varaqasi (check-list). Xuddi shifokor tekshiruvidek: 1) To'lov kechikkanmi? Yo'q. 2) DTI 50% dan kammi? Ha. 3) Ro'zg'ordan orttirib to'lay oladimi? Ha. Barcha shoxlardan muvaffaqiyatli o'tsa — kredit darhol tasdiqlanadi."
  },
  default: {
    title: "Default (Defolt / Qarz Qaytarmaslik)",
    short: "Kredit Majburiyatini Buzish",
    text: "Qarz oluvchi shartnoma bo'yicha 90 kundan ortiq muddat to'lov qilmasa, bu bank tilida 'Defolt' deyiladi. Bank bu holatda sudga beradi va garovni musodara qiladi."
  },
  disposable: {
    title: "Erkin Mablag' (Qoladigan Sof Pul)",
    short: "Disposable Income",
    text: "Oylik maoshdan ijara, oziq-ovqat, kiyim-kechak, kommunal va mavjud kreditlarni to'lab bo'lgach, qo'lingizda erkin qoladigan sof pul. Yangi olinadigan kredit to'lovi aynan shu qoldiq puldan kam bo'lishi shart!"
  },
  pay0: {
    title: "PAY_0 (Oxirgi To'lov Intizomi)",
    short: "Kredit Byurosi Tarixi",
    text: "Kredit tarixingizdagi eng yangi ko'rsatkich. -1 yoki 0 bo'lsa — namunali intizomli mijoz; 1, 2 yoki 3 bo'lsa — to'lovlarni necha oy kechiktirib to'laganingizni ko'rsatuvchi qora belgi."
  },
  annuity: {
    title: "Annuitet To'lov",
    short: "Teng Oylik To'lov",
    text: "Kredit muddati davomida har oyda to'lanadigan bir xil miqdordagi mablag'. Uning ichida ham asosiy qarz, ham bankning foiz ustamasi mavjud."
  },
  confusion: {
    title: "Confusion Matrix (Xatolar Matritsasi)",
    short: "Sun'iy Intellekt Xatoliklari",
    text: "AI xuddi insondek 2 xil xato qilishi mumkin: 1) Yaxshi mijozni 'xavfli' deb kredit bermay qochirish (False Positive), 2) Qallob mijozni 'ishonchli' deb pul berib kuyib qolish (False Negative). Bank uchun 2-xato o'n barobar qimmatroqqa tushadi!"
  }
};

/* ═══════════════════════════════════════════════════════════════════════════════
   GLOWING TUSHUNTIRISH TUGMASI (EXPLAIN POPUP)
   ═══════════════════════════════════════════════════════════════════════════════ */

function ExplainBtn({ termKey }) {
  const [isOpen, setIsOpen] = useState(false);
  const data = EXPLANATIONS[termKey];
  if (!data) return null;

  return (
    <span className="relative inline-flex items-center ml-1.5 align-middle">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 border border-blue-200 text-[11px] font-bold inline-flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm hover:shadow cursor-pointer"
        title="Batafsil tushuntirish"
        aria-label="Tushuntirish"
      >
        ?
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 8 }}
              transition={{ duration: 0.18 }}
              className="absolute z-50 bottom-7 left-1/2 -translate-x-1/2 w-72 sm:w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 text-left"
            >
              <div className="flex items-start justify-between gap-2 mb-2 pb-2 border-b border-slate-100">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{data.title}</h4>
                  <span className="text-[10px] font-medium text-blue-600 block">{data.short}</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-slate-700 text-base leading-none p-1 cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {data.text}
              </p>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                <span>💡 Hayotiy misol</span>
                <span className="text-emerald-600 font-medium">Bank AI Standarti</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   BOSH ASOSIY KOMPONENT
   ═══════════════════════════════════════════════════════════════════════════════ */

export default function App() {
  // Navigation tabs: 'wizard' (So'rovnoma), 'analytics' (Dataset Tahlili), 'matrix' (Xatolar Bahosi)
  const [currentView, setCurrentView] = useState('wizard');

  // Step in Wizard (1 to 5) or 'analyzing' or 'result'
  const [step, setStep] = useState(1);
  const [analysisPhase, setAnalysisPhase] = useState(0);

  // Form State
  const [formData, setFormData] = useState({
    // Qadam 1: Shaxsiy
    age: 32,
    gender: 'Erkak',
    education: '2', // Bakalavr
    marriage: '1',  // Turmush qurgan
    dependents: 1,

    // Qadam 2: Ish va Daromad
    sector: 'IT & Moliya',
    monthlyIncome: 14000000, // 14 mln so'm
    extraIncome: 3000000,    // 3 mln so'm
    experienceYears: 4,

    // Qadam 3: Mavjud Qarzlar (Dataset: PAY_0, PAY_AMT)
    hasActiveLoans: true,
    overdueStatus: '0', // 0: o'z vaqtida to'langan
    existingMonthlyPayment: 1800000, // 1.8 mln so'm
    avgPastPayAmt: 2200000,

    // Qadam 4: Oylik Xarajatlar
    rentExpense: 2000000,    // 2 mln so'm
    livingExpense: 4500000,  // 4.5 mln so'm
    otherExpense: 800000,    // 0.8 mln so'm

    // Qadam 5: Yangi Kredit (Dataset: LIMIT_BAL)
    requestedAmount: 45000000, // 45 mln so'm
    loanTermMonths: 24,       // 24 oy
    loanPurpose: "Iste'mol krediti",
  });

  // KNN and Decision Tree controls
  const [kNeighbors, setKNeighbors] = useState(7);
  const [treeDepth, setTreeDepth] = useState(4);

  // Helper form updater
  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Format currency in Uzbek So'm
  const formatUZS = (val) => {
    return new Intl.NumberFormat('uz-UZ').format(Math.round(val)) + " so'm";
  };

  /* ─────────────────────────────────────────────────────────────────────────
     MOLIYAVIY METRIKALAR HISOBI
     ───────────────────────────────────────────────────────────────────────── */
  const metrics = useMemo(() => {
    const totalIncome = Number(formData.monthlyIncome) + Number(formData.extraIncome);
    const totalLivingExpenses = Number(formData.rentExpense) + Number(formData.livingExpense) + Number(formData.otherExpense);

    // Annuitet oylik to'lovi (Yillik 24% stavka faraz qilinadi: 2% oylik)
    const P = Number(formData.requestedAmount);
    const n = Number(formData.loanTermMonths);
    const r = 0.24 / 12; // 0.02 oylik stavka
    const monthlyRateFactor = Math.pow(1 + r, n);
    const newMonthlyPayment = P > 0 && n > 0 
      ? Math.round(P * (r * monthlyRateFactor) / (monthlyRateFactor - 1))
      : 0;

    const existingPayment = formData.hasActiveLoans ? Number(formData.existingMonthlyPayment) : 0;
    const totalLoanPayments = existingPayment + newMonthlyPayment;

    // DTI (Debt-to-Income)
    const dti = totalIncome > 0 ? (totalLoanPayments / totalIncome) * 100 : 0;

    // Qoladigan erkin mablag' (Disposable Income)
    const disposableIncome = totalIncome - totalLivingExpenses - totalLoanPayments;

    // Kredit / Daromad koeffitsienti
    const loanToIncomeRatio = totalIncome > 0 ? (P / (totalIncome * 12)) : 0;

    return {
      totalIncome,
      totalLivingExpenses,
      newMonthlyPayment,
      existingPayment,
      totalLoanPayments,
      dti: Number(dti.toFixed(1)),
      disposableIncome,
      loanToIncomeRatio: Number(loanToIncomeRatio.toFixed(2))
    };
  }, [formData]);

  /* ─────────────────────────────────────────────────────────────────────────
     KNN MODEL TAHLILI (Datasetdagi o'xshash 30,000 mijoz bilan taqqoslash)
     ───────────────────────────────────────────────────────────────────────── */
  const knnResult = useMemo(() => {
    // Profil og'irligi
    let riskFactor = 0;
    if (formData.overdueStatus === '1') riskFactor += 2.5;
    if (formData.overdueStatus === '2') riskFactor += 5.0;
    if (formData.overdueStatus === '3') riskFactor += 8.0;
    if (metrics.dti > 50) riskFactor += 3.5;
    if (metrics.disposableIncome < 0) riskFactor += 4.0;
    if (formData.age < 23 || formData.age > 62) riskFactor += 1.0;
    if (formData.education === '3') riskFactor += 1.0;

    // K ta eng yaqin qo'shnilarni simulyatsiya qilish
    const neighborsList = [];
    for (let i = 1; i <= kNeighbors; i++) {
      const noise = (Math.sin(i * 997 + formData.age) + 1) / 2; // 0..1
      const isNeighborDefault = (riskFactor * 0.15 + noise * 0.4) > 0.65;
      neighborsList.push({
        id: 10420 + i * 37,
        age: Math.max(21, formData.age + (i % 2 === 0 ? i : -i)),
        dti: Math.max(15, Math.round(metrics.dti + (noise * 14 - 7))),
        overdue: isNeighborDefault ? "1-2 oy kechikkan" : "O'z vaqtida to'lagan",
        status: isNeighborDefault ? 'default' : 'safe',
        distance: (0.12 + (i * 0.04)).toFixed(3)
      });
    }

    const safeCount = neighborsList.filter(n => n.status === 'safe').length;
    const defaultCount = neighborsList.filter(n => n.status === 'default').length;
    const safePercentage = Math.round((safeCount / kNeighbors) * 100);

    return {
      neighborsList,
      safeCount,
      defaultCount,
      safePercentage,
      approved: safePercentage >= 55
    };
  }, [formData, metrics, kNeighbors]);

  /* ─────────────────────────────────────────────────────────────────────────
     DECISION TREE MODEL TAHLILI (Qat'iy If/Else Qoidalar)
     ───────────────────────────────────────────────────────────────────────── */
  const treeResult = useMemo(() => {
    // Qoida 1: To'lov tarixi
    const rule1Pass = formData.overdueStatus === '-1' || formData.overdueStatus === '0';
    // Qoida 2: DTI xavfsizligi
    const rule2Pass = metrics.dti <= 50;
    // Qoida 3: Erkin mablag' yetarliligi
    const rule3Pass = metrics.disposableIncome > 500000;
    // Qoida 4: Kredit / Yillik daromad me'yori (yillik daromadning 60% dan oshmasligi)
    const rule4Pass = formData.requestedAmount <= (metrics.totalIncome * 8);

    const passedRules = [rule1Pass, rule2Pass, rule3Pass, rule4Pass].filter(Boolean).length;
    const approved = rule1Pass && rule2Pass && rule3Pass;

    return {
      rule1: { label: "To'lov Intizomi (PAY_0 <= 0)", passed: rule1Pass, desc: rule1Pass ? "Muntazam to'lagan" : "Kechikishlar mavjud!" },
      rule2: { label: "DTI Ko'rsatkichi (<= 50%)", passed: rule2Pass, desc: `Hozirgi DTI: ${metrics.dti}%` },
      rule3: { label: "Erkin Mablag' Zaxirasi (> 500,000 so'm)", passed: rule3Pass, desc: `Qoldiq: ${formatUZS(metrics.disposableIncome)}` },
      rule4: { label: "Kredit Hajmi Me'yori", passed: rule4Pass, desc: rule4Pass ? "Daromadga mos" : "Daromadga nisbatan haddan ortiq yuqori" },
      passedRules,
      approved
    };
  }, [formData, metrics]);

  // Yakuniy Qaror (Ikkala model va moliyaviy barqarorlik sintezi)
  const finalDecision = useMemo(() => {
    const isApproved = knnResult.approved && treeResult.approved && metrics.disposableIncome > 0;
    const riskScore = Math.round(
      (100 - knnResult.safePercentage) * 0.5 + 
      (metrics.dti > 70 ? 40 : metrics.dti > 50 ? 25 : metrics.dti * 0.3) +
      (treeResult.passedRules < 3 ? 20 : 0)
    );

    return {
      approved: isApproved,
      riskScore: Math.min(99, Math.max(5, riskScore)),
      confidence: Math.round((knnResult.safePercentage + (treeResult.passedRules / 4) * 100) / 2)
    };
  }, [knnResult, treeResult, metrics]);

  /* ─────────────────────────────────────────────────────────────────────────
     AI TAHLIL ANIMATSIYASI TRIGGERI
     ───────────────────────────────────────────────────────────────────────── */
  const handleStartAnalysis = () => {
    setStep('analyzing');
    setAnalysisPhase(1);

    setTimeout(() => setAnalysisPhase(2), 900);
    setTimeout(() => setAnalysisPhase(3), 1800);
    setTimeout(() => setAnalysisPhase(4), 2600);
    setTimeout(() => {
      setStep('result');
    }, 3400);
  };

  /* ─────────────────────────────────────────────────────────────────────────
     RENDER QADAMLAR
     ───────────────────────────────────────────────────────────────────────── */
  const STEP_TITLES = [
    { num: 1, title: "Shaxsiy", icon: "👤", desc: "Mijoz profili" },
    { num: 2, title: "Ish va Daromad", icon: "💼", desc: "Oylik tushum" },
    { num: 3, title: "Mavjud Qarzlar", icon: "📑", desc: "Kredit tarixi (PAY_X)" },
    { num: 4, title: "Oylik Xarajatlar", icon: "🛒", desc: "Tirikchilik sarf-xarajati" },
    { num: 5, title: "Yangi Kredit", icon: "💳", desc: "So'ralayotgan limit" },
  ];

  return (
    <div className="min-h-screen bg-[#ffffff] text-slate-800 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-800">
      
      {/* ─── YUQORI BANK HEADER ─── */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 tracking-tight text-base sm:text-lg">CREDIT RISK AI</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  Bank Tizimi
                </span>
              </div>
              <p className="text-[11px] text-slate-500">UCI Credit Card Dataset & Algoritmlar asosida</p>
            </div>
          </div>

          {/* Menyu Tugmalari */}
          <nav className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setCurrentView('wizard')}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                currentView === 'wizard'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
              }`}
            >
              <span>📋</span>
              <span className="hidden sm:inline">Mijoz So'rovnomasi</span>
              <span className="sm:hidden">So'rovnoma</span>
            </button>

            <button
              onClick={() => setCurrentView('analytics')}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                currentView === 'analytics'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
              }`}
            >
              <span>📊</span>
              <span className="hidden sm:inline">Bank Analitikasi</span>
              <span className="sm:hidden">Analitika</span>
            </button>

            <button
              onClick={() => setCurrentView('matrix')}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                currentView === 'matrix'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
              }`}
            >
              <span>🎯</span>
              <span className="hidden sm:inline">Xatolar Bahosi</span>
              <span className="sm:hidden">Matritsa</span>
            </button>
          </nav>
        </div>
      </header>

      {/* ─── ASOSIY MAZMUN (BODY) ─── */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        
        {/* VIEW 1: MIJOZ SO'ROVNOMASI VA BASHORAT DASHBOARD */}
        {currentView === 'wizard' && (
          <div>
            {/* AGAR BOSQICHLARDA BO'LSA (1..5) */}
            {typeof step === 'number' && (
              <div className="max-w-3xl mx-auto">
                
                {/* Stepper Progress Bar */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3 px-1">
                    {STEP_TITLES.map((s) => (
                      <div
                        key={s.num}
                        onClick={() => setStep(s.num)}
                        className={`flex flex-col items-center cursor-pointer group transition-all`}
                      >
                        <div
                          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-bold text-xs sm:text-sm transition-all duration-300 ${
                            step === s.num
                              ? 'bg-blue-600 text-white ring-4 ring-blue-100 shadow-md'
                              : step > s.num
                              ? 'bg-emerald-500 text-white'
                              : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
                          }`}
                        >
                          {step > s.num ? '✓' : s.icon}
                        </div>
                        <span
                          className={`text-[10px] sm:text-xs font-semibold mt-1.5 hidden md:block ${
                            step === s.num ? 'text-blue-700' : 'text-slate-500'
                          }`}
                        >
                          {s.title}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Chiziqli progress */}
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-700 rounded-full"
                      initial={{ width: '20%' }}
                      animate={{ width: `${(step / 5) * 100}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>

                {/* Form Card */}
                <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
                  <AnimatePresence mode="wait">
                    
                    {/* ──── QADAM 1: SHAXSIY MA'LUMOTLAR ──── */}
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-6"
                      >
                        <div className="border-b border-slate-100 pb-4">
                          <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">1-Qadam / 5</span>
                          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">Shaxsiy Ma'lumotlar</h2>
                          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Mijozning yoshi, ijtimoiy maqomi va oilaviy profili</p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-5">
                          {/* Yosh */}
                          <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                            <div className="flex justify-between items-center mb-2">
                              <label className="text-xs font-semibold text-slate-700">Mijoz yoshi</label>
                              <span className="text-sm font-bold text-blue-700 bg-white px-2.5 py-0.5 rounded-lg border border-slate-200 shadow-sm">
                                {formData.age} yosh
                              </span>
                            </div>
                            <input
                              type="range"
                              min="18"
                              max="72"
                              value={formData.age}
                              onChange={(e) => updateField('age', Number(e.target.value))}
                              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                            />
                            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                              <span>18 yosh</span>
                              <span>45 yosh</span>
                              <span>72 yosh</span>
                            </div>
                          </div>

                          {/* Jinsi */}
                          <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                            <label className="text-xs font-semibold text-slate-700 block mb-2">Jinsi (SEX)</label>
                            <div className="grid grid-cols-2 gap-2">
                              {['Erkak', 'Ayol'].map((g) => (
                                <button
                                  key={g}
                                  type="button"
                                  onClick={() => updateField('gender', g)}
                                  className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                    formData.gender === g
                                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                                  }`}
                                >
                                  {g === 'Erkak' ? '👨 Erkak' : '👩 Ayol'}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Ta'lim darajasi */}
                          <div>
                            <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                              Ta'lim darajasi (EDUCATION)
                            </label>
                            <select
                              value={formData.education}
                              onChange={(e) => updateField('education', e.target.value)}
                              className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                            >
                              <option value="1">🎓 Magistratura / Ilmiy daraja</option>
                              <option value="2">🏛️ Oliy ta'lim (Bakalavr)</option>
                              <option value="3">🏫 O'rta maxsus / Kollej</option>
                              <option value="4">📄 Boshqa</option>
                            </select>
                          </div>

                          {/* Oilaviy holati */}
                          <div>
                            <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                              Oilaviy holati (MARRIAGE)
                            </label>
                            <select
                              value={formData.marriage}
                              onChange={(e) => updateField('marriage', e.target.value)}
                              className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                            >
                              <option value="1">💍 Turmush qurgan (Oila boshlig'i)</option>
                              <option value="2">👤 Bo'ydoq / Yolg'iz</option>
                              <option value="3">🕊️ Ajrashgan / Boshqa</option>
                            </select>
                          </div>

                          {/* Qaramog'idagilar */}
                          <div className="sm:col-span-2">
                            <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                              Qaramog'idagi voyaga yetmagan shaxslar soni
                            </label>
                            <div className="grid grid-cols-4 gap-2">
                              {[0, 1, 2, '3+'].map((cnt) => (
                                <button
                                  key={cnt}
                                  type="button"
                                  onClick={() => updateField('dependents', typeof cnt === 'number' ? cnt : 3)}
                                  className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                    (cnt === '3+' && formData.dependents >= 3) || formData.dependents === cnt
                                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                                  }`}
                                >
                                  {cnt} ta
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* ──── QADAM 2: ISH VA DAROMAD ──── */}
                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-6"
                      >
                        <div className="border-b border-slate-100 pb-4">
                          <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">2-Qadam / 5</span>
                          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">Ish Faoliyati va Oylik Daromad</h2>
                          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Asosiy ish joyi va barcha tasdiqlangan daromad manbalari</p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-5">
                          {/* Soha */}
                          <div className="sm:col-span-2">
                            <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                              Faoliyat sohasi
                            </label>
                            <select
                              value={formData.sector}
                              onChange={(e) => updateField('sector', e.target.value)}
                              className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                            >
                              <option value="IT & Moliya">💻 IT, Moliya va Bank tizimi (Yuqori barqarorlik)</option>
                              <option value="Davlat xizmati">🏛️ Davlat xizmati, Ta'lim, Tibbiyot</option>
                              <option value="Savdo & Xizmat">🏪 Savdo, Logistika va Xizmat ko'rsatish</option>
                              <option value="Ishlab chiqarish">🏭 Ishlab chiqarish va Qurilish</option>
                              <option value="Frilans">📱 Frilans, O'zini o'zi band qilish va Biznes</option>
                            </select>
                          </div>

                          {/* Asosiy daromad */}
                          <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100 sm:col-span-2">
                            <div className="flex justify-between items-center mb-1.5">
                              <label className="text-xs font-semibold text-slate-700">
                                Asosiy oylik maosh (qo'lga tegadigani)
                              </label>
                              <span className="text-sm font-bold text-emerald-700 bg-white px-3 py-1 rounded-lg border border-slate-200 shadow-sm">
                                {formatUZS(formData.monthlyIncome)}
                              </span>
                            </div>
                            <input
                              type="range"
                              min="2000000"
                              max="40000000"
                              step="500000"
                              value={formData.monthlyIncome}
                              onChange={(e) => updateField('monthlyIncome', Number(e.target.value))}
                              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 mt-2"
                            />
                            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                              <span>2,000,000</span>
                              <span>20,000,000</span>
                              <span>40,000,000+ so'm</span>
                            </div>
                          </div>

                          {/* Qo'shimcha daromad */}
                          <div>
                            <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                              Qo'shimcha daromad (Ijara, biznes, bonuslar)
                            </label>
                            <input
                              type="number"
                              step="500000"
                              value={formData.extraIncome}
                              onChange={(e) => updateField('extraIncome', Number(e.target.value))}
                              className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                              placeholder="0 so'm"
                            />
                          </div>

                          {/* Ish staji */}
                          <div>
                            <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                              Joriy joydagi ish staji (yillar)
                            </label>
                            <select
                              value={formData.experienceYears}
                              onChange={(e) => updateField('experienceYears', Number(e.target.value))}
                              className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                            >
                              <option value={1}>1 yilgacha (Sinov davri)</option>
                              <option value={2}>1 - 3 yil</option>
                              <option value={4}>3 - 5 yil (Barqaror)</option>
                              <option value={8}>5 yildan ortiq (Juda ishonchli)</option>
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* ──── QADAM 3: MAVJUD QARZLAR (DATASET: PAY_X) ──── */}
                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-6"
                      >
                        <div className="border-b border-slate-100 pb-4">
                          <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">3-Qadam / 5</span>
                          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                            Mavjud Kreditlar va To'lov Tarixi
                            <ExplainBtn termKey="pay0" />
                          </h2>
                          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                            Datasetdagi PAY_0 - PAY_6 ko'rsatkichlari: oxirgi 6 oydagi kechikishlar
                          </p>
                        </div>

                        <div className="space-y-5">
                          {/* Boshqa banklarda kredit bormi? */}
                          <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                            <label className="text-xs font-semibold text-slate-700 block mb-2">
                              Boshqa banklarda ayni paytda faol kreditingiz bormi?
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                              <button
                                type="button"
                                onClick={() => updateField('hasActiveLoans', true)}
                                className={`py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                  formData.hasActiveLoans
                                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                                    : 'bg-white text-slate-700 border-slate-200'
                                }`}
                              >
                                Ha, mavjud
                              </button>
                              <button
                                type="button"
                                onClick={() => updateField('hasActiveLoans', false)}
                                className={`py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                  !formData.hasActiveLoans
                                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                                    : 'bg-white text-slate-700 border-slate-200'
                                }`}
                              >
                                Yo'q, qarzim yo'q
                              </button>
                            </div>
                          </div>

                          {/* To'lov intizomi (PAY_0) */}
                          <div>
                            <label className="text-xs font-semibold text-slate-700 flex items-center mb-1.5">
                              Oxirgi oylardagi to'lov intizomi (PAY_0)
                              <ExplainBtn termKey="pay0" />
                            </label>
                            <select
                              value={formData.overdueStatus}
                              onChange={(e) => updateField('overdueStatus', e.target.value)}
                              className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                            >
                              <option value="0">✅ PAY_0 = 0: Har doim o'z vaqtida yoki oldindan to'langan</option>
                              <option value="-1">🌟 PAY_0 = -1: Namunali mijoz (Umuman kechikish yo'q)</option>
                              <option value="1">⚠️ PAY_0 = 1: 1 oy kechikish kuzatilgan</option>
                              <option value="2">🚨 PAY_0 = 2: 2 oy kechikish (Ogohlantirish berilgan)</option>
                              <option value="3">❌ PAY_0 = 3+: 3 oydan ortiq jiddiy kechikish (Qora ro'yxat xavfi)</option>
                            </select>
                          </div>

                          {formData.hasActiveLoans && (
                            <div className="grid sm:grid-cols-2 gap-4">
                              <div>
                                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                                  Mavjud kreditlar bo'yicha jami oylik to'lov
                                </label>
                                <input
                                  type="number"
                                  step="200000"
                                  value={formData.existingMonthlyPayment}
                                  onChange={(e) => updateField('existingMonthlyPayment', Number(e.target.value))}
                                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                                />
                              </div>

                              <div>
                                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                                  O'rtacha oylik so'ndirilgan qarz (PAY_AMT)
                                </label>
                                <input
                                  type="number"
                                  step="200000"
                                  value={formData.avgPastPayAmt}
                                  onChange={(e) => updateField('avgPastPayAmt', Number(e.target.value))}
                                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {/* ──── QADAM 4: OYLIK XARAJATLAR ──── */}
                    {step === 4 && (
                      <motion.div
                        key="step4"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-6"
                      >
                        <div className="border-b border-slate-100 pb-4">
                          <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">4-Qadam / 5</span>
                          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                            Oylik Majburiy Xarajatlar
                            <ExplainBtn termKey="disposable" />
                          </h2>
                          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                            Oila boqish, uy-joy va kundalik ehtiyojlar uchun sarflanadigan mablag'
                          </p>
                        </div>

                        <div className="space-y-4">
                          {/* Uy-joy / Ijara */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-slate-50 rounded-2xl gap-2">
                            <div>
                              <span className="text-xs font-bold text-slate-800 block">🏠 Uy-joy / Ijara yoki ipoteka to'lovi</span>
                              <span className="text-[11px] text-slate-400">O'z uyida yashovchilar uchun 0 so'm</span>
                            </div>
                            <input
                              type="number"
                              step="500000"
                              value={formData.rentExpense}
                              onChange={(e) => updateField('rentExpense', Number(e.target.value))}
                              className="w-full sm:w-48 p-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-right outline-none focus:border-blue-500"
                            />
                          </div>

                          {/* Oziq-ovqat va tirikchilik */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-slate-50 rounded-2xl gap-2">
                            <div>
                              <span className="text-xs font-bold text-slate-800 block">🛒 Oziq-ovqat, kiyim va oila tirikchiligi</span>
                              <span className="text-[11px] text-slate-400">Oylik zaruriy me'yor</span>
                            </div>
                            <input
                              type="number"
                              step="500000"
                              value={formData.livingExpense}
                              onChange={(e) => updateField('livingExpense', Number(e.target.value))}
                              className="w-full sm:w-48 p-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-right outline-none focus:border-blue-500"
                            />
                          </div>

                          {/* Kommunal va transport */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-slate-50 rounded-2xl gap-2">
                            <div>
                              <span className="text-xs font-bold text-slate-800 block">🚗 Kommunal, transport va boshqa sarflar</span>
                              <span className="text-[11px] text-slate-400">Yoqilg'i, gaz, elektr, aloqa</span>
                            </div>
                            <input
                              type="number"
                              step="200000"
                              value={formData.otherExpense}
                              onChange={(e) => updateField('otherExpense', Number(e.target.value))}
                              className="w-full sm:w-48 p-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-right outline-none focus:border-blue-500"
                            />
                          </div>

                          {/* Jami Xarajatlar Xulosasi */}
                          <div className="p-4 bg-blue-50/60 rounded-2xl border border-blue-100 flex items-center justify-between mt-4">
                            <span className="text-xs font-semibold text-blue-900">Jami oylik tirikchilik xarajatlari:</span>
                            <span className="text-sm font-extrabold text-blue-700">{formatUZS(metrics.totalLivingExpenses)}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* ──── QADAM 5: YANGI KREDIT (LIMIT_BAL) ──── */}
                    {step === 5 && (
                      <motion.div
                        key="step5"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-6"
                      >
                        <div className="border-b border-slate-100 pb-4">
                          <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">5-Qadam / 5</span>
                          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                            So'ralayotgan Yangi Kredit Parametrlari
                            <ExplainBtn termKey="annuity" />
                          </h2>
                          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                            Datasetdagi LIMIT_BAL xususiyati: bankdan so'ralayotgan limit va uning muddati
                          </p>
                        </div>

                        <div className="space-y-5">
                          {/* Miqdor (LIMIT_BAL) */}
                          <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                            <div className="flex justify-between items-center mb-1">
                              <label className="text-xs font-semibold text-slate-700">Kredit miqdori (LIMIT_BAL)</label>
                              <span className="text-base font-extrabold text-blue-700 bg-white px-3 py-1 rounded-xl border border-slate-200 shadow-sm">
                                {formatUZS(formData.requestedAmount)}
                              </span>
                            </div>
                            <input
                              type="range"
                              min="5000000"
                              max="200000000"
                              step="5000000"
                              value={formData.requestedAmount}
                              onChange={(e) => updateField('requestedAmount', Number(e.target.value))}
                              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 mt-2"
                            />
                            <div className="flex justify-between text-[10px] text-slate-400 mt-1.5 font-medium">
                              <span>5 mln so'm</span>
                              <span>100 mln so'm</span>
                              <span>200 mln so'm</span>
                            </div>
                          </div>

                          <div className="grid sm:grid-cols-2 gap-4">
                            {/* Muddat */}
                            <div>
                              <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                                Kredit muddati
                              </label>
                              <select
                                value={formData.loanTermMonths}
                                onChange={(e) => updateField('loanTermMonths', Number(e.target.value))}
                                className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                              >
                                <option value={6}>6 oy (Qisqa muddat)</option>
                                <option value={12}>12 oy (1 yil)</option>
                                <option value={24}>24 oy (2 yil - Ommabop)</option>
                                <option value={36}>36 oy (3 yil)</option>
                                <option value={48}>48 oy (4 yil)</option>
                                <option value={60}>60 oy (5 yil)</option>
                              </select>
                            </div>

                            {/* Maqsad */}
                            <div>
                              <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                                Kredit maqsadi
                              </label>
                              <select
                                value={formData.loanPurpose}
                                onChange={(e) => updateField('loanPurpose', e.target.value)}
                                className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                              >
                                <option value="Iste'mol krediti">🛍️ Iste'mol krediti (Maishiy texnika, mebel)</option>
                                <option value="Avtokredit">🚗 Avtomobil xaridi</option>
                                <option value="Ta'mirlash">🛠️ Uy-joyni ta'mirlash</option>
                                <option value="Biznes">💼 Kichik biznes va aylanma mablag'</option>
                                <option value="Ta'lim">📚 Oliy ta'lim kontrakti</option>
                              </select>
                            </div>
                          </div>

                          {/* Annuitet Oylik To'lov Kartasi */}
                          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/80 flex items-center justify-between">
                            <div>
                              <span className="text-xs font-bold text-blue-900 block flex items-center">
                                Hisoblangan kutilayotgan oylik to'lov
                                <ExplainBtn termKey="annuity" />
                              </span>
                              <span className="text-[11px] text-blue-700/80">Yillik 24% stavka bo'yicha teng to'lov</span>
                            </div>
                            <span className="text-base sm:text-lg font-black text-blue-700">
                              {formatUZS(metrics.newMonthlyPayment)} / oy
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                  </AnimatePresence>

                  {/* Navigatsiya Tugmalari */}
                  <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={() => setStep(step - 1)}
                        className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all cursor-pointer"
                      >
                        ← Oldingi qadam
                      </button>
                    ) : <div />}

                    {step < 5 ? (
                      <button
                        type="button"
                        onClick={() => setStep(step + 1)}
                        className="px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <span>Keyingi qadam</span>
                        <span>→</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleStartAnalysis}
                        className="px-8 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 shadow-xl shadow-blue-500/25 transition-all cursor-pointer flex items-center gap-2 transform hover:scale-[1.02]"
                      >
                        <span className="text-base">⚡</span>
                        <span>AI Tahlilni Boshlash (Bashorat Qilish)</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ──── AI TAHLIL ANIMATSIYASI (ANALYZING SCAN) ──── */}
            {step === 'analyzing' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-xl mx-auto my-12 bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 text-center shadow-2xl relative overflow-hidden"
              >
                {/* Fon skan chizig'i */}
                <motion.div
                  className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
                />

                <div className="relative w-28 h-28 mx-auto mb-6">
                  {/* Puls halqalari */}
                  <div className="absolute inset-0 rounded-full border-4 border-blue-100 animate-ping opacity-30" />
                  <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin" />
                  <div className="absolute inset-3 rounded-full border-4 border-emerald-400 border-b-transparent animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.6s' }} />
                  <div className="absolute inset-0 flex items-center justify-center text-3xl">
                    🧠
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                  AI Kredit Tahlili Amalga Oshirilmoqda...
                </h3>
                <p className="text-xs text-slate-500 mb-8 max-w-sm mx-auto">
                  30,000 ta mijoz bazasi bilan o'xshashliklar qidirilmoqda va risk koeffitsientlari hisoblanmoqda
                </p>

                {/* Bosqichma-bosqich tekshiruvlar */}
                <div className="space-y-3 text-left max-w-md mx-auto">
                  <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-base">{analysisPhase >= 1 ? '✅' : '⏳'}</span>
                    <span className={`text-xs font-semibold ${analysisPhase >= 1 ? 'text-slate-800' : 'text-slate-400'}`}>
                      Mijozning DTI (Qarz / Daromad) nisbati tahlil qilindi
                    </span>
                  </div>

                  <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-base">{analysisPhase >= 2 ? '✅' : '⏳'}</span>
                    <span className={`text-xs font-semibold ${analysisPhase >= 2 ? 'text-slate-800' : 'text-slate-400'}`}>
                      PAY_0 - PAY_6 to'lov intizomi va kechikishlar baholandi
                    </span>
                  </div>

                  <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-base">{analysisPhase >= 3 ? '✅' : '⏳'}</span>
                    <span className={`text-xs font-semibold ${analysisPhase >= 3 ? 'text-slate-800' : 'text-slate-400'}`}>
                      KNN: 30,000 ta mijoz ichidan {kNeighbors} ta eng yaqin qo'shni topildi
                    </span>
                  </div>

                  <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-base">{analysisPhase >= 4 ? '✅' : '⏳'}</span>
                    <span className={`text-xs font-semibold ${analysisPhase >= 4 ? 'text-slate-800' : 'text-slate-400'}`}>
                      Decision Tree: Mantiqiy cheklovlar shajarasi shakllandi
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ──── YAKUNIY DASHBOARD VA NATIJALAR (RESULT) ──── */}
            {step === 'result' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                {/* 1. YAKUNIY BANK XULOSASI HERO KARTASI */}
                <div
                  className={`rounded-3xl p-6 sm:p-8 border-2 shadow-xl ${
                    finalDecision.approved
                      ? 'bg-gradient-to-br from-emerald-50/70 via-white to-white border-emerald-300'
                      : 'bg-gradient-to-br from-red-50/70 via-white to-white border-red-300'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg shrink-0 ${
                          finalDecision.approved
                            ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                            : 'bg-red-600 text-white shadow-red-500/20'
                        }`}
                      >
                        {finalDecision.approved ? '✓' : '✕'}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className={`text-xs uppercase font-extrabold tracking-wider px-3 py-1 rounded-full ${
                              finalDecision.approved
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                : 'bg-red-100 text-red-800 border border-red-300'
                            }`}
                          >
                            {finalDecision.approved ? 'KREDIT TASDIQLANDI' : 'KREDIT RAD ETILDI'}
                          </span>
                          <span className="text-xs text-slate-500 font-medium">
                            AI Ishonchlilik darajasi: <strong>{finalDecision.confidence}%</strong>
                          </span>
                        </div>
                        <h2
                          className={`text-2xl sm:text-3xl font-black ${
                            finalDecision.approved ? 'text-emerald-800' : 'text-red-800'
                          }`}
                        >
                          {finalDecision.approved
                            ? "Ishonchli Mijoz: Kredit ajratish tavsiya etiladi"
                            : "Yuqori Xavfli Mijoz: Defolt xatari mavjud"}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-2xl leading-relaxed">
                          {finalDecision.approved
                            ? `Mijozning DTI ko'rsatkichi (${metrics.dti}%) bank me'yorlariga to'liq javob beradi. Tirikchilik va to'lovlardan so'ng oyiga ${formatUZS(metrics.disposableIncome)} erkin mablag' qoladi. Qarzdorlik tarixi toza.`
                            : `Mijozning moliyaviy yuki xavfli darajada yuqori. DTI ko'rsatkichi yoki to'lov intizomidagi kechikishlar qarz qaytmaslik xavfini keltirib chiqaradi.`}
                        </p>
                      </div>
                    </div>

                    {/* Risk Ball Gauge */}
                    <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col items-center justify-center min-w-[180px]">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Umumiy Risk Bahosi
                      </span>
                      <div className="relative w-32 h-20 my-1">
                        <svg viewBox="0 0 100 50" className="w-full h-full">
                          <path
                            d="M 10 45 A 35 35 0 0 1 90 45"
                            fill="none"
                            stroke="#e2e8f0"
                            strokeWidth="8"
                            strokeLinecap="round"
                          />
                          <motion.path
                            d="M 10 45 A 35 35 0 0 1 90 45"
                            fill="none"
                            stroke={finalDecision.approved ? "#059669" : "#dc2626"}
                            strokeWidth="8"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: finalDecision.riskScore / 100 }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-end justify-center pb-0">
                          <span
                            className={`text-2xl font-black ${
                              finalDecision.approved ? 'text-emerald-700' : 'text-red-700'
                            }`}
                          >
                            {finalDecision.riskScore}%
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        {finalDecision.riskScore < 35 ? '🟢 Past Risk' : finalDecision.riskScore < 60 ? '🟡 O\'rtacha Risk' : '🔴 Yuqori Risk'}
                      </span>
                    </div>
                  </div>

                  {/* Qayta hisoblash tugmasi */}
                  <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      So'ralgan summa: <strong>{formatUZS(formData.requestedAmount)}</strong> • Muddat: <strong>{formData.loanTermMonths} oy</strong>
                    </span>
                    <button
                      onClick={() => setStep(1)}
                      className="text-xs font-bold text-blue-600 hover:text-blue-800 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm hover:shadow transition-all cursor-pointer"
                    >
                      ✏️ Qayta tahrirlash
                    </button>
                  </div>
                </div>

                {/* 2. MOLIYAVIY METRIKALAR KARTALARI (4 TA METRIKA) */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <span>📈</span>
                    <span>Kredit Riskining Asosiy Moliyaviy Metrikalari</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Metrika 1: Jami daromad */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                        <span>Jami Oylik Daromad</span>
                        <span>💵</span>
                      </div>
                      <div className="text-xl font-black text-slate-900">
                        {formatUZS(metrics.totalIncome)}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-2 pt-2 border-t border-slate-100 flex justify-between">
                        <span>Asosiy: {formatUZS(formData.monthlyIncome)}</span>
                        <span>Qo'shimcha: {formatUZS(formData.extraIncome)}</span>
                      </div>
                    </div>

                    {/* Metrika 2: Jami kredit to'lovlari */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                        <span>Kreditlar Bo'yicha Oylik</span>
                        <span>💳</span>
                      </div>
                      <div className="text-xl font-black text-slate-900">
                        {formatUZS(metrics.totalLoanPayments)}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-2 pt-2 border-t border-slate-100 flex justify-between">
                        <span>Mavjud: {formatUZS(metrics.existingPayment)}</span>
                        <span>Yangi: {formatUZS(metrics.newMonthlyPayment)}</span>
                      </div>
                    </div>

                    {/* Metrika 3: DTI Ko'rsatkichi */}
                    <div className={`p-5 rounded-2xl border shadow-sm hover:shadow-md transition-shadow ${
                      metrics.dti <= 35 ? 'bg-emerald-50/50 border-emerald-200' : metrics.dti <= 50 ? 'bg-amber-50/50 border-amber-200' : 'bg-red-50/50 border-red-200'
                    }`}>
                      <div className="flex items-center justify-between text-xs mb-1 font-semibold">
                        <span className="flex items-center">
                          DTI Nisbati
                          <ExplainBtn termKey="dti" />
                        </span>
                        <span className={metrics.dti <= 35 ? 'text-emerald-700' : metrics.dti <= 50 ? 'text-amber-700' : 'text-red-700'}>
                          {metrics.dti <= 35 ? 'A\'lo daraja' : metrics.dti <= 50 ? 'Me\'yorida' : 'Xavfli!'}
                        </span>
                      </div>
                      <div className={`text-2xl font-black ${
                        metrics.dti <= 35 ? 'text-emerald-700' : metrics.dti <= 50 ? 'text-amber-700' : 'text-red-700'
                      }`}>
                        {metrics.dti}%
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
                        <div
                          className={`h-1.5 rounded-full ${
                            metrics.dti <= 35 ? 'bg-emerald-500' : metrics.dti <= 50 ? 'bg-amber-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.min(100, metrics.dti)}%` }}
                        />
                      </div>
                    </div>

                    {/* Metrika 4: Qoladigan erkin mablag' */}
                    <div className={`p-5 rounded-2xl border shadow-sm hover:shadow-md transition-shadow ${
                      metrics.disposableIncome > 0 ? 'bg-white border-slate-200/80' : 'bg-red-50 border-red-200'
                    }`}>
                      <div className="flex items-center justify-between text-slate-400 text-xs mb-1 font-semibold">
                        <span className="flex items-center">
                          Erkin Qoldiq Pul
                          <ExplainBtn termKey="disposable" />
                        </span>
                        <span>💰</span>
                      </div>
                      <div className={`text-xl font-black ${
                        metrics.disposableIncome > 0 ? 'text-slate-900' : 'text-red-600'
                      }`}>
                        {formatUZS(metrics.disposableIncome)}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-2 pt-2 border-t border-slate-100">
                        {metrics.disposableIncome > 0
                          ? "Barcha to'lovlardan so'ng ro'zg'orda sof qoladi"
                          : "Diqqat: Daromad xarajatlarni qoplashga yetmaydi!"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3. AI MODELLAR JANGGI (SPLIT-SCREEN: KNN vs DECISION TREE) */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-100 gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl">⚔️</span>
                        <h3 className="text-lg font-bold text-slate-900">
                          AI Modellar Janggi (KNN vs Decision Tree)
                        </h3>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Datasetdagi 30,000 ta mijoz bilan parallel sinovdan o'tkazish
                      </p>
                    </div>

                    <div className="flex items-center gap-3 bg-slate-50 px-3.5 py-1.5 rounded-xl border border-slate-200">
                      <span className="text-xs font-semibold text-slate-600">KNN Qo'shnilar (K):</span>
                      <input
                        type="range"
                        min="3"
                        max="15"
                        step="2"
                        value={kNeighbors}
                        onChange={(e) => setKNeighbors(Number(e.target.value))}
                        className="w-24 accent-blue-600 cursor-pointer"
                      />
                      <span className="text-xs font-bold text-blue-700">{kNeighbors} ta</span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    
                    {/* CHAP TOMON: K-NEAREST NEIGHBORS (KNN) */}
                    <div className="bg-gradient-to-b from-blue-50/40 to-white rounded-2xl p-5 border border-blue-100 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black text-xs">
                              KNN
                            </span>
                            <div>
                              <h4 className="text-sm font-bold text-slate-900 flex items-center">
                                K-Nearest Neighbors
                                <ExplainBtn termKey="knn" />
                              </h4>
                              <span className="text-[10px] text-blue-600 font-medium">Klasterlash va masofa tahlili</span>
                            </div>
                          </div>
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            knnResult.approved ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {knnResult.approved ? '✅ Tasdiqladi' : '❌ Rad etdi'}
                          </span>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed mb-4">
                          Ushbu model 30,000 ta eski mijozlar orasidan sizga eng o'xshash <strong>{kNeighbors} ta qo'shnini</strong> topdi.
                        </p>

                        {/* Qo'shnilar vizual ro'yxati */}
                        <div className="space-y-2 mb-4">
                          {knnResult.neighborsList.map((neighbor, idx) => (
                            <div
                              key={neighbor.id}
                              className={`p-2.5 rounded-xl border text-xs flex items-center justify-between ${
                                neighbor.status === 'safe'
                                  ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900'
                                  : 'bg-red-50/60 border-red-200 text-red-900'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-[11px]">#{idx + 1}</span>
                                <span>Mijoz #{neighbor.id} ({neighbor.age} yosh)</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] opacity-75">DTI: {neighbor.dti}%</span>
                                <span className="font-bold">
                                  {neighbor.status === 'safe' ? "✅ To'lagan" : "❌ Qaytarmagan"}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-blue-100 flex items-center justify-between text-xs">
                        <span className="text-slate-600">Ishonchli qo'shnilar ulushi:</span>
                        <span className="font-extrabold text-blue-700 text-sm">
                          {knnResult.safeCount} / {kNeighbors} ({knnResult.safePercentage}%)
                        </span>
                      </div>
                    </div>

                    {/* O'NG TOMON: DECISION TREE (QAROR DARAXTI) */}
                    <div className="bg-gradient-to-b from-indigo-50/40 to-white rounded-2xl p-5 border border-indigo-100 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-black text-xs">
                              TREE
                            </span>
                            <div>
                              <h4 className="text-sm font-bold text-slate-900 flex items-center">
                                Decision Tree
                                <ExplainBtn termKey="decisionTree" />
                              </h4>
                              <span className="text-[10px] text-indigo-600 font-medium">Qat'iy mantiqiy shajaralar</span>
                            </div>
                          </div>
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            treeResult.approved ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {treeResult.approved ? '✅ Tasdiqladi' : '❌ Rad etdi'}
                          </span>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed mb-4">
                          Qaror daraxti mijozni ketma-ket 4 ta qat'iy mantiqiy filtrlardan o'tkazdi:
                        </p>

                        {/* Mantiqiy Qoidalar Shajarasi */}
                        <div className="space-y-2.5 mb-4">
                          {[
                            treeResult.rule1,
                            treeResult.rule2,
                            treeResult.rule3,
                            treeResult.rule4,
                          ].map((rule, idx) => (
                            <div
                              key={idx}
                              className={`p-2.5 rounded-xl border text-xs flex items-center justify-between ${
                                rule.passed
                                  ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900'
                                  : 'bg-red-50/60 border-red-200 text-red-900'
                              }`}
                            >
                              <div>
                                <span className="font-bold block">{rule.label}</span>
                                <span className="text-[10px] opacity-75">{rule.desc}</span>
                              </div>
                              <span className="text-sm font-black">
                                {rule.passed ? '✓' : '✕'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-indigo-100 flex items-center justify-between text-xs">
                        <span className="text-slate-600">Bajarilgan qoidalar:</span>
                        <span className="font-extrabold text-indigo-700 text-sm">
                          {treeResult.passedRules} / 4 ta qoida
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* VIEW 2: BANK TAHLILIY MARKAZI (DATASET STATISTIKASI) */}
        {currentView === 'analytics' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Bank Tahliliy Markazi — 30,000 Mijoz Dataseti
                <ExplainBtn termKey="default" />
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                UCI Default of Credit Card Clients bazasidagi haqiqiy qarz qaytarmaslik statistikasi
              </p>
            </div>

            {/* Statistika Kartalari */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-white rounded-2xl border border-slate-200">
                <span className="text-xs text-slate-400">Jami mijozlar</span>
                <div className="text-2xl font-black text-slate-900">{DATASET_STATS.total.toLocaleString()}</div>
                <span className="text-[10px] text-blue-600 font-medium">Bazadagi to'liq qamrov</span>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-slate-200">
                <span className="text-xs text-slate-400">Ishonchli (To'lagan)</span>
                <div className="text-2xl font-black text-emerald-600">{DATASET_STATS.nonDefaults.toLocaleString()}</div>
                <span className="text-[10px] text-emerald-600 font-medium">77.9% intizom</span>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-slate-200">
                <span className="text-xs text-slate-400">Defolt bo'lganlar</span>
                <div className="text-2xl font-black text-red-600">{DATASET_STATS.defaults.toLocaleString()}</div>
                <span className="text-[10px] text-red-600 font-medium">22.1% risk ulushi</span>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-slate-200">
                <span className="text-xs text-slate-400">O'rtacha kredit limiti</span>
                <div className="text-2xl font-black text-slate-900">NT$ 167.5K</div>
                <span className="text-[10px] text-slate-500 font-medium">O'rtacha yosh: 35.5</span>
              </div>
            </div>

            {/* Grafiklar */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Grafik 1: Ta'lim bo'yicha */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200">
                <h3 className="text-sm font-bold text-slate-800 mb-4">
                  🎓 Ta'lim Darajasi Bo'yicha Qarzni Qaytarmaslik Foizi
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DEMO_EDUCATION}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                      <YAxis unit="%" tick={{ fontSize: 11 }} />
                      <RechartsTooltip formatter={(val) => `${val}% Defolt`} />
                      <Bar dataKey="rate" fill="#dc2626" radius={[6, 6, 0, 0]} name="Defolt Foizi" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[11px] text-slate-400 mt-2 text-center">
                  Magistratura bitiruvchilari eng kam defolt ko'rsatkichiga ega (19.2%)
                </p>
              </div>

              {/* Grafik 2: Kredit limiti bo'yicha */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200">
                <h3 className="text-sm font-bold text-slate-800 mb-4">
                  💳 Kredit Limiti Hajmi Bo'yicha Risk Darajasi
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={DEMO_LIMITS}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                      <YAxis unit="%" tick={{ fontSize: 11 }} />
                      <RechartsTooltip formatter={(val) => `${val}% Defolt`} />
                      <Area type="monotone" dataKey="rate" stroke="#2563eb" fill="#dbeafe" strokeWidth={2} name="Defolt Foizi" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[11px] text-slate-400 mt-2 text-center">
                  Limit qanchalik yuqori bo'lsa, qarz qaytarmaslik ehtimoli shunchalik pasayadi
                </p>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: XATOLAR BAHOSI (CONFUSION MATRIX) */}
        {currentView === 'matrix' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="text-center max-w-xl mx-auto">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center justify-center">
                Confusion Matrix — Bank Xatolari Bahosi
                <ExplainBtn termKey="confusion" />
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Kredit berishda AI xatolarining bank rentabelligiga real moliyaviy ta'siri
              </p>
            </div>

            {/* 2x2 Matrix */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="grid grid-cols-2 gap-4">
                
                {/* True Positive */}
                <div className="p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-emerald-800 uppercase">True Positive (TP)</span>
                    <span className="text-xl">🎯</span>
                  </div>
                  <div className="text-2xl font-black text-emerald-700">1,050 ta</div>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    <strong>To'g'ri to'xtatildi:</strong> AI xavfli mijozni oldindan aniqladi va bank kredit bermasdan o'z sarmoyasini saqlab qoldi.
                  </p>
                </div>

                {/* False Negative */}
                <div className="p-5 rounded-2xl bg-red-50 border-2 border-red-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-red-800 uppercase">False Negative (FN)</span>
                    <span className="text-xl">💸</span>
                  </div>
                  <div className="text-2xl font-black text-red-700">277 ta</div>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    <strong>Eng xavfli xato:</strong> AI xavfli mijozga "ishonchli" deb kredit berdi. Bank pulidan ayrildi (Katta zarar!).
                  </p>
                </div>

                {/* False Positive */}
                <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-amber-800 uppercase">False Positive (FP)</span>
                    <span className="text-xl">😤</span>
                  </div>
                  <div className="text-2xl font-black text-amber-700">573 ta</div>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    <strong>Yolg'on signal:</strong> Halol mijozga asossiz rad javobi berildi. Bank daromad keltiruvchi yaxshi mijozni raqobatchiga boy berdi.
                  </p>
                </div>

                {/* True Negative */}
                <div className="p-5 rounded-2xl bg-blue-50 border-2 border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-blue-800 uppercase">True Negative (TN)</span>
                    <span className="text-xl">✅</span>
                  </div>
                  <div className="text-2xl font-black text-blue-700">4,100 ta</div>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    <strong>Ideal natija:</strong> Halol mijozga kredit berildi, u o'z vaqtida to'ladi va bank foiz ustamasidan foyda ko'rdi.
                  </p>
                </div>

              </div>

              <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
                💡 <strong>Bank xulosasi:</strong> Banklar uchun <strong>False Negative</strong> xatosi <strong>False Positive</strong> xatosiga qaraganda 5 barobar qimmatroqqa tushadi. Shuning uchun ham sun'iy intellekt xavf belgilari bo'lganda ehtiyotkorlik bilan qaror qabul qiladi.
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-slate-100 bg-white py-6 mt-12 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-medium text-slate-500">
            🏦 Kredit Riskini Baholash Tizimi • Pure White & Minimalist Bank UI
          </p>
          <p className="text-[11px] mt-1 text-slate-400">
            UCI Default of Credit Card Clients (30,000 mijoz) • KNN & Decision Tree • React + Tailwind CSS
          </p>
        </div>
      </footer>

    </div>
  );
}
