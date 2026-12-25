import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Bot, 
  UserX, 
  WifiOff, 
  Cpu, 
  ArrowRight, 
  Layers, 
  Calculator, 
  Filter, 
  BarChart2, 
  Pin, 
  CheckCircle, 
  AlertTriangle, 
  ShieldAlert, 
  Brain, 
  Lock, 
  Search, 
  Wand2, 
  RotateCcw, 
  Volume2, 
  Table, 
  Maximize2, 
  Calendar, 
  DollarSign, 
  Check, 
  AlertCircle, 
  Code2, 
  Copy, 
  Lightbulb, 
  ChevronLeft, 
  ChevronRight, 
  Target, 
  HelpCircle, 
  Play, 
  CheckCircle2, 
  CheckCheck, 
  Database, 
  BookOpen, 
  FlaskConical, 
  Code 
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Audio synthesis helper
const playSound = (type) => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'click') {
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.08);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'scan') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(880, now + 0.45);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
      osc.start(now);
      osc.stop(now + 0.5);
    } else if (type === 'success') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      osc.frequency.setValueAtTime(783.99, now + 0.2);
      osc.frequency.setValueAtTime(1046.50, now + 0.3);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
      osc.start(now);
      osc.stop(now + 0.6);
    } else if (type === 'error') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.setValueAtTime(140, now + 0.15);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    }
  } catch (e) {
    // Audio Context might be blocked
  }
};

const triggerConfetti = () => {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#2563eb', '#10b981', '#7c3aed', '#ff4d4f', '#f59e0b']
  });
};

const initialRealEstateData = [
  { id: 101, address: "Toshkent, Chilonzor 19-mavze", area: 120, year: 2015, price: 120000 },
  { id: 102, address: "Toshkent, Yunusobod 4-mavze", area: null, year: 2018, price: 160000 },
  { id: 103, address: "Toshkent, Mirzo Ulug'bek", area: 85, year: null, price: 95000 },
  { id: 104, address: "Toshkent, Mirobod (Novostroyka)", area: 210, year: 2020, price: null },
  { id: 105, address: "Toshkent, Yakkasaroy", area: 150, year: 2012, price: 140000 },
  { id: 106, address: "Toshkent, Yashnobod", area: null, year: 2015, price: 110000 },
];

const calculateColumnStats = (data, strategy, constantVal = 0) => {
  const getValidNumbers = (key) => data.map(d => d[key]).filter(v => v !== null && !isNaN(v));

  const calcForArray = (arr, isYear = false) => {
    if (!arr.length) return 0;
    if (strategy === 'constant') return constantVal;
    if (strategy === 'mean') {
      const sum = arr.reduce((a, b) => a + b, 0);
      const meanVal = sum / arr.length;
      return isYear ? Math.round(meanVal) : Math.round(meanVal * 10) / 10;
    }
    if (strategy === 'median') {
      const sorted = [...arr].sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    }
    if (strategy === 'most_frequent') {
      const counts = {};
      let maxCount = 0;
      let mostFreq = arr[0];
      arr.forEach(num => {
        counts[num] = (counts[num] || 0) + 1;
        if (counts[num] > maxCount) {
          maxCount = counts[num];
          mostFreq = num;
        }
      });
      return mostFreq;
    }
    return 0;
  };

  return {
    area: calcForArray(getValidNumbers('area')),
    year: calcForArray(getValidNumbers('year'), true),
    price: calcForArray(getValidNumbers('price'))
  };
};

