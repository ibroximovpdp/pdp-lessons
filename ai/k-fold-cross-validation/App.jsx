import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HelpCircle,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Award,
  Layers,
  Sparkles,
  ShieldCheck,
  Zap,
  Target,
  BarChart3,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  BookOpen
} from 'lucide-react';

// ============================================================================
// O'ZBEKCHA LUG'AT VA HAYOTIY ANALOGIYALAR (GLOSSARY & ANALOGIES)
// ============================================================================
export const GLOSSARY = {
  'cv=5': {
    title: "cv=5 nima?",
    analogy: "5 martalik adolatli imtihon sinovi",
    description: "Ma'lumotlar to'plami 5 ta teng bo'lakka (fold) bo'linadi. 4 ta bo'lak darslik (Train), 1 ta bo'lak esa kutilmagan imtihon savollari (Test) bo'ladi. Bu jarayon 5 marta takrorlanadi va barcha ma'lumotlar sinovdan o'tadi.",
    realLife: "Tasavvur qiling, 5 kunlik repetitsiya: har kuni 4 ta fanni o'qib, 5-fandan imtihon topshirasiz. Natijada barcha fanlar adolatli baholanadi."
  },
  'K-Fold': {
    title: "K-Fold Cross Validation nima?",
    analogy: "Haqiqatni fosh qiluvchi adolatli hakam",
    description: "Oddiy Train/Test bo'lganda, modelga tasodifan eng oson savollar tushib qolsa, u aldab 100% olishi mumkin. K-Fold ma'lumotlarni K ta qismga bo'lib, har bir qismni navbat bilan sinab ko'radi. Hech qanday ma'lumot sinovsiz qolmaydi!",
    realLife: "Haydovchilik guvohnomasini faqat 1 ta tekis ko'chada emas, 5 xil murakkab ob-havoda (yomg'ir, qor, tun, tirbandlik) sinab ko'rish kabi."
  },
  'fit': {
    title: "model.fit() nima?",
    analogy: "Mashq qilish, o'rganish va dars o'zlashtirish",
    description: "Modelga Train ma'lumotlari (X_train) va to'g'ri javoblari (y_train) beriladi. Model ularning ichidagi barcha qonuniyatlar va formulalarni o'z 'xotirasiga' singdiradi.",
    realLife: "Talaba imtihondan oldin kitobdagi masalalar va ularning yechimini chuqur tahlil qilib mashq qilishi."
  },
  'DecisionTreeClassifier': {
    title: "Decision Tree (Qaror Daraxti)",
    analogy: "Savol-javob daraxti ('20 ta savol' o'yini)",
    description: "Ma'lumotlarni 'Agar gul bargi > 2.5 sm bo'lsa o'ngga, aks holda chapga' qabilida shoxlarga ajratib qaror qabul qiluvchi o'ta tushunarli model.",
    realLife: "Shifokor so'rovi: 'Haroratingiz bormi?' -> Ha -> 'Tomoq qizarishi bormi?' -> Ha -> 'Angina tashxisi'."
  },
  'KNeighborsClassifier': {
    title: "KNN (K-Yaqin Qo'shnilar)",
    analogy: "'Menga do'stingni ko'rsat, senga kimligingni aytaman'",
    description: "Yangi gul paydo bo'lganda, unga eng yaqin turgan K ta qo'shnisiga qaraydi. Agar yaqin 5 ta qo'shnining 4 tasi Iris-Versicolor bo'lsa, yangi gul ham Versicolor deb topiladi.",
    realLife: "Yangi mahallaga ko'chib kelganda eng yaqin 3 ta qo'shnidan surishtirib qaror chiqarish."
  },
  'RandomForestClassifier': {
    title: "Random Forest (Tasodifiy O'rmon)",
    analogy: "Tajribali Shifokorlar Konsiliumi",
    description: "Bitta daraxt adashishi mumkin. O'rmon esa 100 ta mustaqil daraxt yaratadi. Har bir daraxt o'z fikrini aytadi va ko'pchilik ovozi (Ensemble/Voting) bilan eng to'g'ri qaror olinadi.",
    realLife: "Katta murakkab operatsiyadan oldin bitta do'xtirga emas, 10 nafar yetakchi professorlarning umumiy konsilium qaroriga ishonish."
  },
  'Precision_macro': {
    title: "Precision (Aniqlik / Puxtalik)",
    analogy: "Snayperning nishonga bexato urishi",
    description: "Model 'Bu gul Setosa' deb aytgan holatlar ichida, haqiqatdan ham qanchasi to'g'ri Setosa chiqdi? Snayper 10 ta o'q uzib, 9 tasini aniq ursa — uning Precision ko'rsatkichi 90%!",
    realLife: "Sudya 10 kishini 'jinoyatchi' deb aybladi. Ulardan 9 tasi rostdan jinoyatchi bo'lsa, uning puxtaligi (Precision) 90%."
  },
  'Recall_macro': {
    title: "Recall (Qamrab olish / Hushyorlik)",
    analogy: "Bojxona qidiruv iti (hech narsani o'tkazib yubormaslik)",
    description: "Haqiqatda mavjud bo'lgan barcha Setosa gullarining qanchasini model topa oldi? Agar dalada 100 ta gul bo'lsa-yu, model faqat 70 tasini payqagan bo'lsa, Recall = 70% bo'ladi.",
    realLife: "Aeroport rentgen apparati sumkalardagi 10 ta taqiqlangan buyumdan 10 tasini ham ushlab qolsa — Recall 100%!"
  },
  'macro': {
    title: "Nega aynan 'Macro' o'rtacha?",
    analogy: "Barcha sinflarga teng ovoz huquqi (Demokratiya)",
    description: "Ko'p sinfli ma'lumotlarda (Iris: Setosa, Versicolor, Virginica) har bir sinf uchun Precision va Recall alohida hisoblanadi va ularning oddiy arifmetik o'rtachasi olinadi. Har bir gul teng qadrli!",
    realLife: "Maktabda matematika, fizika va ona tili baholarini qo'shib bitta umumiy o'rtacha attestat bali chiqarish kabi."
  },
  'Overfitting': {
    title: "Overfitting (Yodlab olish illati)",
    analogy: "Kitobdagi javoblarni yodlab, boshqa misol tushganda yiqilish",
    description: "Model o'ziga berilgan o'quv ma'lumotlarini 100% yodlab oladi, lekin unga sal yangicha misol berilsa butunlay adashadi. K-Fold aynan shu illatni fosh qiladi!",
    realLife: "Haydovchilik biletidagi savol raqamini yodlab olgan, lekin haqiqiy chorrahada yo'l belgisini tanimaydigan haydovchi."
  }
};

