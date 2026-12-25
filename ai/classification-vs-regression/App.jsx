import React, { useState, useRef, useEffect } from 'react';

// --- Dual Icon Component System ---
const Icon = ({ name, className = "w-5 h-5", ...props }) => {
  const icons = {
    layers: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <polygon points="12 2 2 7 12 12 22 7 12 2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="2 17 12 22 22 17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="2 12 12 17 22 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    target: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <circle cx="12" cy="12" r="10" strokeWidth="2"/>
        <circle cx="12" cy="12" r="6" strokeWidth="2"/>
        <circle cx="12" cy="12" r="2" strokeWidth="2"/>
      </svg>
    ),
    trendingUp: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="17 6 23 6 23 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    check: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <polyline points="20 6 9 17 4 12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    x: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <line x1="18" y1="6" x2="6" y2="18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    helpCircle: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <circle cx="12" cy="12" r="10" strokeWidth="2"/>
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" strokeWidth="2" strokeLinecap="round"/>
        <line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
    sparkles: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    activity: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    award: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <circle cx="12" cy="8" r="7" strokeWidth="2"/>
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    refresh: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 3v5h5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 21h5v-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    arrowRight: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <line x1="5" y1="12" x2="19" y2="12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="12 5 19 12 12 19" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    calculator: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <rect x="4" y="2" width="16" height="20" rx="2" strokeWidth="2"/>
        <line x1="8" y1="6" x2="16" y2="6" strokeWidth="2"/>
        <line x1="16" y1="14" x2="16" y2="18" strokeWidth="2"/>
        <path d="M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M8 18h.01M12 18h.01" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    bookOpen: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  };
  return icons[name] || icons.target;
};