export default function App() {
  const [activeTab, setActiveTab] = useState('theory');

  // Theory Tab state
  const [selectedStrategy, setSelectedStrategy] = useState('median');

  // Practice Tab state
  const [practiceData, setPracticeData] = useState(initialRealEstateData);
  const [strategy, setStrategy] = useState('mean');
  const [constantVal, setConstantVal] = useState(0);
  const [step, setStep] = useState('idle'); // 'idle' | 'fitted' | 'transformed'
  const [isScanning, setIsScanning] = useState(false);
  const [statistics, setStatistics] = useState(null);
  const [activeNarration, setActiveNarration] = useState("Boshlash uchun '1-qadam: .fit()' tugmasini bosing.");

  // Code Explorer Tab state
  const [activeLine, setActiveLine] = useState(2);
  const [copied, setCopied] = useState(false);

  // Challenge Tab state
  const [slot1, setSlot1] = useState('');
  const [slot2, setSlot2] = useState('');
  const [slot3, setSlot3] = useState('');
  const [slot4, setSlot4] = useState('');
  const [challengeStatus, setChallengeStatus] = useState('idle');
  const [challengeFeedback, setChallengeFeedback] = useState('');
  const [activeHintIndex, setActiveHintIndex] = useState(0);
  const [showHints, setShowHints] = useState(false);

  const currentStats = useMemo(() => {
    return calculateColumnStats(practiceData, strategy, constantVal);
  }, [practiceData, strategy, constantVal]);

  const handleFit = () => {
    playSound('scan');
    setIsScanning(true);
    setActiveNarration("Laser skaneri ishga tushdi: Robot har bir ustunning statistik qonuniyatini (.statistics_) hisoblamoqda...");

    setTimeout(() => {
      setIsScanning(false);
      setStatistics(currentStats);
      setStep('fitted');
      playSound('success');
      setActiveNarration(
        `O'rganish yakunlandi! Ustunlar bo'yicha imputer.statistics_ xotiraga olindi: ` +
        `Maydon = ${currentStats.area} kv.m, Yil = ${currentStats.year}, Narx = $${currentStats.price?.toLocaleString()}. ` +
        `Endi '2-qadam: .transform()' tugmasini bosing.`
      );
    }, 1200);
  };

  const handleTransform = () => {
    playSound('success');
    triggerConfetti();
    setStep('transformed');

    const updated = practiceData.map(row => ({
      ...row,
      area: row.area === null ? statistics.area : row.area,
      year: row.year === null ? statistics.year : row.year,
      price: row.price === null ? statistics.price : row.price,
    }));

    setPracticeData(updated);
    setActiveNarration(
      "Qoyilmaqom! Barcha qizil NaN kataklari Emerald Green rangda o'rganilgan qiymatlar bilan to'ldirildi. " +
      "Jadval ML modelini o'qitishga 100% tayyor holatga keldi!"
    );
  };

  const handleResetPractice = () => {
    playSound('click');
    setPracticeData(initialRealEstateData);
    setStep('idle');
    setStatistics(null);
    setIsScanning(false);
    setActiveNarration("Jadval dastlabki holatga qaytarildi. Boshqa strategiyani tanlab ko'ring!");
  };

  const strategyExplanations = {
    mean: {
      title: "Mean (O'rtacha arifmetik)",
      formula: "(10 + 20 + 100) / 3 = 43.33",
      filledValue: "43.33",
      badge: "Og'ishga sezgir ⚠️",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-300",
      whyText: "Barcha sonlar yig'ilib, soniga bo'linadi. Lekin qarang: 43.33 soni 10 va 20 dan ancha uzoq! 100 kabi g'ayritabiiy katta qiymat (Outlier) natijani sun'iy ravishda yuqoriga surib yubordi.",
      pros: "Normal taqsimlangan (keskin og'ishlarsiz) toza ma'lumotlar uchun yaxshi.",
      cons: "Ekstremal outlier (masalan juda qimmat saroy narxi) bo'lsa butun ustunni buzadi."
    },
    median: {
      title: "Median (Mediana - O'rtadagi qiymat)",
      formula: "O'sish tartibi: [10, 20, 100] -> O'rtadagi: 20",
      filledValue: "20",
      badge: "Eng xavfsiz & Mustahkam ⭐",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      whyText: "Sonlar avval tartiblanadi, so'ng qoq o'rtadagi qiymat olinadi. 100 qanchalik katta bo'lmasin, o'rtadagi 20 ga ta'sir qilolmaydi! Shuning uchun narxlar va oyliklar uchun Mediana - 1-raqamli tanlov.",
      pros: "Outlier'larga va anomal ko'rsatkichlarga o'ta chidamli (Robust).",
      cons: "Faqat raqamli (sonli) ustunlarda ishlaydi."
    },
    most_frequent: {
      title: "Most Frequent (Moda - Eng ko'p uchragan)",
      formula: "[10, 20, 20, null] -> Eng ko'p: 20",
      filledValue: "20 (yoki matn)",
      badge: "Kategoriyalar uchun 🏷️",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-300",
      whyText: "Ustunda eng ko'p takrorlangan qiymatni topib qo'yadi. Agar 'Shahar', 'Viloyat' yoki 'Xonalar soni' kabi matnli va diskret ustunlar bo'lsa, bu yagona tabiiy tanlovdir.",
      pros: "Ham sonli, ham matnli (String/Categorical) ustunlarda ishlaydi.",
      cons: "Agar barcha qiymatlar faqat 1 martadan uchrasa, ma'no yo'qotadi."
    },
    constant: {
      title: "Constant (O'zgarmas maxsus qiymat)",
      formula: "Belgilangan maxsus son yoki matn (masalan: 0 yoki 'Noma'lum')",
      filledValue: "0 / 'Noma'lum'",
      badge: "Aniq nazorat 🎯",
      badgeColor: "bg-purple-100 text-purple-800 border-purple-300",
      whyText: "Siz o'zingiz aniq ko'rsatgan qiymat (`fill_value`) bilan to'ldiradi. Masalan: kredit qarzi bo'sh bo'lsa, uni 0 deb olish yoki yo'qotilgan ma'lumotni alohida belgilash uchun.",
      pros: "To'liq nazorat sizda, hech qanday matematik taxminsiz aniq qiymat qo'yiladi.",
      cons: "Model bu 0 qiymatini real ko'rsatkich deb o'ylab xato o'rganishi mumkin."
    }
  };

  const codeLines = [
    {
      num: 1,
      code: "import pandas as pd",
      comment: "# Ma'lumotlar bilan ishlash uchun",
      title: "Pandas kutubxonasini chaqirish",
      body: "Jadvalli ma'lumotlar (DataFrames) bilan ishlash uchun eng asosiy vosita.",
      tip: "pd qisqartmasi butun dunyo bo'yicha standart qabul qilingan."
    },
    {
      num: 2,
      code: "import numpy as np",
      comment: "# NaN (bo'sh qiymat) larni ifodalash uchun",
      title: "NumPy va NaN tushunchasi",
      body: "NumPy massivlar va matematik amallar uchun kerak. np.nan — sonli ustunlarda 'qiymat mavjud emas' degan belgini yaratadi.",
      tip: "Python'ning oddiy 'None' qiymatidan farqli o'laroq, np.nan float turiga mansub bo'lib, tezkor C-darajasida hisoblanadi."
    },
    {
      num: 3,
      code: "from sklearn.impute import SimpleImputer",
      comment: "# Scikit-Learn tozalovchi roboti",
      title: "SimpleImputer klassini import qilish",
      body: "Scikit-Learn kutubxonasining 'impute' modulida joylashgan. Barcha ustunlardagi bo'shliqlarni bitta buyruq bilan to'ldirishga javob beradi.",
      tip: "KNNImputer yoki IterativeImputer kabi murakkabroq turlari ham bor, lekin SimpleImputer eng tez va ommabop hisoblanadi."
    },
    {
      num: 4,
      code: "imputer = SimpleImputer(strategy='median')",
      comment: "# Strategiyani sozlash ('mean', 'median', 'most_frequent', 'constant')",
      title: "Imputer obyektini yaratish & Strategiya tanlash",
      body: "Biz bu yerda robotga: 'Agar bo'shliq ko'rsang, ustundagi sonlarning medianasini hisoblab qo'y' deb ko'rsatma berayapmiz.",
      tip: "Nega median? Chunki narxlar, maydon yoki maoshlarda keskin g'alati katta outlier qiymatlar bo'lsa ham median o'zgarib ketmaydi."
    },
    {
      num: 5,
      code: "X_train_imputed = imputer.fit_transform(X_train)",
      comment: "# Train: O'rganish (fit) va To'ldirish (transform) bitta qadamda!",
      title: "fit_transform() — O'rganish va To'ldirish",
      body: "Ushbu buyruq 2 ta ishni bajaradi: 1) Har bir ustunning medianasini hisoblab xotiraga oladi (.fit()); 2) Barcha NaN kataklarni shu sonlar bilan to'ldiradi (.transform()).",
      tip: "DIQQAT: Ushbu funksiya natija sifatida Pandas DataFrame emas, balki NumPy 2D massiv (Array) qaytaradi!"
    },
    {
      num: 6,
      code: "print(\"O'rganilgan parametrlar:\", imputer.statistics_)",
      comment: "# Robot o'rgangan har bir ustun qiymatlari",
      title: "imputer.statistics_ nima?",
      body: "fit() bajarilgandan so'ng, robot har bir ustun bo'yicha hisoblagan sonlarni (masalan: [141.25, 2016, 126250]) .statistics_ atributida saqlaydi.",
      tip: "Scikit-Learn konventsiyasiga ko'ra, o'rganilgan barcha parametrlar oxirida pastki chiziqcha '_' belgisi bo'ladi (masalan: statistics_, coef_)."
    },
    {
      num: 7,
      code: "X_test_imputed = imputer.transform(X_test)",
      comment: "# Test to'plam: FAQAT .transform()! (Data Leakage xavfi yo'q)",
      title: "Test to'plamda FAQAT .transform() ishlatiladi!",
      body: "Hech qachon test to'plamda .fit_transform() ishlatmang! Test to'plamdagi bo'shliqlar ham Train to'plamdan o'rganilgan imputer.statistics_ qiymatlari bilan to'ldirilishi shart.",
      tip: "Agar test to'plamdan ham yangi median hisoblasangiz, model haqiqiy hayotdagi yangi mijozlar ma'lumotiga moslasha olmay qoladi (Data Leakage)."
    },
    {
      num: 8,
      code: "X_train_df = pd.DataFrame(X_train_imputed, columns=X_train.columns)",
      comment: "# NumPy massivini chiroyli Pandas jadvaliga qaytarish",
      title: "NumPy -> Pandas DataFrame ga o'tkazish",
      body: "SimpleImputer ustunlar nomini (ustun sarlavhalarini) tashlab yuboradi va oddiy raqamlar matritsasi qaytaradi. Biz columns=X_train.columns yordamida sarlavhalarni qaytarib qo'yamiz.",
      tip: "Scikit-Learn 1.2+ versiyalarida imputer.set_output(transform='pandas') buyrug'ini bersangiz, avtomatik DataFrame qaytaradi!"
    }
  ];

  const fullPythonCode = codeLines.map(l => `${l.code}  ${l.comment}`).join('\n');

  const handleCopyCode = () => {
    playSound('click');
    navigator.clipboard.writeText(fullPythonCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const selectedLineData = codeLines.find(l => l.num === activeLine) || codeLines[0];

  const hints = [
    "1-Maslahat: Scikit-learn'da yetishmayotgan ma'lumotlarni to'ldiruvchi klass nomi nima? (Simple...)",
    "2-Maslahat: Tibbiy tahlillarda anomal qon bosimi yoki xolesterin bo'lishi mumkin. Outlier'larga eng chidamli strategiya 'mean' emas, balki 'median'!",
    "3-Maslahat: Data Leakage xavfidan saqlaning! Train to'plamida fit_transform() chaqiriladi, Test to'plamida esa HECH QACHON fit qilinmaydi, FAQAT transform()!"
  ];

  const cleanedMedicalTrain = [
    { patient: "Bemor #1", age: 45, bp: 120, chol: 210 },
    { patient: "Bemor #2", age: 52, bp: 125, chol: 240 },
    { patient: "Bemor #3", age: 38, bp: 130, chol: 210 },
    { patient: "Bemor #4", age: 60, bp: 140, chol: 190 },
  ];

  const cleanedMedicalTest = [
    { patient: "Bemor #5 (Test)", age: 48, bp: 125, chol: 220 },
    { patient: "Bemor #6 (Test)", age: 55, bp: 125, chol: 210 },
  ];

  const handleRunCode = () => {
    if (!slot1 || !slot2 || !slot3 || !slot4) {
      playSound('error');
      setChallengeStatus('error');
      setChallengeFeedback("Iltimos, avval barcha bo'shliqlarni to'ldiring!");
      return;
    }

    if (slot1 !== 'SimpleImputer') {
      playSound('error');
      setChallengeStatus('error');
      setChallengeFeedback("1-Bo'shliq xato: Scikit-learn'da yetishmayotgan ma'lumotlarni to'ldiruvchi to'g'ri klass — SimpleImputer.");
      return;
    }

    if (slot2 !== 'median') {
      playSound('error');
      setChallengeStatus('error');
      setChallengeFeedback(
        "2-Bo'shliq xato: Tibbiyot ma'lumotlarida keskin ekstremal ko'rsatkichlar (Outlier) ko'p bo'ladi. " +
        "Shuning uchun 'mean' emas, balki eng xavfsiz strategiya bo'lgan 'median' tanlanishi lozim!"
      );
      return;
    }

    if (slot3 !== 'fit_transform') {
      playSound('error');
      setChallengeStatus('error');
      setChallengeFeedback("3-Bo'shliq xato: X_train to'plamini ham o'rganish, ham to'ldirish uchun bitta qadamda .fit_transform() metodi ishlatiladi.");
      return;
    }

    if (slot4 === 'fit_transform') {
      playSound('error');
      setChallengeStatus('error');
      setChallengeFeedback(
        "🚨 JIDDIY XATO: DATA LEAKAGE! Siz test to'plamiga (X_test) .fit_transform() qo'lladingiz! " +
        "Test to'plamida HECH QACHON .fit qilinmaydi! Chunki model kelajakdagi test ma'lumotlarini oldindan o'rganib olmasligi kerak. " +
        "Test to'plam uchun FAQAT .transform() metodini ishlating!"
      );
      return;
    }

    if (slot4 !== 'transform') {
      playSound('error');
      setChallengeStatus('error');
      setChallengeFeedback("4-Bo'shliq xato: X_test to'plamini to'ldirish uchun FAQAT .transform() metodidan foydalaning.");
      return;
    }

    playSound('success');
    triggerConfetti();
    setChallengeStatus('success');
    setChallengeFeedback(
      "🎉 MUKAMMAL NATIJA! Siz kodni 100% to'g'ri yozdingiz! SimpleImputer'ni median strategiyasi bilan sozlab, " +
      "X_train'da fit_transform, X_test'da esa qat'iy ravishda faqat transform ishlatib Data Leakage xavfining oldini oldingiz!"
    );
  };

  const handleResetChallenge = () => {
    playSound('click');
    setSlot1('');
    setSlot2('');
    setSlot3('');
    setSlot4('');
    setChallengeStatus('idle');
    setChallengeFeedback('');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 pb-20">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-electric-600 via-purple-500 to-emerald-400 p-0.5 shadow-md shadow-blue-500/20">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-tr from-electric-600 to-purple-600 text-lg">
                  AI
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl tracking-tight text-slate-900">AIGrow</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-electric-600 border border-blue-200">
                  ML Moduli #04
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Missing Data & SimpleImputer Interaktiv Darsligi
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>O'zbekcha darslik</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-purple-600 uppercase tracking-wider mb-2">
            <span>Mashinali O'rganish (Machine Learning)</span>
            <span>•</span>
            <span>Ma'lumotlarni Oldindan Qayta Ishlash (Data Preprocessing)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Missing Data & SimpleImputer
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-3xl">
            Jadvallardagi bo'sh kataklar (<code className="text-coral-500 font-bold bg-red-50 px-1.5 py-0.5 rounded border border-red-200">NaN</code>) bilan professional ishlash, 4 xil to'ldirish strategiyasi va Data Leakage xatosidan saqlanish usuli.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 p-1.5 bg-slate-100/90 rounded-2xl mb-8 overflow-x-auto border border-slate-200/80">
          {[
            { id: 'theory', label: "1. Nazariya (O'qib tushunish)", icon: BookOpen },
            { id: 'practice', label: "2. Amaliyot (Interaktiv)", icon: FlaskConical },
            { id: 'code', label: "3. Kodni ko'rish (Explorer)", icon: Code },
            { id: 'challenge', label: "4. Kod yozish (Mashq)", icon: Sparkles },
          ].map(tab => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  playSound('click');
                  setActiveTab(tab.id);
                }}
                className={`flex-1 min-w-[200px] px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2.5 relative ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-md shadow-slate-200/70 border border-slate-200/60'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                <IconComponent size={18} className={isActive ? 'text-purple-600' : 'text-slate-400'} />
                <span>{tab.label}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>}
              </button>
            );
          })}
        </div>

        {/* TAB 1: THEORY */}
        {activeTab === 'theory' && (
          <div className="space-y-10 animate-fade-in">
            <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border border-slate-200/80 rounded-3xl p-8 shadow-sm relative overflow-hidden">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100/80 text-electric-600 text-xs font-bold tracking-wide uppercase mb-4">
                  <Sparkles size={14} className="text-electric-500" />
                  Real Dunyo Muammosi & Yechim
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-snug mb-3">
                  Nega ma'lumotlar yetishmaydi va uni nega darhol to'ldirish shart?
                </h2>
                <p className="text-slate-600 text-base leading-relaxed mb-6">
                  Tasavvur qiling, siz ko'chmas mulk agentligisiz. Har bir uy uchun <strong className="text-slate-800">Maydoni</strong>, <strong className="text-slate-800">Qurilgan yili</strong> va <strong className="text-slate-800">Narxi</strong> yozilgan jadval bor. 
                  Lekin ba'zi uylarning yili yoki narxi yozilmagan (<span className="px-2 py-0.5 rounded font-mono font-bold bg-red-50 text-coral-500 border border-red-200">NaN</span> - Not a Number).
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-100">
                      <UserX size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">Egasi aytmagan</h4>
                      <p className="text-xs text-slate-500 mt-1">Sotuvchi uyining qurilgan yilini eslolmagan yoki narxini sir tutgan.</p>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-red-50 text-coral-500 flex items-center justify-center shrink-0 border border-red-100">
                      <WifiOff size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">Texnik nosozlik</h4>
                      <p className="text-xs text-slate-500 mt-1">Ma'lumotlar bazasiga yozilishda sensor yoki internet uzilib qolgan.</p>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-electric-600 flex items-center justify-center shrink-0 border border-blue-100">
                      <Cpu size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">ML Modellari Yig'laydi</h4>
                      <p className="text-xs text-slate-500 mt-1">Scikit-Learn modellari bitta <code className="text-coral-500 font-bold">NaN</code> ko'rsa ham darhol to'xtaydi!</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/90 backdrop-blur border border-blue-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-electric-500 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
                      <Bot size={26} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">
                        SimpleImputer — Sizning AI Tozalovchi Robotingiz!
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5">
                        50 ta ustunga bittalab <code className="text-slate-800 font-mono font-bold bg-slate-100 px-1 py-0.5 rounded">df.fillna()</code> yozib o'tirmaysiz. Robot hammasini 2 qadamda bajaradi!
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('practice')}
                    className="px-5 py-2.5 rounded-xl bg-electric-600 hover:bg-electric-700 text-white font-semibold text-sm transition-all duration-200 flex items-center gap-2 shadow-md shrink-0"
                  >
                    <span>Amaliyotga o'tish</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Strategy Cards */}
            <div>
              <div className="mb-4">
                <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <Layers className="text-purple-600" size={22} />
                  4 Ta Strategiya: Qaysi biri qachon ishlatiladi?
                </h3>
                <p className="text-sm text-slate-500">
                  Pastdagi kartalardan birini bosing va <code className="font-mono text-purple-700 font-bold">[10, 20, NaN, 100]</code> qanday to'lishini jonli ko'ring!
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {[
                  { key: 'mean', label: "1. Mean (O'rtacha)", icon: Calculator, sub: "Matematik o'rtacha" },
                  { key: 'median', label: "2. Median (Mediana)", icon: Filter, sub: "Outlier'larga chidamli" },
                  { key: 'most_frequent', label: "3. Most Frequent (Moda)", icon: BarChart2, sub: "Kategoriya & Matnlar" },
                  { key: 'constant', label: "4. Constant (O'zgarmas)", icon: Pin, sub: "Faqat siz aytgan qiymat" },
                ].map(item => {
                  const IconComp = item.icon;
                  const isSelected = selectedStrategy === item.key;
                  return (
                    <button
                      key={item.key}
                      onClick={() => {
                        playSound('click');
                        setSelectedStrategy(item.key);
                      }}
                      className={`p-5 rounded-2xl text-left transition-all duration-200 border-2 relative overflow-hidden group ${
                        isSelected 
                          ? 'border-purple-600 bg-purple-50/50 shadow-lg shadow-purple-500/10' 
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                          isSelected ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-600 group-hover:bg-purple-100 group-hover:text-purple-600'
                        }`}>
                          <IconComp size={18} />
                        </div>
                        <span className={`text-xs font-bold uppercase tracking-wider ${isSelected ? 'text-purple-600' : 'text-slate-400'}`}>
                          {item.key}
                        </span>
                      </div>
                      <div className="font-bold text-slate-900 text-base">{item.label}</div>
                      <div className="text-xs text-slate-500 mt-1">{item.sub}</div>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Strategy Demo */}
              {(() => {
                const current = strategyExplanations[selectedStrategy];
                return (
                  <div className="bg-white border-2 border-purple-100 rounded-3xl p-6 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-3">
                        <span className="w-3 h-3 rounded-full bg-purple-600"></span>
                        <h4 className="text-lg font-bold text-slate-900">{current.title}</h4>
                      </div>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${current.badgeColor}`}>
                        {current.badge}
                      </span>
                    </div>

                    <div className="my-6">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Jonli To'ldirish Misoli:
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center bg-slate-50 border border-slate-200 rounded-2xl p-2 gap-2">
                          <span className="text-xs font-bold text-slate-400 px-2 font-mono">Input:</span>
                          <span className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-mono font-bold text-slate-800 shadow-sm">10</span>
                          <span className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-mono font-bold text-slate-800 shadow-sm">20</span>
                          
                          <div className="relative group">
                            <span className="w-14 h-12 rounded-xl bg-red-50 border-2 border-coral-500 flex items-center justify-center font-mono font-bold text-coral-500 shadow-sm animate-pulse">
                              NaN
                            </span>
                          </div>

                          <div className="relative group">
                            <span className="w-12 h-12 rounded-xl bg-amber-50 border-2 border-amber-400 flex items-center justify-center font-mono font-bold text-amber-700 shadow-sm">
                              100
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-center text-slate-400 font-bold">
                          <ArrowRight size={24} className="text-purple-600" />
                        </div>

                        <div className="flex items-center bg-emerald-50/50 border border-emerald-200 rounded-2xl p-2 gap-2">
                          <span className="text-xs font-bold text-emerald-700 px-2 font-mono">To'ldirildi:</span>
                          <span className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-mono font-bold text-slate-800 shadow-sm">10</span>
                          <span className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-mono font-bold text-slate-800 shadow-sm">20</span>
                          
                          <div className="relative">
                            <span className="w-16 h-12 rounded-xl bg-emerald-500 text-white border-2 border-emerald-600 flex items-center justify-center font-mono font-bold shadow-lg transform scale-105 transition-transform">
                              {current.filledValue}
                            </span>
                          </div>

                          <span className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-mono font-bold text-slate-800 shadow-sm">100</span>
                        </div>
                      </div>

                      <div className="mt-4 font-mono text-xs bg-slate-900 text-emerald-400 p-3 rounded-xl inline-block shadow-inner">
                        {current.formula}
                      </div>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed mb-4">
                      {current.whyText}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                        <span className="font-bold text-emerald-800 flex items-center gap-1.5 mb-1">
                          <CheckCircle size={14} /> Afzalligi:
                        </span>
                        <p className="text-emerald-700">{current.pros}</p>
                      </div>
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                        <span className="font-bold text-amber-800 flex items-center gap-1.5 mb-1">
                          <AlertTriangle size={14} /> Cheklovi:
                        </span>
                        <p className="text-amber-700">{current.cons}</p>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Data Leakage Banner */}
            <div className="bg-gradient-to-r from-purple-900 to-indigo-950 text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <div className="lg:w-7/12">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-coral-500 text-xs font-bold tracking-wide uppercase mb-3 border border-red-500/30">
                    <ShieldAlert size={14} />
                    Oltin Qoida & Eng Katta Xato
                  </div>
                  <h3 className="text-2xl font-black text-white tracking-tight mb-2">
                    Data Leakage (Ma'lumotlar sizib chiqishi) — Nima uchun Test to'plam qulflanadi?
                  </h3>
                  <p className="text-purple-200 text-sm leading-relaxed mb-4">
                    Machine Learning'da agar siz <code className="text-red-400 font-mono font-bold bg-white/10 px-1 py-0.5 rounded">X_test</code> to'plamida <code className="text-red-400 font-mono font-bold bg-white/10 px-1 py-0.5 rounded">.fit()</code> qilsangiz, model test savollarini oldindan "ko'rib oladi".
                  </p>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">✓</span>
                      <span className="text-slate-200 font-mono">
                        <strong>X_train</strong>: <span className="text-emerald-400 font-bold">imputer.fit_transform(X_train)</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">✓</span>
                      <span className="text-slate-200 font-mono">
                        <strong>X_test</strong>: <span className="text-electric-400 font-bold">imputer.transform(X_test)</span> (Faqat to'ldiradi!)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:w-5/12 w-full flex flex-col gap-3">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">Mashg'ulot (X_train)</span>
                      <span className="font-mono text-sm text-white font-bold">.fit_transform()</span>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                      <Brain size={20} />
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md border border-red-400/40 p-4 rounded-2xl flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-red-400 uppercase tracking-wider block">
                        Sinov (X_test) — Qat'iy Qulf! 
                      </span>
                      <span className="font-mono text-sm text-white font-bold">faqat .transform()</span>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-red-500/30 text-red-300 flex items-center justify-center border border-red-500/50">
                      <Lock size={20} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRACTICE */}
        {activeTab === 'practice' && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                    Imputation Strategiyasini tanlang:
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { id: 'mean', label: "Mean (O'rtacha)", icon: Calculator },
                      { id: 'median', label: "Median (Mediana)", icon: Filter },
                      { id: 'most_frequent', label: "Most Frequent (Moda)", icon: BarChart2 },
                      { id: 'constant', label: "Constant (O'zgarmas)", icon: Pin },
                    ].map(item => {
                      const IconComp = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            playSound('click');
                            setStrategy(item.id);
                            if (step !== 'idle') handleResetPractice();
                          }}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-2 border ${
                            strategy === item.id 
                              ? 'bg-purple-600 text-white border-purple-700 shadow-md' 
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <IconComp size={14} />
                          {item.label}
                        </button>
                      );
                    })}

                    {strategy === 'constant' && (
                      <div className="flex items-center gap-2 ml-2">
                        <span className="text-xs font-bold text-slate-500">Qiymat:</span>
                        <input 
                          type="number" 
                          value={constantVal} 
                          onChange={(e) => setConstantVal(Number(e.target.value))}
                          className="w-24 px-3 py-1.5 rounded-lg border border-slate-300 font-mono text-xs font-bold"
                          placeholder="0"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleFit}
                    disabled={step !== 'idle' || isScanning}
                    className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all duration-200 flex items-center gap-2.5 shadow-md ${
                      step === 'idle' && !isScanning
                        ? 'bg-electric-600 hover:bg-electric-700 text-white cursor-pointer'
                        : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                    }`}
                  >
                    <Search size={18} />
                    <span>1-qadam: .fit() (O'rganish)</span>
                  </button>

                  <button
                    onClick={handleTransform}
                    disabled={step !== 'fitted'}
                    className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all duration-200 flex items-center gap-2.5 shadow-md ${
                      step === 'fitted'
                        ? 'bg-emerald-500 hover:bg-emerald-600 text-white cursor-pointer'
                        : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                    }`}
                  >
                    <Wand2 size={18} />
                    <span>2-qadam: .transform() (To'ldirish)</span>
                  </button>

                  <button
                    onClick={handleResetPractice}
                    className="px-4 py-3 rounded-2xl font-bold text-sm bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-2"
                  >
                    <RotateCcw size={16} />
                    <span>Qayta boshlash</span>
                  </button>
                </div>
              </div>

              <div className="mt-5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Volume2 size={18} />
                </div>
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-600 block">
                    AI O'qituvchi Izohi:
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5">
                    {activeNarration}
                  </p>
                </div>
              </div>
            </div>

            {/* DataFrame Table */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm relative overflow-hidden">
              {isScanning && (
                <div 
                  className="laser-line"
                  style={{
                    animation: 'laserSweep 1.2s ease-in-out infinite'
                  }}
                />
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-electric-600 flex items-center justify-center border border-blue-100">
                    <Table size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Ko'chmas mulk jadvali (Real Estate DataFrame)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Hajmi: 6 qator x 4 ustun. Qizil kataklar — yetishmayotgan qiymatlar (<code className="text-coral-500 font-bold">NaN</code>).
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">Holat:</span>
                  {step === 'idle' && (
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                      Xom ma'lumot (Raw NaN)
                    </span>
                  )}
                  {step === 'fitted' && (
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-100 text-electric-700 border border-blue-300">
                      ⚡ .fit() o'rganildi
                    </span>
                  )}
                  {step === 'transformed' && (
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-300">
                      ✓ .transform() to'ldirildi
                    </span>
                  )}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/70">
                      <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-500">Xonadon ID</th>
                      <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-500">Manzil</th>
                      <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-700 relative">
                        <div className="flex items-center gap-1.5">
                          <Maximize2 size={14} className="text-electric-500" />
                          <span>Maydoni (kv.m)</span>
                        </div>
                        {statistics && (
                          <div className="absolute -top-7 left-4 px-2.5 py-1 rounded-lg bg-electric-600 text-white text-[11px] font-mono font-bold shadow-lg border border-blue-400 whitespace-nowrap z-10">
                            statistics_: {statistics.area} kv.m
                          </div>
                        )}
                      </th>
                      <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-700 relative">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={14} className="text-electric-500" />
                          <span>Qurilgan yili</span>
                        </div>
                        {statistics && (
                          <div className="absolute -top-7 left-4 px-2.5 py-1 rounded-lg bg-electric-600 text-white text-[11px] font-mono font-bold shadow-lg border border-blue-400 whitespace-nowrap z-10">
                            statistics_: {statistics.year}
                          </div>
                        )}
                      </th>
                      <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-700 relative">
                        <div className="flex items-center gap-1.5">
                          <DollarSign size={14} className="text-electric-500" />
                          <span>Narxi ($)</span>
                        </div>
                        {statistics && (
                          <div className="absolute -top-7 left-4 px-2.5 py-1 rounded-lg bg-electric-600 text-white text-[11px] font-mono font-bold shadow-lg border border-blue-400 whitespace-nowrap z-10">
                            statistics_: ${statistics.price?.toLocaleString()}
                          </div>
                        )}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-800">
                    {practiceData.map((row, idx) => {
                      const original = initialRealEstateData[idx];
                      const areaWasNull = original.area === null;
                      const yearWasNull = original.year === null;
                      const priceWasNull = original.price === null;

                      return (
                        <tr key={row.id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-3.5 px-4 font-mono text-xs text-slate-500 font-bold">#{row.id}</td>
                          <td className="py-3.5 px-4 text-xs text-slate-600">{row.address}</td>
                          <td className="py-3.5 px-4 font-mono">
                            {areaWasNull ? (
                              step === 'transformed' ? (
                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-500 text-white font-bold">
                                  <Check size={14} /> {row.area} kv.m
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-red-50 text-coral-500 border border-red-300 font-bold animate-pulse">
                                  <AlertCircle size={14} /> NaN
                                </span>
                              )
                            ) : (
                              <span>{row.area} kv.m</span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 font-mono">
                            {yearWasNull ? (
                              step === 'transformed' ? (
                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-500 text-white font-bold">
                                  <Check size={14} /> {row.year}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-red-50 text-coral-500 border border-red-300 font-bold animate-pulse">
                                  <AlertCircle size={14} /> NaN
                                </span>
                              )
                            ) : (
                              <span>{row.year}</span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 font-mono">
                            {priceWasNull ? (
                              step === 'transformed' ? (
                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-500 text-white font-bold">
                                  <Check size={14} /> ${row.price?.toLocaleString()}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-red-50 text-coral-500 border border-red-300 font-bold animate-pulse">
                                  <AlertCircle size={14} /> NaN
                                </span>
                              )
                            ) : (
                              <span>${row.price?.toLocaleString()}</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CODE EXPLORER */}
        {activeTab === 'code' && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <Code2 className="text-purple-600" size={24} />
                  To'liq Python Kodi & Interaktiv Qatorma-qator Tushuntirish
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Har bir qator ustiga bosing — robot uning nima qilishini tushuntirib beradi.
                </p>
              </div>

              <button
                onClick={handleCopyCode}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs transition-colors flex items-center gap-2 shrink-0 shadow-sm"
              >
                {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                <span>{copied ? "Nusxalandi!" : "Kodni nusxalash"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 bg-slate-950 rounded-3xl p-5 shadow-2xl border border-slate-800 text-white font-mono text-xs overflow-hidden">
                <div className="flex items-center justify-between pb-4 mb-3 border-b border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-slate-400 text-[11px] ml-2 font-sans font-medium">clean_data.py</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 text-[11px] font-sans">
                    <span>Python 3.10</span>
                  </div>
                </div>

                <div className="space-y-1.5 overflow-x-auto py-2">
                  {codeLines.map((line) => {
                    const isActive = activeLine === line.num;
                    return (
                      <div
                        key={line.num}
                        onClick={() => {
                          playSound('click');
                          setActiveLine(line.num);
                        }}
                        className={`flex items-start gap-4 px-3 py-2 rounded-xl cursor-pointer transition-all duration-150 ${
                          isActive
                            ? 'bg-purple-950/80 border-l-4 border-purple-400 text-white shadow-lg'
                            : 'hover:bg-slate-900 text-slate-300'
                        }`}
                      >
                        <span className={`w-5 text-right font-mono text-[11px] shrink-0 select-none ${
                          isActive ? 'text-purple-400 font-bold' : 'text-slate-600'
                        }`}>
                          {line.num}
                        </span>
                        <div className="flex-1 whitespace-pre">
                          <span className="font-semibold text-slate-100">{line.code}</span>
                          <span className="text-slate-500 block text-[11px] mt-0.5">
                            {line.comment}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 bg-white border-2 border-purple-100 rounded-3xl p-6 shadow-sm sticky top-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-sm shrink-0 border border-purple-200">
                    {selectedLineData.num}-qator
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-600 block">
                      Qatorma-qator tahlil
                    </span>
                    <h4 className="font-extrabold text-slate-900 text-base leading-tight">
                      {selectedLineData.title}
                    </h4>
                  </div>
                </div>

                <div className="bg-slate-900 text-emerald-400 p-3 rounded-2xl font-mono text-xs mb-4 shadow-inner overflow-x-auto">
                  {selectedLineData.code}
                </div>

                <p className="text-sm text-slate-700 leading-relaxed mb-4">
                  {selectedLineData.body}
                </p>

                <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-purple-700 font-bold text-xs uppercase tracking-wider mb-1">
                    <Lightbulb size={16} className="text-purple-600" />
                    <span>Professional Maslahat (Pro Tip):</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {selectedLineData.tip}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100 text-xs">
                  <button
                    disabled={activeLine === 1}
                    onClick={() => {
                      playSound('click');
                      setActiveLine(prev => Math.max(1, prev - 1));
                    }}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 font-semibold"
                  >
                    <ChevronLeft size={14} /> Oldingi
                  </button>
                  <span className="text-slate-400 font-mono">
                    {activeLine} / {codeLines.length}
                  </span>
                  <button
                    disabled={activeLine === codeLines.length}
                    onClick={() => {
                      playSound('click');
                      setActiveLine(prev => Math.min(codeLines.length, prev + 1));
                    }}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 font-semibold"
                  >
                    Keyingi <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CHALLENGE */}
        {activeTab === 'challenge' && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-gradient-to-r from-purple-50 via-white to-blue-50 border border-purple-200/80 rounded-3xl p-6 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-600 text-xs font-bold tracking-wide uppercase mb-2">
                    <Target size={14} />
                    Amaliy Topshiriq (Code Challenge)
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                    Klinika AI Muhandisi: Tibbiy Ma'lumotlarni Tozalash
                  </h3>
                  <p className="text-slate-600 text-sm mt-1 max-w-3xl leading-relaxed">
                    Siz klinika bemorlarining tahlillarini tozalashingiz kerak. Jadvalda <code className="text-slate-800 font-bold">Yosh</code>, <code className="text-slate-800 font-bold">Qon_Bosimi</code> va <code className="text-slate-800 font-bold">Xolesterin</code> bor. 
                    Outlier'larga chidamli bo'lishi uchun <strong className="text-purple-700">median</strong> strategiyasini tanlang va <strong className="text-coral-500">Data Leakage</strong> xatosiga yo'l qo'ymang!
                  </p>
                </div>

                <button
                  onClick={() => {
                    playSound('click');
                    setShowHints(!showHints);
                  }}
                  className="px-4 py-2.5 rounded-2xl bg-white border-2 border-purple-200 hover:border-purple-500 text-purple-600 font-bold text-xs transition-all flex items-center gap-2 shadow-sm shrink-0"
                >
                  <HelpCircle size={16} />
                  <span>Maslahat va Yordam (?)</span>
                </button>
              </div>

              {showHints && (
                <div className="mt-4 pt-4 border-t border-purple-100 bg-white/80 p-4 rounded-2xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-purple-700 uppercase tracking-wider flex items-center gap-1.5">
                      <Lightbulb size={14} /> Bosqichma-bosqich yordam:
                    </span>
                    <div className="flex gap-1">
                      {[0, 1, 2].map(idx => (
                        <button
                          key={idx}
                          onClick={() => setActiveHintIndex(idx)}
                          className={`w-6 h-6 rounded-lg text-xs font-bold ${
                            activeHintIndex === idx ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 font-medium">
                    {hints[activeHintIndex]}
                  </p>
                </div>
              )}
            </div>

            <div className="bg-slate-950 rounded-3xl p-6 shadow-2xl border border-slate-800 text-white font-mono text-sm">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-slate-400 text-xs font-sans ml-2">medical_imputer_challenge.py</span>
                </div>
              </div>

              <div className="space-y-4 py-2 leading-relaxed">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-slate-500 select-none text-xs w-6">01</span>
                  <span className="text-purple-400 font-bold">from</span>
                  <span className="text-blue-300">sklearn.impute</span>
                  <span className="text-purple-400 font-bold">import</span>
                  <select
                    value={slot1}
                    onChange={(e) => {
                      playSound('click');
                      setSlot1(e.target.value);
                    }}
                    className={`bg-slate-900 border-2 rounded-xl px-3 py-1 font-mono text-xs font-bold ${
                      slot1 === 'SimpleImputer' ? 'border-emerald-500 text-emerald-400' : 'border-purple-500 text-purple-200'
                    }`}
                  >
                    <option value="">[1. Klassni tanlang]</option>
                    <option value="SimpleImputer">SimpleImputer</option>
                    <option value="DataImputer">DataImputer</option>
                    <option value="MissingFillRobot">MissingFillRobot</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-slate-500 select-none text-xs w-6">02</span>
                  <span className="text-slate-200">imputer =</span>
                  <span className="text-yellow-400 font-bold">SimpleImputer</span>
                  <span>(strategy=</span>
                  <select
                    value={slot2}
                    onChange={(e) => {
                      playSound('click');
                      setSlot2(e.target.value);
                    }}
                    className={`bg-slate-900 border-2 rounded-xl px-3 py-1 font-mono text-xs font-bold ${
                      slot2 === 'median' ? 'border-emerald-500 text-emerald-400' : 'border-purple-500 text-purple-200'
                    }`}
                  >
                    <option value="">[2. Strategiyani tanlang]</option>
                    <option value="mean">'mean'</option>
                    <option value="median">'median'</option>
                    <option value="most_frequent">'most_frequent'</option>
                    <option value="constant">'constant'</option>
                  </select>
                  <span>)</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-slate-500 select-none text-xs w-6">03</span>
                  <span className="text-slate-200">X_train_clean = imputer.</span>
                  <select
                    value={slot3}
                    onChange={(e) => {
                      playSound('click');
                      setSlot3(e.target.value);
                    }}
                    className={`bg-slate-900 border-2 rounded-xl px-3 py-1 font-mono text-xs font-bold ${
                      slot3 === 'fit_transform' ? 'border-emerald-500 text-emerald-400' : 'border-purple-500 text-purple-200'
                    }`}
                  >
                    <option value="">[3. Train metodini tanlang]</option>
                    <option value="fit_transform">fit_transform</option>
                    <option value="transform">transform</option>
                    <option value="fit">fit</option>
                  </select>
                  <span>(X_train)</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-slate-500 select-none text-xs w-6">04</span>
                  <span className="text-slate-200">X_test_clean = imputer.</span>
                  <select
                    value={slot4}
                    onChange={(e) => {
                      playSound('click');
                      setSlot4(e.target.value);
                    }}
                    className={`bg-slate-900 border-2 rounded-xl px-3 py-1 font-mono text-xs font-bold ${
                      slot4 === 'transform' ? 'border-emerald-500 text-emerald-400' : slot4 === 'fit_transform' ? 'border-red-500 text-red-400' : 'border-purple-500 text-purple-200'
                    }`}
                  >
                    <option value="">[4. Test metodini tanlang]</option>
                    <option value="transform">transform (Tavsiya etiladi)</option>
                    <option value="fit_transform">fit_transform (Diqqat!)</option>
                    <option value="fit">fit</option>
                  </select>
                  <span>(X_test)</span>
                  <span className="text-slate-500 text-xs font-sans"># Sinov to'plami</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-slate-400 font-sans">
                  To'g'ri: <strong className="text-white">
                    {[slot1==='SimpleImputer', slot2==='median', slot3==='fit_transform', slot4==='transform'].filter(Boolean).length} / 4
                  </strong>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleResetChallenge}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-sans text-xs font-semibold"
                  >
                    Tozalash
                  </button>
                  <button
                    onClick={handleRunCode}
                    className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-sans text-xs font-bold shadow-lg flex items-center gap-2"
                  >
                    <Play size={16} />
                    <span>Kodni tekshirish (Run Code)</span>
                  </button>
                </div>
              </div>
            </div>

            {challengeStatus !== 'idle' && (
              <div className={`p-6 rounded-3xl border-2 transition-all duration-300 ${
                challengeStatus === 'success'
                  ? 'bg-emerald-50/80 border-emerald-400 shadow-lg'
                  : 'bg-red-50/80 border-red-400 shadow-lg'
              }`}>
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                    challengeStatus === 'success' ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
                  }`}>
                    {challengeStatus === 'success' ? <CheckCircle2 size={24} /> : <AlertTriangle size={24} />}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-base font-extrabold ${challengeStatus === 'success' ? 'text-emerald-900' : 'text-red-900'}`}>
                      {challengeStatus === 'success' ? "Muvaffaqiyatli Bajarildi!" : "Xatolik Aniqlindi"}
                    </h4>
                    <p className={`text-xs sm:text-sm font-medium mt-1 leading-relaxed ${
                      challengeStatus === 'success' ? 'text-emerald-800' : 'text-red-800'
                    }`}>
                      {challengeFeedback}
                    </p>
                  </div>
                </div>

                {challengeStatus === 'success' && (
                  <div className="mt-6 pt-6 border-t border-emerald-200">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-2">
                        <CheckCheck size={16} className="text-emerald-600" />
                        Tozalangan Train va Test Jadvallari Natijasi:
                      </span>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-200 text-emerald-800">
                        0 ta NaN qoldi
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white rounded-2xl p-4 border border-emerald-200 shadow-sm">
                        <div className="text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                          <Database size={14} className="text-emerald-600" />
                          X_train_clean (To'ldirilgan)
                        </div>
                        <div className="overflow-x-auto text-xs font-mono">
                          <table className="w-full text-left">
                            <thead>
                              <tr className="border-b text-slate-400">
                                <th className="pb-1.5">Bemor</th>
                                <th className="pb-1.5">Yosh</th>
                                <th className="pb-1.5">Qon Bosimi</th>
                                <th className="pb-1.5">Xolesterin</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-800">
                              {cleanedMedicalTrain.map((p, i) => (
                                <tr key={i} className="hover:bg-emerald-50/50">
                                  <td className="py-1.5 font-sans font-medium text-slate-600">{p.patient}</td>
                                  <td className="py-1.5">{p.age}</td>
                                  <td className="py-1.5 text-emerald-700 font-bold">{p.bp}</td>
                                  <td className="py-1.5 text-emerald-700 font-bold">{p.chol}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div className="bg-white rounded-2xl p-4 border border-emerald-200 shadow-sm">
                        <div className="text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                          <Lock size={14} className="text-electric-600" />
                          X_test_clean (Faqat Train bilimi bilan to'ldirilgan)
                        </div>
                        <div className="overflow-x-auto text-xs font-mono">
                          <table className="w-full text-left">
                            <thead>
                              <tr className="border-b text-slate-400">
                                <th className="pb-1.5">Bemor</th>
                                <th className="pb-1.5">Yosh</th>
                                <th className="pb-1.5">Qon Bosimi</th>
                                <th className="pb-1.5">Xolesterin</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-800">
                              {cleanedMedicalTest.map((p, i) => (
                                <tr key={i} className="hover:bg-emerald-50/50">
                                  <td className="py-1.5 font-sans font-medium text-slate-600">{p.patient}</td>
                                  <td className="py-1.5">{p.age}</td>
                                  <td className="py-1.5 text-emerald-700 font-bold">{p.bp}</td>
                                  <td className="py-1.5 text-emerald-700 font-bold">{p.chol}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-8 border-t border-slate-100 text-center text-xs text-slate-400">
        <p>AIGrow Ta'lim Platformasi uchun maxsus tayyorlangan interaktiv o'quv moduli.</p>
        <p className="mt-1">Scikit-Learn, Pandas & Machine Learning asoslari — O'zbek tilida.</p>
      </footer>
    </div>
  );
}