// ============================================================================
// GLOWING "?" BADGE COMPONENT
// ============================================================================
export function ExplainBadge({ term, label, onOpen }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onOpen(term);
      }}
      className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-bold rounded-full bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-600 hover:text-white transition-all duration-200 shadow-sm hover:shadow group cursor-pointer"
      title="Tushuntirishni ko'rish"
    >
      <span>{label || term}</span>
      <span className="w-3.5 h-3.5 flex items-center justify-center rounded-full bg-blue-200 group-hover:bg-white text-blue-700 group-hover:text-blue-600 text-[10px] font-black">
        ?
      </span>
    </button>
  );
}

// ============================================================================
// MODAL FOR SIMPLE UZBEK ANALOGIES
// ============================================================================
export function ExplainModal({ term, onClose }) {
  if (!term || !GLOSSARY[term]) return null;
  const data = GLOSSARY[term];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white border-2 border-blue-500 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center font-bold text-lg transition-colors cursor-pointer"
        >
          ✕
        </button>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center font-extrabold text-2xl shadow-inner">
            💡
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">
              Oddiy Tilda
            </span>
            <h3 className="text-xl font-extrabold text-slate-900">{data.title}</h3>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200">
            <div className="text-xs font-bold text-amber-800 uppercase tracking-wide flex items-center gap-1.5 mb-1">
              <span>🎯</span> Hayotiy O'xshatish (Analogiya):
            </div>
            <p className="text-slate-800 font-semibold text-sm leading-relaxed">
              "{data.analogy}"
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">
              🔍 Texnik Ma'nosi:
            </div>
            <p className="text-slate-700 text-sm leading-relaxed">
              {data.description}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
            <div className="text-xs font-bold text-emerald-800 uppercase tracking-wide flex items-center gap-1.5 mb-1">
              <span>🚗</span> Kundalik Hayotdan Misol:
            </div>
            <p className="text-emerald-900 text-sm leading-relaxed">
              {data.realLife}
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 transition-all text-sm cursor-pointer"
        >
          Tushundim, davom etamiz! 🚀
        </button>
      </motion.div>
    </div>
  );
}