// Glossary data in Uzbek
const GLOSSARY_ITEMS = {
  supervised: {
    title: "Nazorat Ostidagi Ta'lim (Supervised Learning)",
    badge: "ML Poydevori",
    explanation: "Mashinali o'rganishning eng keng tarqalgan turi. Bunda modelga kiruvchi xususiyatlar (X) bilan birga to'g'ri javoblar (Y - label) ham beriladi. Model ular orasidagi qonuniyatni topadi.",
    analogy: "Xuddi o'qituvchi o'quvchiga 100 ta masalani yechimi va javobi bilan berib, 101-yangi masalani mustaqil yechishni so'raganiga o'xshaydi.",
    keyPoint: "Barcha Classification va Regression masalalari Supervised Learning turkumiga kiradi."
  },
  discrete_continuous: {
    title: "Diskret vs Uzluksiz (Continuous)",
    badge: "Qiymat Turlari",
    explanation: "Diskret qiymatlar faqat chekli, aniq ajratilgan qadamlardan (guruhlardan) iborat. Uzluksiz qiymatlar esa sonlar o'qida cheksiz mayda bo'laklarga bo'linishi mumkin.",
    analogy: "Diskret — bu zinapoyaning pog'onalari (1, 2, 3-pog'ona bor, 1.5-pog'ona yo'q). Uzluksiz — bu silliq qiyalik yoki termometrdagi simob (21.45°C, 21.458°C... istalgan oraliq mavjud).",
    keyPoint: "Tasniflash doim Diskret (toifalar), Regressiya esa doim Uzluksiz (sonlar) bilan ishlaydi."
  },
  linear_formula: {
    title: "y = wx + b (Chiziqli Regressiya Formulasi)",
    badge: "Regressiya Poydevori",
    explanation: "Oddiy chiziqli bog'liqlik formulasi. x — kiruvchi parametr (masalan, uy maydoni), w — vazn (burchak nishabligi), b — erkin koeffitsient (bias, boshlang'ich narx), y — bashorat qilingan natija.",
    analogy: "Taksiga o'tirganingizda: b — bu eshikni ochish narxi (masalan, 5 000 so'm), w — har bir kilometr narxi (masalan, 2 500 so'm/km), x — bosib o'tilgan masofa.",
    keyPoint: "Regressiya chizig'ining qiyaligi va balandligini aynan shu w va b parametrlari belgilaydi."
  },
  residuals: {
    title: "Qoldiq Xatolar (Residuals: y - ŷ)",
    badge: "Xatoliklar",
    explanation: "Haqiqiy kuzatilgan qiymat (y) bilan model bashorat qilgan qiymat (ŷ) orasidagi vertikal masofa. Agar nuqta chiziqdan yuqorida bo'lsa xato musbat, pastda bo'lsa manfiy bo'ladi.",
    analogy: "Bozorda sotuvchi tarvuzni 20 000 so'm deb o'yladi, taroziga qo'ygach 23 000 so'm chiqdi. Qoldiq xato: 23 000 - 20 000 = +3 000 so'm.",
    keyPoint: "Regressiya modelining asosiy maqsadi barcha nuqtalar bo'yicha bu qoldiqlar yig'indisini nolga yaqinlashtirishdir."
  },
  mse: {
    title: "MSE (Mean Squared Error — Kvadratik Xato)",
    badge: "Metrika",
    explanation: "Har bir xatoning kvadratini olib, ularning o'rtachasini hisoblaydi. Kvadratga ko'tarish xatolarning manfiyligini yo'qotadi va eng muhimi: katta xatolarni qattiq jazolaydi!",
    analogy: "Darsga 1 daqiqa kechikkan talabaga ogohlantirish beriladi (1²=1), lekin 10 daqiqa kechikkan talaba 10 marta emas, 100 barobar qattiq jazolanadi (10²=100)!",
    keyPoint: "Agar ma'lumotlarda katta yanglishishlar xavfli bo'lsa (masalan, dori dozasi, samolyot yoqilg'isi), MSE eng yaxshi metrikadir."
  },
  r2_score: {
    title: "R² Score (Determinatsiya Koeffitsienti)",
    badge: "Model Sifati",
    explanation: "Model ma'lumotlardagi tarqoqlikni (o'zgaruvchanlikni) necha foizga tushunganini ko'rsatuvchi son. Odatda 0 dan 1 gacha (0% dan 100% gacha) bo'ladi.",
    analogy: "R² = 0.88 degani: 'Uylarning narxi nima sababdan har xil ekanligini ushbu model 88% aniqlikda tushuntirib bera oladi, qolgan 12% esa tasodifiy omillardir'.",
    keyPoint: "R² = 1 — ideal model. R² = 0 — model shunchaki hamma uylarga bir xil o'rtacha narxni aytyapti degani."
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [glossaryKey, setGlossaryKey] = useState(null);

  const tabs = [
    { id: 0, title: "1. Asosiy Farq & Nazariya", icon: "bookOpen" },
    { id: 1, title: "2. Vizual Laboratoriya", icon: "activity" },
    { id: 2, title: "3. Formulalar & Metrikalar", icon: "calculator" },
    { id: 3, title: "4. Algoritmlar & Test", icon: "award" },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col justify-between selection:bg-indigo-100 selection:text-indigo-900 font-sans">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 flex items-center justify-center text-white shadow-sm shadow-indigo-200">
              <Icon name="layers" className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-slate-900">
                  ML Paradigmalari:
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                  AIGrow Education
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Tasniflash (Classification) <span className="text-slate-300">vs</span> Regressiya (Regression)
              </p>
            </div>
          </div>

          {/* Badges & Glossary Quick Launch */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button 
              onClick={() => setGlossaryKey('discrete_continuous')}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
              Tasniflash: Toifalar (Diskret)
            </button>
            <button 
              onClick={() => setGlossaryKey('linear_formula')}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              Regressiya: Qiymatlar (Uzluksiz)
            </button>
            <button
              onClick={() => setGlossaryKey('supervised')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-sm"
            >
              <Icon name="helpCircle" className="w-4 h-4 text-emerald-400" />
              <span>Lug'at & Tushunchalar</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-100 flex overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-3 px-4 border-b-2 font-semibold text-sm whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? "border-indigo-600 text-indigo-600 bg-indigo-50/50"
                    : "border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300"
                }`}
              >
                <Icon name={tab.icon} className={`w-4 h-4 ${isActive ? "text-indigo-600" : "text-slate-400"}`} />
                {tab.title}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 0 && <Module1Theory setGlossaryKey={setGlossaryKey} />}
        {activeTab === 1 && <Module2Lab setGlossaryKey={setGlossaryKey} />}
        {activeTab === 2 && <Module3Metrics setGlossaryKey={setGlossaryKey} />}
        {activeTab === 3 && <Module4Quiz setGlossaryKey={setGlossaryKey} />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Interaktiv Data Science & Machine Learning Kursi</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-indigo-600 font-semibold">Tasniflash (Classification)</span>
            <span>•</span>
            <span className="text-amber-600 font-semibold">Regressiya (Regression)</span>
          </div>
        </div>
      </footer>

      {/* Glossary Modal */}
      {glossaryKey && (
        <GlossaryModal 
          item={GLOSSARY_ITEMS[glossaryKey]} 
          onClose={() => setGlossaryKey(null)} 
        />
      )}
    </div>
  );
}

// ==========================================
// MODULE 1: ASOSIY FARQ VA NAZARIYA
// ==========================================
function Module1Theory({ setGlossaryKey }) {
  const arenaExamples = [
    {
      id: 1,
      question: "Mijoz kelgusi oyda bank kreditini to'lay oladimi yoki yo'qmi?",
      type: "classification",
      output: "2 ta toifa: 'Ha' (Qaytaradi) yoki 'Yo'q' (Defolt)",
      explanation: "Natija sonli miqdor emas, balki ikki qat'iy sinfdan biriga (Ha/Yo'q) tegishli diskret xulosa bo'lgani uchun bu Tasniflash (Binary Classification) masalasidir.",
      badge: "Moliya & Bank",
    },
    {
      id: 2,
      question: "Toshkent shahridagi 85 m² xonadonning bozor narxini aniqlash",
      type: "regression",
      output: "Uzluksiz pul qiymati: Masalan $78,400 yoki $81,250",
      explanation: "Natija aniq dollar yoki so'm ko'rinishidagi uzluksiz son bo'ladi. Narx istalgan oraliqda o'zgarishi mumkin bo'lgani sababli bu Regressiya masalasidir.",
      badge: "Ko'chmas Mulk",
    },
    {
      id: 3,
      question: "Kelgan yangi elektron xat Spam yoki Foydali xat ekanligini ajratish",
      type: "classification",
      output: "2 ta kategoriya: 'Spam' yoki 'Inbox'",
      explanation: "Har bir xat qat'iy ravishda ma'lum qutiga tushadi. Hech qanday '24.5 dona spam' degan son bo'lmaydi — faqat kategoriya aniqlanadi.",
      badge: "Kiberxavfsizlik",
    },
    {
      id: 4,
      question: "Ertaga havo harorati necha daraja bo'lishini bashorat qilish",
      type: "regression",
      output: "Uzluksiz harorat: Masalan 24.6°C yoki 18.2°C",
      explanation: "Harorat termometrda uzluksiz o'zgaruvchi sonli fizik kattalikdir (masalan, 22.4°C). Shuning uchun bu aniq Regressiya hisoblanadi.",
      badge: "Gidrometeorologiya",
    },
    {
      id: 5,
      question: "Talabaning yakuniy test imtihonida to'playdigan aniq bali (0 dan 100 gacha)",
      type: "regression",
      output: "Sonli natija: Masalan 84.5 ball",
      explanation: "Agar 'O'tdi / Yiqildi' deb sinfga ajratsak tasniflash bo'lardi, lekin aniq sonli ballni bashorat qilish — bu Regressiyadir.",
      badge: "Ta'lim",
    },
    {
      id: 6,
      question: "Rentgen tasviriga qarab bemorda zotiljam (pnevmoniya) bor yoki yo'qligini aniqlash",
      type: "classification",
      output: "Tibbiy tashxis: 'Kasal' yoki 'Sog'lom'",
      explanation: "Bu yerda model toifani ajratadi: bemor rentgenida kasallik alomati mavjudmi yoki yo'qmi. Bu klassik tibbiy tasniflashdir.",
      badge: "Tibbiyot AI",
    },
    {
      id: 7,
      question: "Taksi chaqirganda haydovchi yetib kelishiga qancha daqiqa ketishini hisoblash",
      type: "regression",
      output: "Vaqt davomiyligi: Masalan 7.4 daqiqa",
      explanation: "Yetib kelish vaqti (ETA) — bu uzluksiz sonli kattalik. U yo'l tirbandligi, masofaga qarab doimiy o'zgaradi.",
      badge: "Transport & Logistika",
    },
    {
      id: 8,
      question: "Mijoz qaysi tarif rejasini tanlaydi: 'Standart', 'Premium' yoki 'Biznes'?",
      type: "classification",
      output: "Ko'p sinfli toifa: 3 ta reja variantlari",
      explanation: "Bu bir necha toifalar orasidan tanlash (Multi-class classification). Natija son emas, aniq tarif nomi bo'ladi.",
      badge: "Marketing",
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [score, setScore] = useState(0);

  const currentItem = arenaExamples[currentIndex];
  const hasAnsweredCurrent = userAnswers[currentItem.id] !== undefined;

  const handleChoice = (choice) => {
    if (hasAnsweredCurrent) return;
    const isCorrect = choice === currentItem.type;
    setUserAnswers(prev => ({ ...prev, [currentItem.id]: { choice, isCorrect } }));
    if (isCorrect) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (currentIndex < arenaExamples.length - 1) {
      setCurrentIndex(i => i + 1);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setUserAnswers({});
    setScore(0);
  };

  return (
    <div className="space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
          <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
          Modul 1: Poydevor va Asosiy Farq
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Machine Learning’ning Ikki Asosiy Qanoti
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Supervised Learning (Nazorat ostidagi ta'lim)da biz kompyuterga savol bilan birga to'g'ri javoblarni o'rgatamiz. 
          Lekin bu javoblar qanday shaklda bo'lishiga qarab barcha modellar ikki asosiy toifaga bo'linadi.
        </p>
      </div>

      {/* Side by side comparison cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Classification */}
        <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 border-l-4 border-l-indigo-600 bg-white shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
              Kategoriya / Guruh
            </span>
            <button 
              onClick={() => setGlossaryKey('discrete_continuous')}
              className="text-slate-400 hover:text-indigo-600"
            >
              <Icon name="helpCircle" className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-md shadow-indigo-200">
              <Icon name="target" className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Tasniflash</h3>
              <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider font-mono">Classification</span>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            Kiruvchi ma'lumotni oldindan belgilangan <strong>diskret (aniq) toifalarga</strong> ajratish. 
            Model har doim: <span className="text-indigo-700 font-semibold italic">"Bu qaysi sinfga tegishli?"</span> degan savolga javob beradi.
          </p>

          <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-700">
            <div><strong>Asosiy Savol:</strong> "Ushbu ob'ekt qaysi guruhga mansub? (A yoki B?)"</div>
            <div><strong>Chiqish Qiymati:</strong> Diskret sinflar (Spam / Muhim, Mushuk / It, Ha / Yo'q).</div>
            <div><strong>Mashhur modellar:</strong> Logistic Regression, Decision Tree Classifier, Random Forest.</div>
          </div>
        </div>

        {/* Regression */}
        <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 border-l-4 border-l-amber-500 bg-white shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
              Sonli Qiymat / Miqdor
            </span>
            <button 
              onClick={() => setGlossaryKey('linear_formula')}
              className="text-slate-400 hover:text-amber-600"
            >
              <Icon name="helpCircle" className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold text-xl shadow-md shadow-amber-200">
              <Icon name="trendingUp" className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Regressiya</h3>
              <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider font-mono">Regression</span>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            Ob'ektning <strong>uzluksiz sonli qiymatini (miqdorini)</strong> bashorat qilish. 
            Model har doim: <span className="text-amber-700 font-semibold italic">"Qancha? Necha pul? Necha daraja?"</span> degan savolga javob beradi.
          </p>

          <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-700">
            <div><strong>Asosiy Savol:</strong> "Ushbu ko'rsatkich qanchaga teng bo'ladi? (Uzluksiz son)"</div>
            <div><strong>Chiqish Qiymati:</strong> Cheksiz oraliqdagi son ($125,500, 24.5°C, 35 daqiqa).</div>
            <div><strong>Mashhur modellar:</strong> Linear Regression, Ridge, Decision Tree Regressor.</div>
          </div>
        </div>
      </div>

      {/* Sort & Predict Arena */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-indigo-100 text-indigo-800">
                Interaktiv Arena
              </span>
              <h3 className="text-xl font-bold text-slate-900">Saralash Arenasi: Qaysi biriga tegishli?</h3>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Har bir amaliy vaziyatni o'qing va uning to'g'ri paradigmasini tanlang.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-xs text-slate-500 font-medium">Natijangiz:</span>
              <div className="text-lg font-extrabold text-slate-900 font-mono">
                <span className="text-indigo-600">{score}</span> / {arenaExamples.length}
              </div>
            </div>
            <button
              onClick={handleReset}
              className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
              title="Qayta boshlash"
            >
              <Icon name="refresh" className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-indigo-600 h-full transition-all duration-300 rounded-full"
            style={{ width: `${((currentIndex + 1) / arenaExamples.length) * 100}%` }}
          />
        </div>

        {/* Active question card */}
        <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-6">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-700">
              Vaziyat {currentIndex + 1} / {arenaExamples.length}
            </span>
            <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
              {currentItem.badge}
            </span>
          </div>

          <h4 className="text-xl font-bold text-slate-900 leading-snug">
            "{currentItem.question}"
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <button
              disabled={hasAnsweredCurrent}
              onClick={() => handleChoice("classification")}
              className={`p-4 rounded-xl border-2 flex items-center justify-between font-bold text-sm transition-all ${
                hasAnsweredCurrent
                  ? currentItem.type === "classification"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : userAnswers[currentItem.id]?.choice === "classification"
                    ? "border-rose-400 bg-rose-50 text-rose-700"
                    : "border-slate-200 opacity-40 bg-white"
                  : "border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/50 text-slate-800 bg-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon name="target" className="w-4 h-4 text-indigo-600" />
                <span>Tasniflash (Classification)</span>
              </div>
            </button>

            <button
              disabled={hasAnsweredCurrent}
              onClick={() => handleChoice("regression")}
              className={`p-4 rounded-xl border-2 flex items-center justify-between font-bold text-sm transition-all ${
                hasAnsweredCurrent
                  ? currentItem.type === "regression"
                    ? "border-amber-500 bg-amber-50 text-amber-800"
                    : userAnswers[currentItem.id]?.choice === "regression"
                    ? "border-rose-400 bg-rose-50 text-rose-700"
                    : "border-slate-200 opacity-40 bg-white"
                  : "border-slate-200 hover:border-amber-500 hover:bg-amber-50/50 text-slate-800 bg-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon name="trendingUp" className="w-4 h-4 text-amber-600" />
                <span>Regressiya (Regression)</span>
              </div>
            </button>
          </div>

          {hasAnsweredCurrent && (
            <div className={`p-4 rounded-xl border ${
              userAnswers[currentItem.id].isCorrect
                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                : "bg-rose-50 border-rose-200 text-rose-900"
            }`}>
              <div className="font-bold text-sm mb-1">
                {userAnswers[currentItem.id].isCorrect ? "To'g'ri javob! Barakalla!" : "Xato tanlov. Tahlilni o'qing:"}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed mb-2">
                {currentItem.explanation}
              </p>
              <div className="text-xs font-semibold text-slate-600">
                Kutilgan Chiqish: <code className="bg-white px-2 py-0.5 rounded text-indigo-700 font-mono">{currentItem.output}</code>
              </div>
            </div>
          )}

          {hasAnsweredCurrent && (
            <div className="flex justify-end pt-2">
              {currentIndex < arenaExamples.length - 1 ? (
                <button
                  onClick={handleNext}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2"
                >
                  <span>Keyingi vaziyat</span>
                  <Icon name="arrowRight" className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleReset}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                >
                  Boshidan boshlash
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MODULE 2: VIZUAL LABORATORIYA
// ==========================================
function Module2Lab({ setGlossaryKey }) {
  const [viewMode, setViewMode] = useState("classification");

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Modul 2: Jonli Simulyator
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Vizual Laboratoriya: Qaror Chegarasi vs Qoldiq Chiziq
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Ikki model ma'lumotlarni qanday idrok etishini amalda sinab ko'ring.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 shrink-0">
          <button
            onClick={() => setViewMode("classification")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              viewMode === "classification"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Icon name="target" className="w-4 h-4" />
            <span>1. Tasniflash Chegarasi</span>
          </button>
          <button
            onClick={() => setViewMode("regression")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              viewMode === "regression"
                ? "bg-amber-500 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Icon name="trendingUp" className="w-4 h-4" />
            <span>2. Chiziqli Regressiya</span>
          </button>
        </div>
      </div>

      {viewMode === "classification" ? (
        <ClassificationPlayground setGlossaryKey={setGlossaryKey} />
      ) : (
        <RegressionPlayground setGlossaryKey={setGlossaryKey} />
      )}
    </div>
  );
}

function ClassificationPlayground() {
  const initialPoints = [
    { x: 70, y: 80, classType: 'A' },
    { x: 90, y: 120, classType: 'A' },
    { x: 120, y: 70, classType: 'A' },
    { x: 140, y: 130, classType: 'A' },
    { x: 80, y: 180, classType: 'A' },
    { x: 160, y: 90, classType: 'A' },
    { x: 260, y: 220, classType: 'B' },
    { x: 280, y: 160, classType: 'B' },
    { x: 310, y: 240, classType: 'B' },
    { x: 340, y: 190, classType: 'B' },
    { x: 250, y: 280, classType: 'B' },
    { x: 300, y: 130, classType: 'B' },
  ];

  const [points, setPoints] = useState(initialPoints);
  const [kNeighbors, setKNeighbors] = useState(3);
  const [latestPoint, setLatestPoint] = useState(null);
  const [nearestLines, setNearestLines] = useState([]);
  const svgRef = useRef(null);

  const handleCanvasClick = (e) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;

    const scaleX = 420 / rect.width;
    const scaleY = 320 / rect.height;
    const x = clientX * scaleX;
    const y = clientY * scaleY;

    const distances = points.map(p => ({
      ...p,
      dist: Math.hypot(p.x - x, p.y - y)
    }));

    distances.sort((a, b) => a.dist - b.dist);
    const topK = distances.slice(0, kNeighbors);

    const countA = topK.filter(p => p.classType === 'A').length;
    const countB = topK.filter(p => p.classType === 'B').length;
    const assignedClass = countA >= countB ? 'A' : 'B';

    const newPt = { x, y, classType: assignedClass, isNew: true, countA, countB };
    setLatestPoint(newPt);
    setNearestLines(topK.map(p => ({ fromX: x, fromY: y, toX: p.x, toY: p.y, classType: p.classType })));
    setPoints(prev => [...prev, newPt]);
  };

  const handleClear = () => {
    setPoints(initialPoints);
    setLatestPoint(null);
    setNearestLines([]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-8 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
          <div>
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span>
              KNN (K-Nearest Neighbors) Qaror Chegarasi
            </h3>
            <p className="text-xs text-slate-500">
              Maydonga bosing — yangi nuqta qo'shiladi va eng yaqin qo'shnilariga qarab toifaga ajratiladi!
            </p>
          </div>
          <button
            onClick={handleClear}
            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            Tozalash
          </button>
        </div>

        <div className="mt-4 relative bg-slate-50 rounded-xl border border-slate-200 overflow-hidden cursor-crosshair">
          <svg
            ref={svgRef}
            viewBox="0 0 420 320"
            className="w-full h-80 select-none block"
            onClick={handleCanvasClick}
          >
            <line x1="60" y1="310" x2="360" y2="20" stroke="#94a3b8" strokeWidth="2" strokeDasharray="6 4" />
            <text x="70" y="300" fill="#64748b" fontSize="10" fontWeight="bold">
              Qaror Chegarasi (Decision Boundary)
            </text>

            {nearestLines.map((line, idx) => (
              <line
                key={idx}
                x1={line.fromX}
                y1={line.fromY}
                x2={line.toX}
                y2={line.toY}
                stroke={line.classType === 'A' ? "#6366f1" : "#10b981"}
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
            ))}

            {points.map((pt, idx) => (
              <circle
                key={idx}
                cx={pt.x}
                cy={pt.y}
                r={pt.isNew ? 8 : 6}
                fill={pt.classType === 'A' ? "#4f46e5" : "#10b981"}
                stroke="#ffffff"
                strokeWidth="2"
              />
            ))}
          </svg>

          <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-xs bg-white/90 px-3 py-1.5 rounded-lg border border-slate-200">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 inline-block"></span>
                <strong className="text-slate-800">A Guruhi (Binafsha)</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                <strong className="text-slate-800">B Guruhi (Yashil)</strong>
              </span>
            </div>
            <span className="text-slate-400 font-medium">Maydonga bosing 👆</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 uppercase">
              Qo'shnilar soni (K = {kNeighbors})
            </label>
            <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-indigo-50 text-indigo-700">
              K = {kNeighbors}
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="7"
            step="2"
            value={kNeighbors}
            onChange={(e) => setKNeighbors(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
          <p className="text-xs text-slate-500 leading-relaxed">
            Yangi nuqta eng yaqin {kNeighbors} ta qo'shnining ovoz berish natijasiga qarab sinfga kiritiladi.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
            Bashorat Xulosasi
          </span>
          {latestPoint ? (
            <div className="space-y-3">
              <div className={`p-4 rounded-xl border ${
                latestPoint.classType === 'A' ? "bg-indigo-50 border-indigo-200 text-indigo-900" : "bg-emerald-50 border-emerald-200 text-emerald-900"
              }`}>
                <div className="text-xs uppercase font-semibold">Tanlangan Sinf:</div>
                <div className="text-lg font-extrabold">
                  {latestPoint.classType === 'A' ? "A Guruhi (Binafsha)" : "B Guruhi (Yashil)"}
                </div>
              </div>
              <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200">
                A guruhi ovozlari: <strong>{latestPoint.countA}</strong> | B guruhi: <strong>{latestPoint.countB}</strong>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-400 py-4 text-center">
              Maydonga bosib yangi nuqta qo'shing.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function RegressionPlayground() {
  const dataPoints = [
    { size: 50, price: 58 },
    { size: 65, price: 72 },
    { size: 80, price: 84 },
    { size: 95, price: 92 },
    { size: 110, price: 115 },
    { size: 130, price: 122 },
    { size: 150, price: 148 },
    { size: 175, price: 162 },
    { size: 190, price: 184 },
  ];

  const w = 0.82;
  const b = 22;

  const [selectedSize, setSelectedSize] = useState(105);
  const [showResiduals, setShowResiduals] = useState(true);

  const predictedPrice = (w * selectedSize + b).toFixed(1);

  const mapX = (size) => 50 + ((size - 40) / (210 - 40)) * 390;
  const mapY = (price) => 260 - ((price - 30) / (200 - 30)) * 220;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-8 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
          <div>
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              Chiziqli Regressiya: Uy Maydoni (m²) va Narxi ($k)
            </h3>
            <p className="text-xs text-slate-500">
              Optimal mos keluvchi chiziq formulasi: <span className="font-mono text-amber-700">y = wx + b</span>
            </p>
          </div>

          <button
            onClick={() => setShowResiduals(!showResiduals)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              showResiduals ? "bg-amber-50 text-amber-800 border-amber-300" : "bg-slate-50 text-slate-600 border-slate-200"
            }`}
          >
            Residuals: {showResiduals ? "Yoqilgan" : "O'chirilgan"}
          </button>
        </div>

        <div className="mt-4 relative bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
          <svg viewBox="0 0 480 300" className="w-full h-80 select-none block">
            <line x1="50" y1="260" x2="450" y2="260" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="50" y1="30" x2="50" y2="260" stroke="#cbd5e1" strokeWidth="1.5" />

            {[50, 80, 110, 140, 170, 200].map(sz => (
              <g key={sz}>
                <line x1={mapX(sz)} y1="260" x2={mapX(sz)} y2="265" stroke="#94a3b8" />
                <text x={mapX(sz)} y="278" fontSize="10" fill="#64748b" textAnchor="middle">{sz}m²</text>
              </g>
            ))}

            {[40, 80, 120, 160, 200].map(pr => (
              <g key={pr}>
                <line x1="45" y1={mapY(pr)} x2="50" y2={mapY(pr)} stroke="#94a3b8" />
                <text x="40" y={mapY(pr) + 3} fontSize="10" fill="#64748b" textAnchor="end">${pr}k</text>
              </g>
            ))}

            {showResiduals && dataPoints.map((pt, idx) => (
              <line
                key={idx}
                x1={mapX(pt.size)}
                y1={mapY(pt.price)}
                x2={mapX(pt.size)}
                y2={mapY(w * pt.size + b)}
                stroke="#ef4444"
                strokeWidth="2"
                strokeDasharray="3 2"
              />
            ))}

            <line
              x1={mapX(40)}
              y1={mapY(w * 40 + b)}
              x2={mapX(205)}
              y2={mapY(w * 205 + b)}
              stroke="#f59e0b"
              strokeWidth="3.5"
            />

            {dataPoints.map((pt, idx) => (
              <circle
                key={idx}
                cx={mapX(pt.size)}
                cy={mapY(pt.price)}
                r="5"
                fill="#0ea5e9"
                stroke="#ffffff"
                strokeWidth="2"
              />
            ))}

            <line
              x1={mapX(selectedSize)}
              y1="260"
              x2={mapX(selectedSize)}
              y2={mapY(predictedPrice)}
              stroke="#f59e0b"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <circle
              cx={mapX(selectedSize)}
              cy={mapY(predictedPrice)}
              r="8"
              fill="#f59e0b"
              stroke="#ffffff"
              strokeWidth="3"
            />
          </svg>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 uppercase">Uy maydoni (m²)</label>
            <span className="px-2.5 py-1 rounded text-xs font-bold font-mono bg-amber-50 text-amber-700">
              {selectedSize} m²
            </span>
          </div>
          <input
            type="range"
            min="45"
            max="200"
            value={selectedSize}
            onChange={(e) => setSelectedSize(Number(e.target.value))}
            className="w-full accent-amber-500"
          />
        </div>

        <div className="p-6 rounded-2xl bg-amber-50/40 border border-amber-200 shadow-sm space-y-3">
          <span className="text-xs font-bold text-amber-800 uppercase">Bashorat Narxi</span>
          <div className="text-3xl font-extrabold text-amber-600 font-mono">
            ${(Number(predictedPrice) * 1000).toLocaleString('en-US')}
          </div>
          <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs font-mono text-slate-700">
            y = 0.82 × {selectedSize} + 22 = <strong className="text-amber-700">{predictedPrice} ($k)</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MODULE 3: METRIKALAR & XATO KALKULYATORI
// ==========================================
function Module3Metrics({ setGlossaryKey }) {
  const [singleError, setSingleError] = useState(4);
  const baseErrors = [2, 1, 3, 2];
  const allErrors = [...baseErrors, singleError];

  const mae = (allErrors.reduce((acc, val) => acc + Math.abs(val), 0) / allErrors.length).toFixed(2);
  const mse = (allErrors.reduce((acc, val) => acc + Math.pow(val, 2), 0) / allErrors.length).toFixed(2);

  return (
    <div className="space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
          <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
          Modul 3: Baholash & Xatolarni O'lchash
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Modelni Qanday Baholaymiz?
        </h2>
        <p className="text-sm text-slate-600">
          Tasniflashda to'g'ri topilganlar soni o'lchansa, Regressiyada haqiqatdan qanchalik adashganlik hisoblanadi.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Classification Metrics */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 border-t-4 border-t-indigo-600 space-y-4 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">Tasniflash Metrikalari</h3>
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <strong>1. Accuracy:</strong> (TP + TN) / Jami taxminlar
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <strong>2. Precision:</strong> TP / (TP + FP) — Model "kasal" deganlarning qanchasi haqiqatan kasal?
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <strong>3. Recall:</strong> TP / (TP + FN) — Haqiqiy bemorlardan qanchasini topa oldik?
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <strong>4. F1-Score:</strong> Precision va Recall orasidagi garmonik o'rtacha.
            </div>
          </div>
        </div>

        {/* Regression Metrics */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 border-t-4 border-t-amber-500 space-y-4 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">Regressiya Metrikalari</h3>
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <strong>MAE:</strong> (1/n) × Σ |y - ŷ| — O'rtacha qancha dollarga adashdik?
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <strong>MSE:</strong> (1/n) × Σ (y - ŷ)² — Xatolarni kvadratga ko'tarib, katta xatolarni qattiq jazolaydi.
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <strong>RMSE:</strong> √(MSE) — O'lchov birligini asl dollarga qaytaradi.
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <strong>R² Score:</strong> Model ma'lumotni necha foizga tushundi (0 dan 1 gacha).
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Error Slider */}
      <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-6">
        <h3 className="text-lg font-bold text-slate-900">Interaktiv Xato Kalkulyatori: MAE vs MSE</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-3">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Bitta uyda adashish xatosi:</span>
              <span className="font-mono text-rose-600">{singleError}k $</span>
            </div>
            <input
              type="range"
              min="1"
              max="15"
              value={singleError}
              onChange={(e) => setSingleError(Number(e.target.value))}
              className="w-full accent-rose-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white border border-slate-200 text-center">
              <span className="text-xs text-slate-500 block">MAE:</span>
              <span className="text-2xl font-bold text-indigo-600 font-mono">${mae}k</span>
            </div>
            <div className="p-4 rounded-xl bg-white border border-rose-200 text-center">
              <span className="text-xs text-rose-500 block">MSE:</span>
              <span className="text-2xl font-bold text-rose-600 font-mono">{mse}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MODULE 4: ALGORITMLAR & QUIZ
// ==========================================
function Module4Quiz() {
  const quizQuestions = [
    {
      id: 1,
      question: "Tibbiy laboratoriya tahlillari asosida bemorda shamollash virusi bor yoki yo'qligini aniqlash qaysi turga kiradi?",
      options: [
        "Tasniflash (Classification)",
        "Chiziqli Regressiya (Linear Regression)",
        "Klasterlash (Clustering)",
        "Vaqt qatorlari tahlili"
      ],
      correctIndex: 0,
      explanation: "Natija faqat ikki toifadan ('Virus bor' yoki 'Virus yo'q') iborat diskret sinf bo'lgani sababli, bu Tasniflash masalasidir."
    },
    {
      id: 2,
      question: "Regressiya modelidagi 'Residual' (Qoldiq xato: y - ŷ) tushunchasi nimani anglatadi?",
      options: [
        "Modelning ishlash tezligini (sekundlarda)",
        "Haqiqiy qiymat bilan model bashorati orasidagi masofani (farqni)",
        "Ma'lumotlar bazasidagi qatorlar sonini",
        "Model xotirasining to'lib qolgan qismini"
      ],
      correctIndex: 1,
      explanation: "Qoldiq (Residual) — bu haqiqiy kuzatilgan qiymat (y) va model bergan taxmin (ŷ) orasidagi aniq sonli farqdir."
    },
    {
      id: 3,
      question: "Nega ba'zi muammolarda MAE o'rniga aynan MSE (Mean Squared Error) ishlatiladi?",
      options: [
        "MSE hisoblashni sekinlashtirish uchun",
        "Chunki MSE katta xatolarga juda qattiq jarima qo'llaydi",
        "MSE har doim manfiy son bo'lgani uchun",
        "MSE faqat matnli ma'lumotlarda ishlagani uchun"
      ],
      correctIndex: 1,
      explanation: "Xatolik kvadratga ko'tarilganda, katta xato favqulodda ulkan jarima keltiradi va model uni tuzatishga majbur bo'ladi."
    },
    {
      id: 4,
      question: "Logistic Regression modelining nomida 'Regression' so'zi bor bo'lsa-da, u aslida nima uchun ishlatiladi?",
      options: [
        "Uylarning narxini baholash uchun",
        "Tasniflash (Classification) masalalari uchun",
        "Faqat rasmlarni siqish uchun",
        "Uzluksiz haroratni topish uchun"
      ],
      correctIndex: 1,
      explanation: "Logistic Regression sigmoida funksiyasi orqali ob'ektni sinflarga (0 yoki 1) ajratuvchi mashhur Tasniflash modelidir."
    }
  ];

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (qId, idx) => {
    if (submitted) return;
    setSelectedAnswers(prev => ({ ...prev, [qId]: idx }));
  };

  const getScore = () => {
    let sc = 0;
    quizQuestions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctIndex) sc++;
    });
    return sc;
  };

  return (
    <div className="space-y-8">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
          <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
          Modul 4: Taqqoslash & Yakuniy Sinov
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Algoritmlar Solishtiruvi & Mini Test
        </h2>
      </div>

      <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-lg font-bold text-slate-900">Mini Quiz: 4 ta Savol</h3>
        <div className="space-y-6">
          {quizQuestions.map((q, idx) => {
            const userChoice = selectedAnswers[q.id];
            const isCorrect = userChoice === q.correctIndex;

            return (
              <div key={q.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                <div className="font-bold text-sm text-slate-900">{idx + 1}. {q.question}</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={optIdx}
                      disabled={submitted}
                      onClick={() => handleSelect(q.id, optIdx)}
                      className={`p-3 rounded-lg border text-xs text-left transition-all ${
                        submitted
                          ? optIdx === q.correctIndex
                            ? "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold"
                            : userChoice === optIdx
                            ? "border-rose-400 bg-rose-50 text-rose-800"
                            : "border-slate-200 bg-white opacity-40"
                          : userChoice === optIdx
                          ? "border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold"
                          : "border-slate-200 bg-white hover:bg-slate-100 text-slate-700"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {submitted && (
                  <div className={`p-3 rounded-lg text-xs ${isCorrect ? "bg-emerald-100/60 text-emerald-900" : "bg-rose-100/60 text-rose-900"}`}>
                    <strong>{isCorrect ? "To'g'ri!" : "Xato!"}</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex justify-end pt-4">
          {!submitted ? (
            <button
              onClick={() => setSubmitted(true)}
              disabled={Object.keys(selectedAnswers).length < quizQuestions.length}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs"
            >
              Natijani Ko'rish ({Object.keys(selectedAnswers).length}/{quizQuestions.length})
            </button>
          ) : (
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold text-slate-900">
                Ball: {getScore()} / {quizQuestions.length}
              </span>
              <button
                onClick={() => { setSubmitted(false); setSelectedAnswers({}); }}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
              >
                Qayta topshirish
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function GlossaryModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-2xl space-y-4 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
        >
          <Icon name="x" className="w-5 h-5" />
        </button>
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
          {item.badge}
        </span>
        <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
        <p className="text-xs text-slate-600 leading-relaxed">{item.explanation}</p>
        <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-amber-900">
          <strong>💡 Hayotiy O'xshatish:</strong> {item.analogy}
        </div>
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            Yopish
          </button>
        </div>
      </div>
    </div>
  );
}