// ============================================================================
// MODULE 1: CROSS VALIDATION (K-FOLD) GAME
// ============================================================================
export function Module1KFoldGame({ onOpenExplain }) {
  const [currentFold, setCurrentFold] = useState(0); // 0 to 4
  const [isPlaying, setIsPlaying] = useState(false);
  const kCount = 5;
  const foldScores = [95.0, 90.0, 100.0, 95.0, 90.0];
  const avgScore = (foldScores.reduce((a, b) => a + b, 0) / foldScores.length).toFixed(1);

  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentFold((prev) => (prev + 1) % kCount);
      }, 1600);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 font-bold rounded-full text-xs">
              1-MODUL O'YINI
            </span>
            <ExplainBadge term="K-Fold" onOpen={onOpenExplain} />
            <ExplainBadge term="cv=5" onOpen={onOpenExplain} />
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            K-Fold Cross Validation: 100 ta Ma'lumotning Katta Imtihoni!
          </h2>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl">
            Quyida <b>100 ta ma'lumot qutisi</b> 5 ta bo'lakka (har birida 20 tadan) ajratilgan.
            Har bir iteratsiyada 4 ta bo'lak darslik (<b>Train</b>) vazifasini o'taydi, 1 ta bo'lak esa kutilmagan imtihon (<b>Test</b>) bo'ladi!
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-5 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-2 transition-all shadow-md cursor-pointer ${
              isPlaying
                ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/25'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/25'
            }`}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            <span>{isPlaying ? "To'xtatish" : "Avto-O'ynatish"}</span>
          </button>

          <button
            onClick={() => setCurrentFold((prev) => (prev - 1 + kCount) % kCount)}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold transition-all cursor-pointer"
            title="Oldingi qadam"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={() => setCurrentFold((prev) => (prev + 1) % kCount)}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold transition-all cursor-pointer"
            title="Keyingi qadam"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Stepper Tabs */}
      <div className="grid grid-cols-5 gap-3">
        {[0, 1, 2, 3, 4].map((idx) => {
          const isActive = currentFold === idx;
          return (
            <button
              key={idx}
              onClick={() => {
                setCurrentFold(idx);
                setIsPlaying(false);
              }}
              className={`p-3.5 rounded-2xl border-2 transition-all text-left cursor-pointer ${
                isActive
                  ? 'border-blue-600 bg-blue-50/60 shadow-lg shadow-blue-500/10 scale-102'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-xs font-black uppercase ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>
                  {idx + 1}-Iteratsiya
                </span>
                {isActive && <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping"></span>}
              </div>
              <div className="font-extrabold text-slate-900 text-base">Fold {idx + 1}</div>
              <div className="mt-1 text-xs">
                {isActive ? (
                  <span className="text-orange-600 font-bold bg-orange-100 px-2 py-0.5 rounded-md">
                    Imtihon (Test)
                  </span>
                ) : (
                  <span className="text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded-md">
                    Dars (Train)
                  </span>
                )}
              </div>
              <div className="mt-2 text-xs font-mono font-bold text-slate-500">
                Ball: <span className="text-slate-900 font-bold">{foldScores[idx]}%</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* 100 DATA BLOCKS IN 5 FOLDS */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
          <div>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Layers size={20} className="text-blue-600" />
              100 ta Ma'lumot Qutichasi (Iris Dataset namunalari)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              To'q sariq quticha — hozirgi imtihon (Test). Yashil qutichalar — darslik (Train).
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold">
            <span className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              <span className="w-3 h-3 rounded bg-emerald-500 inline-block"></span>
              80 ta O'qitish (Train: 80%)
            </span>
            <span className="flex items-center gap-1.5 text-orange-700 bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-200">
              <span className="w-3 h-3 rounded bg-orange-500 inline-block"></span>
              20 ta Sinov (Test: 20%)
            </span>
          </div>
        </div>

        {/* 5 Fold Clusters */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6">
          {[0, 1, 2, 3, 4].map((foldIdx) => {
            const isTestFold = currentFold === foldIdx;
            return (
              <motion.div
                key={foldIdx}
                animate={{ scale: isTestFold ? 1.02 : 1 }}
                className={`rounded-2xl p-4 transition-all duration-300 border-2 ${
                  isTestFold
                    ? 'bg-orange-50/80 border-orange-500 shadow-xl shadow-orange-500/15'
                    : 'bg-emerald-50/40 border-emerald-300 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="font-black text-sm text-slate-900">
                    {foldIdx + 1}-Bo'lak (20 ta)
                  </div>
                  <span
                    className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full ${
                      isTestFold ? 'bg-orange-500 text-white animate-pulse' : 'bg-emerald-600 text-white'
                    }`}
                  >
                    {isTestFold ? 'TEST' : 'TRAIN'}
                  </span>
                </div>

                {/* 20 blocks */}
                <div className="grid grid-cols-5 gap-1.5">
                  {Array.from({ length: 20 }).map((_, pIdx) => {
                    const globalIdx = foldIdx * 20 + pIdx + 1;
                    return (
                      <div
                        key={pIdx}
                        className={`h-7 rounded-lg text-[10px] font-mono font-bold flex items-center justify-center transition-all ${
                          isTestFold
                            ? 'bg-orange-500 text-white shadow-sm scale-105'
                            : 'bg-emerald-500 text-white hover:bg-emerald-600'
                        }`}
                      >
                        {globalIdx}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 text-center">
                  <div className="text-[11px] font-bold text-slate-600">Bu bo'lak balli:</div>
                  <div className={`text-base font-black font-mono ${isTestFold ? 'text-orange-600' : 'text-emerald-700'}`}>
                    {foldScores[foldIdx]}%
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* FINAL AVERAGE FORMULA */}
      <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-emerald-50 border-2 border-blue-200 rounded-3xl p-6 shadow-md">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
              YAKUNIY XULOSA (O'RTACHA BALL)
            </span>
            <h3 className="text-xl font-extrabold text-slate-900">
              Nega aynan o'rtacha ball olinadi?
            </h3>
            <p className="text-slate-600 text-sm max-w-xl">
              Bitta tasodifiy imtihonga tayanib bo'lmaydi. 5 ta imtihonning o'rtachasi modelning haqiqiy saviyasini ko'rsatadi!
            </p>
          </div>

          <div className="bg-white border-2 border-blue-500 rounded-2xl p-5 shadow-lg text-center min-w-[280px]">
            <div className="text-xs font-mono text-slate-400 mb-1">
              O'rtacha = (S₁ + S₂ + S₃ + S₄ + S₅) / 5
            </div>
            <div className="text-sm font-mono font-bold text-slate-600 mb-2">
              ({foldScores.join(' + ')}) / 5
            </div>
            <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-600">
              {avgScore}%
            </div>
            <div className="text-xs font-bold text-emerald-700 mt-1 flex items-center justify-center gap-1">
              <CheckCircle2 size={14} /> Model barqaror va ishonchli!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 2: CODE & MODEL BATTLE
// ============================================================================
export function Module2CodeAndBattle({ onOpenExplain }) {
  const [isRunning, setIsRunning] = useState(false);
  const [battleProgress, setBattleProgress] = useState(0);
  const [winner, setWinner] = useState(null);
  const [activeCodeTab, setActiveCodeTab] = useState('full');

  const models = [
    {
      id: 'tree',
      name: 'Decision Tree',
      uzbekName: 'Qaror Daraxti',
      explainKey: 'DecisionTreeClassifier',
      icon: '🌳',
      color: 'from-amber-400 to-orange-500',
      borderColor: 'border-orange-400',
      textColor: 'text-orange-600',
      description: "Mantiqiy savollar shajarasi. Tezkor, lekin tasodifiy burilishlarda biroz adashishi mumkin.",
      finalScore: 93.3,
      time: '0.002s',
      cvScores: [93.3, 90.0, 96.7, 93.3, 93.3]
    },
    {
      id: 'knn',
      name: 'KNN (K-Neighbors)',
      uzbekName: "K-Yaqin Qo'shnilar",
      explainKey: 'KNeighborsClassifier',
      icon: '📍',
      color: 'from-blue-500 to-cyan-500',
      borderColor: 'border-blue-400',
      textColor: 'text-blue-600',
      description: "Yaqin qo'shnilar masofasini hisoblaydi. Oddiy va o'ta barqaror.",
      finalScore: 96.0,
      time: '0.005s',
      cvScores: [96.7, 96.7, 93.3, 96.7, 96.7]
    },
    {
      id: 'forest',
      name: 'Random Forest',
      uzbekName: "Tasodifiy O'rmon (Ensemble)",
      explainKey: 'RandomForestClassifier',
      icon: '🌲🌲🌲',
      color: 'from-emerald-500 to-teal-600',
      borderColor: 'border-emerald-500',
      textColor: 'text-emerald-600',
      description: "100 ta daraxtlar jamoasi. Konsilium ovoz berish yo'li bilan eng yuqori aniqlikka erishadi!",
      finalScore: 97.3,
      time: '0.082s',
      cvScores: [96.7, 96.7, 100.0, 96.7, 96.7]
    }
  ];

  const runBattle = () => {
    setIsRunning(true);
    setWinner(null);
    setBattleProgress(0);

    let p = 0;
    const interval = setInterval(() => {
      p += 10;
      setBattleProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setIsRunning(false);
        setWinner(models[2]);
      }
    }, 180);
  };

  const codeSnippets = {
    full: `# 1. Kerakli kutubxonalarni chaqiramiz
from sklearn.datasets import load_iris
from sklearn.model_selection import cross_validate
from sklearn.tree import DecisionTreeClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.ensemble import RandomForestClassifier

# 2. Iris ma'lumotlarini yuklaymiz (150 ta gul)
iris = load_iris()
X, y = iris.data, iris.target

# 3. 3 ta Raqib Modelni yaratamiz
models = {
    "Decision Tree": DecisionTreeClassifier(random_state=42),
    "KNN": KNeighborsClassifier(n_neighbors=5),
    "Random Forest": RandomForestClassifier(n_estimators=100, random_state=42)
}

# 4. K-Fold Cross Validation (cv=5) orqali barchasini baholaymiz
scoring = ['accuracy', 'precision_macro', 'recall_macro', 'f1_macro']

for name, model in models.items():
    res = cross_validate(model, X, y, cv=5, scoring=scoring)
    print(f"{name} O'rtacha Aniqlik: {res['test_accuracy'].mean()*100:.1f}%")`,
    tree: `# Decision Tree kodi
tree = DecisionTreeClassifier(max_depth=3, random_state=42)
scores = cross_val_score(tree, X, y, cv=5)
print("Decision Tree O'rtacha:", scores.mean())`,
    knn: `# KNN kodi
knn = KNeighborsClassifier(n_neighbors=5)
scores = cross_val_score(knn, X, y, cv=5)
print("KNN O'rtacha:", scores.mean())`,
    forest: `# Random Forest kodi
forest = RandomForestClassifier(n_estimators=100, random_state=42)
scores = cross_val_score(forest, X, y, cv=5)
print("Random Forest O'rtacha:", scores.mean())`
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-bold rounded-full text-xs">
              2-MODUL
            </span>
            <ExplainBadge term="DecisionTreeClassifier" label="Decision Tree" onOpen={onOpenExplain} />
            <ExplainBadge term="KNeighborsClassifier" label="KNN" onOpen={onOpenExplain} />
            <ExplainBadge term="RandomForestClassifier" label="Random Forest" onOpen={onOpenExplain} />
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Python Kodi va Modellar Jangi ⚔️
          </h2>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl">
            Kodni o'rganing va <b>"Kodni Ishga Tushirish"</b> tugmasini bosing!
            Iris xususiyatlari real vaqtda 3 ta modeldan o'tadi va g'olib aniqlanadi.
          </p>
        </div>

        <button
          onClick={runBattle}
          disabled={isRunning}
          className={`px-6 py-3.5 rounded-2xl font-black text-sm flex items-center gap-3 transition-all shadow-xl cursor-pointer ${
            isRunning
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-blue-500/30 hover:scale-105 active:scale-95'
          }`}
        >
          <Zap size={18} />
          <span>{isRunning ? 'Modellar Jang Qilmoqda...' : 'KODNI ISHGA TUSHIRISH (RUN)'}</span>
        </button>
      </div>

      {/* Code Viewer */}
      <div className="bg-white border-2 border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-6 py-3 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-400"></span>
            <span className="w-3 h-3 rounded-full bg-amber-400"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
            <span className="text-xs font-mono font-bold text-slate-500 ml-2">model_battle.py</span>
          </div>
          <div className="flex items-center gap-1">
            {[
              { key: 'full', label: 'Barcha Kod' },
              { key: 'tree', label: 'Decision Tree' },
              { key: 'knn', label: 'KNN' },
              { key: 'forest', label: 'Random Forest' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveCodeTab(tab.key)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeCodeTab === tab.key
                    ? 'bg-white text-blue-600 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 overflow-x-auto bg-[#fafafa]">
          <pre className="text-xs font-mono text-slate-800 leading-relaxed">
            <code>{codeSnippets[activeCodeTab]}</code>
          </pre>
        </div>
      </div>

      {/* 3 Model Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {models.map((m) => {
          const isThisWinner = winner && winner.id === m.id;
          return (
            <motion.div
              key={m.id}
              animate={{ scale: isThisWinner ? 1.03 : 1 }}
              className={`bg-white rounded-3xl p-6 border-2 transition-all relative overflow-hidden ${
                isThisWinner
                  ? 'border-emerald-500 shadow-2xl shadow-emerald-500/20 ring-4 ring-emerald-100'
                  : `${m.borderColor} shadow-sm`
              }`}
            >
              {isThisWinner && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-emerald-500 to-teal-500 text-white font-black text-xs px-4 py-1.5 rounded-bl-2xl shadow-md">
                  👑 G'OLIB: ENG KUCHLI MODEL!
                </div>
              )}

              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-2xl shadow-inner">
                  {m.icon}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <h4 className="font-black text-slate-900 text-base">{m.name}</h4>
                    <ExplainBadge term={m.explainKey} onOpen={onOpenExplain} />
                  </div>
                  <div className="text-xs font-semibold text-slate-500">{m.uzbekName}</div>
                </div>
              </div>

              <p className="text-xs text-slate-600 mb-4 leading-relaxed min-h-[48px]">
                {m.description}
              </p>

              <div className="space-y-2 mb-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-600">Cross-Val Aniqlik:</span>
                  <span className={`font-mono font-black text-lg ${m.textColor}`}>
                    {isRunning ? `${Math.min(m.finalScore, (m.finalScore * battleProgress) / 100).toFixed(1)}%` : `${m.finalScore}%`}
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${m.color} transition-all duration-300 rounded-full`}
                    style={{
                      width: isRunning ? `${(battleProgress * m.finalScore) / 100}%` : `${m.finalScore}%`
                    }}
                  ></div>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pt-1">
                  <span>Hisoblash: {m.time}</span>
                  <span>cv=5 folds</span>
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold text-slate-500 mb-1.5 uppercase tracking-wide">
                  5 ta Fold natijalari:
                </div>
                <div className="grid grid-cols-5 gap-1 text-center font-mono text-[10px]">
                  {m.cvScores.map((sc, i) => (
                    <div
                      key={i}
                      className={`p-1.5 rounded-lg font-bold border ${
                        sc === 100
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {sc}%
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 3: METRICS ARENA (PRECISION, RECALL, F1 & MACRO)
// ============================================================================
export function Module3MetricsArena({ onOpenExplain }) {
  const [strictness, setStrictness] = useState(50);

  // 100 emails: 95 normal, 5 dangerous viruses
  const tp = Math.round(5 * (1 - strictness / 120));
  const fn = 5 - tp;
  const fp = Math.round(30 * (1 - strictness / 100));
  const tn = 95 - fp;

  const accuracy = (((tp + tn) / 100) * 100).toFixed(1);
  const precision = tp + fp > 0 ? (((tp) / (tp + fp)) * 100).toFixed(1) : '100.0';
  const recall = (((tp) / 5) * 100).toFixed(1);
  const f1 = (precision > 0 && recall > 0)
    ? ((2 * (parseFloat(precision) * parseFloat(recall))) / (parseFloat(precision) + parseFloat(recall))).toFixed(1)
    : '0.0';

  const irisClasses = [
    { name: '🌸 Iris Setosa', precision: 100.0, recall: 100.0, f1: 100.0 },
    { name: '🌼 Iris Versicolor', precision: 94.1, recall: 92.0, f1: 93.0 },
    { name: '🌺 Iris Virginica', precision: 92.2, recall: 94.0, f1: 93.1 },
  ];

  const macroPrecision = (irisClasses.reduce((acc, c) => acc + c.precision, 0) / 3).toFixed(1);
  const macroF1 = (irisClasses.reduce((acc, c) => acc + c.f1, 0) / 3).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-1">
          <span className="px-3 py-1 bg-orange-100 text-orange-800 font-bold rounded-full text-xs">
            3-MODUL
          </span>
          <ExplainBadge term="Precision_macro" label="Precision" onOpen={onOpenExplain} />
          <ExplainBadge term="Recall_macro" label="Recall" onOpen={onOpenExplain} />
          <ExplainBadge term="macro" label="Nega Macro?" onOpen={onOpenExplain} />
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">
          Metrikalar Arenasi: Nega "Accuracy" (Aniqlik) Ba'zan Katta Yolg'ondir? 🎭
        </h2>
        <p className="text-slate-600 text-sm mt-1 max-w-3xl leading-relaxed">
          100 ta xatdan 95 tasi oddiy, 5 tasi virus. Model hamma xatni "Oddiy" deb qo'ysa ham, uning <b>Accuracy ko'rsatkichi 95%</b> bo'ladi! 
          Lekin barcha viruslar tizimga kirib boradi. Shuning uchun bizga <b>Precision</b> va <b>Recall</b> kerak!
        </p>
      </div>

      {/* Interactive Slider Game */}
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-6 border-b border-slate-100 gap-4">
          <div>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Target size={20} className="text-orange-500" />
              Interaktiv Sinov: Xavfsizlik Qopqonini Sozlang
            </h3>
            <p className="text-xs text-slate-500">
              Sladerni suring va Precision hamda Recall o'zaro qanday raqobatlashishini ko'ring.
            </p>
          </div>

          <div className="w-full md:w-72 bg-slate-50 p-3 rounded-2xl border border-slate-200">
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-500">Yumshoq</span>
              <span className="text-blue-600 font-mono">{strictness}% Qattiqqo'l</span>
              <span className="text-slate-500">O'ta Qattiq</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={strictness}
              onChange={(e) => setStrictness(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>
        </div>

        {/* 4 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <div className="p-5 rounded-2xl border-2 border-slate-200 bg-slate-50/50">
            <span className="text-xs font-bold uppercase text-slate-500">Accuracy (Umumiy)</span>
            <div className="text-3xl font-black font-mono text-slate-800 mt-1">{accuracy}%</div>
            <div className="text-[11px] text-slate-500 mt-2">Barcha to'g'ri topilganlar ulushi.</div>
          </div>

          <div className="p-5 rounded-2xl border-2 border-blue-400 bg-blue-50/40">
            <span className="text-xs font-bold uppercase text-blue-700">Precision (Puxtalik)</span>
            <div className="text-3xl font-black font-mono text-blue-600 mt-1">{precision}%</div>
            <div className="text-[11px] text-slate-600 mt-2">"Virus" deb aytilganlarning to'g'riligi.</div>
          </div>

          <div className="p-5 rounded-2xl border-2 border-orange-400 bg-orange-50/40">
            <span className="text-xs font-bold uppercase text-orange-700">Recall (Hushyorlik)</span>
            <div className="text-3xl font-black font-mono text-orange-600 mt-1">{recall}%</div>
            <div className="text-[11px] text-slate-600 mt-2">Mavjud viruslarning qanchasi tutildi?</div>
          </div>

          <div className="p-5 rounded-2xl border-2 border-emerald-400 bg-emerald-50/40">
            <span className="text-xs font-bold uppercase text-emerald-800">F1-Score (Oltin O'rta)</span>
            <div className="text-3xl font-black font-mono text-emerald-600 mt-1">{f1}%</div>
            <div className="text-[11px] text-slate-600 mt-2">Precision va Recall o'rtasidagi muvozanat.</div>
          </div>
        </div>
      </div>

      {/* Multi-class Macro Box */}
      <div className="bg-white border-2 border-blue-200 rounded-3xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
          <div>
            <h3 className="text-lg font-black text-slate-900">
              Ko'p Sinfli Ma'lumotlarda "Macro" O'rtacha (Iris Dataset)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              3 xil gul (Setosa, Versicolor, Virginica) teng baholanadi: (G₁ + G₂ + G₃) / 3
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {irisClasses.map((cls, idx) => (
            <div key={idx} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60">
              <h4 className="font-extrabold text-slate-900 text-sm mb-3">{cls.name}</h4>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-500">Precision:</span>
                  <span className="font-bold text-blue-600">{cls.precision}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Recall:</span>
                  <span className="font-bold text-orange-600">{cls.recall}%</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-slate-200">
                  <span className="text-slate-700 font-bold">F1-Score:</span>
                  <span className="font-extrabold text-emerald-600">{cls.f1}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-emerald-50 border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-700 font-semibold">
            <b>Demokratiya qoidasi:</b> Macro o'rtacha barcha gullarga teng ovoz huquqini beradi!
          </div>
          <div className="flex items-center gap-4 text-xs font-mono font-bold shrink-0">
            <span className="text-blue-700 bg-white px-3 py-1.5 rounded-xl border border-blue-200">
              Precision_macro: <b>{macroPrecision}%</b>
            </span>
            <span className="text-emerald-700 bg-white px-3 py-1.5 rounded-xl border border-emerald-200">
              F1_macro: <b>{macroF1}%</b>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APP EXPORT
// ============================================================================
export default function App() {
  const [activeTab, setActiveTab] = useState('kfold');
  const [selectedExplainTerm, setSelectedExplainTerm] = useState(null);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-emerald-500 text-white flex items-center justify-center font-black text-2xl shadow-lg shadow-blue-500/20">
              ⚡️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black tracking-tight text-slate-900">
                  ML MASTER: K-Fold & Modellar Baholash
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase">
                  Interaktiv Dars
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Decision Tree, KNN, Random Forest va Metrikalar Arenasi (O'zbekcha)
              </p>
            </div>
          </div>

          <button
            onClick={() => setSelectedExplainTerm('K-Fold')}
            className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition-all border border-blue-200 shadow-sm cursor-pointer"
          >
            <HelpCircle size={15} />
            <span>K-Fold Nima O'zi?</span>
          </button>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-2 py-2 overflow-x-auto">
          {[
            { id: 'kfold', label: "1-Modul: K-Fold O'yini (100 ta Nuqta)", icon: '🎲' },
            { id: 'battle', label: '2-Modul: Kod & Modellar Jangi', icon: '⚔️' },
            { id: 'metrics', label: '3-Modul: Metrikalar Arenasi (Precision/Recall)', icon: '🎯' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-black text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 scale-102'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        {activeTab === 'kfold' && <Module1KFoldGame onOpenExplain={setSelectedExplainTerm} />}
        {activeTab === 'battle' && <Module2CodeAndBattle onOpenExplain={setSelectedExplainTerm} />}
        {activeTab === 'metrics' && <Module3MetricsArena onOpenExplain={setSelectedExplainTerm} />}
      </main>

      <footer className="bg-slate-50 border-t border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <div>
            © 2026 <b>ML Master O'quv Platformasi</b>. Barcha tushuntirishlar va formulalar sodda o'zbek tilida.
          </div>
          <div className="flex items-center gap-4 font-semibold text-slate-600">
            <button onClick={() => setSelectedExplainTerm('Overfitting')} className="hover:text-blue-600 cursor-pointer">
              Overfitting nima?
            </button>
            <button onClick={() => setSelectedExplainTerm('fit')} className="hover:text-blue-600 cursor-pointer">
              fit() nima?
            </button>
            <button onClick={() => setSelectedExplainTerm('cv=5')} className="hover:text-blue-600 cursor-pointer">
              cv=5 nima?
            </button>
          </div>
        </div>
      </footer>

      <ExplainModal
        term={selectedExplainTerm}
        onClose={() => setSelectedExplainTerm(null)}
      />
    </div>
  );
}
