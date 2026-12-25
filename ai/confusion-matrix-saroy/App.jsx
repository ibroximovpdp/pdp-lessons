import React, { useState, useEffect } from 'react';

// ============================================================================
// QIROLLIK SAROYI: MASHINALI O'RGANISH & CONFUSION MATRIX (Adult Census Income)
// Clean White & Medieval Minimalist Design (Pure React + Tailwind CSS)
// ============================================================================

// Royal Sound generator using Web Audio API
class RoyalSoundEffects {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }
  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) this.ctx = new AudioContext();
    }
  }
  playNote(freq, type = 'sine', duration = 0.15, gainVal = 0.1) {
    if (!this.enabled || typeof window === 'undefined') return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {}
  }
  playSword() {
    if (!this.enabled) return;
    this.playNote(784, 'triangle', 0.1, 0.08);
    setTimeout(() => this.playNote(1046, 'sine', 0.2, 0.06), 70);
  }
  playFanfare() {
    if (!this.enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      setTimeout(() => this.playNote(freq, 'triangle', 0.25, 0.09), idx * 110);
    });
  }
  playClick() {
    this.playNote(440, 'sine', 0.06, 0.04);
  }
}

const sound = new RoyalSoundEffects();

const GLOSSARY = {
  fit: {
    title: "Modelni O'qitish (Fit / Mashq Qildirish)",
    analogy: "Qirollik ritsariga eski jangnomalar kitobini o'qitish.",
    desc: "Kompyuterga minglab fuqarolarning ma'lumotlari (yoshi, kasbi, maoshi) beriladi. Ritsar qaysi xususiyatlar odamni boy yoki oddiy qilishini o'z kallasiga 'qurol qilib' saqlab oladi."
  },
  predict: {
    title: "Bashorat Qilish (Predict / Hukm Chiqarish)",
    analogy: "Qal'a darvozasiga yangi kelgan musofirni ko'rib: 'Sen Zodagonsan!' deb hukm chiqarish.",
    desc: "O'qitilgan ritsar yangi odamni ko'radi va o'rgangan qoidalariga asoslanib uning daromadi >50K yoki <=50K ekanini bashorat qiladi."
  },
  confusion_matrix: {
    title: "Chalkashlik Matritsasi (Confusion Matrix)",
    analogy: "Ritsarning saroy qo'riqchiligidagi hisobot jadvali.",
    desc: "Model qayerda to'g'ri topdi va qayerda adashganini (kimni kim deb o'ylaganini) ko'rsatuvchi 2x2 o'lchamli qat'iy tekshiruv oynasi."
  },
  tp: {
    title: "True Positive (Haqiqiy Musbat - TP)",
    analogy: "Saroyga haqiqiy Aslzoda keldi va ritsar uni to'g'ri tanib, ehtirom bilan kutib oldi.",
    desc: "Fuqaro haqiqatdan ham Zodagon (>50K) edi, va model ham uni 'Zodagon' deb to'g'ri bashorat qildi."
  },
  tn: {
    title: "True Negative (Haqiqiy Manfiy - TN)",
    analogy: "Darvozaga oddiy dehqon keldi va ritsar uni adashmay oddiy fuqaro deb o'z yo'liga kuzatdi.",
    desc: "Fuqaro haqiqatda oddiy fuqaro (<=50K) edi, va model ham uni to'g'ri 'Oddiy fuqaro' deb baholadi."
  },
  fp: {
    title: "False Positive (Soxta Musbat - 1-tur xatosi)",
    analogy: "Oddiy qallob chiroyli kiyim kiyib keldi va laqma ritsar uni 'Aslzoda' deb saroyga kiritib yubordi!",
    desc: "Aslida kambag'al yoki o'rtahol (<=50K), lekin model xato qilib uni 'Boy (>50K)' deb hisobladi."
  },
  fn: {
    title: "False Negative (Soxta Manfiy - 2-tur xatosi)",
    analogy: "Haqiqiy shahzoda kiyimini chang bosib kelganida, shafqatsiz soqchi uni tanimay qasrdan haydadi!",
    desc: "Aslida u Zodagon (>50K) edi, lekin model uni oddiy xalq (<=50K) deb rad etdi. Bu biznesda katta yo'qotishlarga olib kelishi mumkin."
  },
  accuracy: {
    title: "Aniqlik (Accuracy)",
    analogy: "Ritsarning jami 100 ta hukmidan nechtasi to'g'ri chiqqani.",
    desc: "Jami to'g'ri topilganlar (TP + TN) ning barcha tekshiruvlarga nisbati. DIQQAT: Agar xalqning 95% kambag'al bo'lsa, dangasa ritsar hammani 'kambag'al' deb 95% aniqlik olishi mumkin, ammo birorta boyni topa olmaydi!"
  },
  precision: {
    title: "Ishonchlilik (Precision)",
    analogy: "'Men bu odamni Zodagon deb e'lon qilaman!' deganida, ritsarning so'zi qanchalik haqiqatga yaqinligi.",
    desc: "Ritsar 'Zodagon' deb aytgan odamlarining qanchasi chindan ham boy bo'lib chiqdi? (TP / (TP + FP))."
  },
  recall: {
    title: "Qamrov / Hushyorlik (Recall)",
    analogy: "Qirollikdagi jami mavjud barcha boylarning nechtasini ritsar ushlay oldi?",
    desc: "Qirollikdagi haqiqiy boylarning qancha qismini model topa bildi, nechtasini ko'zdan qochirdi? (TP / (TP + FN))."
  },
  f1: {
    title: "F1-Ball (Muvozanat mezoni)",
    analogy: "Ritsarning ham qurol kuchi (Precision), ham qalqon himoyasi (Recall) orasidagi muvozanat.",
    desc: "Precision va Recall ning garmonik o'rtachasi. Agar bu ko'rsatkich yuqori bo'lsa, model deyarli adashmaydi."
  }
};

const MOCK_CITIZENS = [
  { name: "Ser Alister (Vazir)", age: 48, education: "Doctorate", occupation: "Exec-managerial", marital: "Married-civ-spouse", hours: 55 },
  { name: "Bredli (O'rmonchi)", age: 24, education: "HS-grad", occupation: "Farming-fishing", marital: "Never-married", hours: 38 },
  { name: "Lady Eleonora (Olima)", age: 39, education: "Masters", occupation: "Prof-specialty", marital: "Married-civ-spouse", hours: 45 },
  { name: "Robin (Hunarmand)", age: 31, education: "Some-college", occupation: "Craft-repair", marital: "Divorced", hours: 40 }
];

function ExplainBadge({ termKey, label = "?" }) {
  const [isOpen, setIsOpen] = useState(false);
  const item = GLOSSARY[termKey];
  if (!item) return null;

  return (
    <span className="relative inline-block ml-1.5 align-middle">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          sound.playClick();
          setIsOpen(!isOpen);
        }}
        className="w-5 h-5 rounded-full bg-amber-100 hover:bg-amber-500 text-amber-800 hover:text-white border border-amber-400 text-xs font-bold flex items-center justify-center transition-all shadow-sm hover:scale-110 focus:outline-none"
        title="Sodda tilda tushuntirish"
      >
        {label}
      </button>

      {isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
          onClick={() => setIsOpen(false)}
        >
          <div 
            className="bg-white rounded-2xl border-2 border-amber-400 p-6 max-w-md w-full shadow-2xl relative text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-stone-200 pb-3 mb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📜</span>
                <h4 className="font-serif font-bold text-rose-900 text-lg leading-tight">
                  {item.title}
                </h4>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-stone-400 hover:text-rose-900 p-1 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3.5 mb-3">
              <div className="text-xs uppercase font-bold tracking-wider text-amber-700 mb-1 flex items-center gap-1.5">
                <span>⚔️</span> Qirollik Hayotiy O'xshatishi:
              </div>
              <p className="text-sm font-medium text-stone-800 italic">
                "{item.analogy}"
              </p>
            </div>

            <p className="text-sm text-stone-700 leading-relaxed">
              {item.desc}
            </p>

            <div className="mt-4 pt-3 border-t border-stone-100 flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-1.5 bg-rose-900 hover:bg-rose-800 text-white rounded-lg text-xs font-bold tracking-wide transition-all"
              >
                Tushunarli, Davom Etamiz!
              </button>
            </div>
          </div>
        </div>
      )}
    </span>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('predict');
  const [soundMuted, setSoundMuted] = useState(false);

  useEffect(() => {
    sound.enabled = !soundMuted;
  }, [soundMuted]);

  return (
    <div className="min-h-screen bg-white text-stone-900 font-sans selection:bg-amber-200 selection:text-rose-900 antialiased">
      {/* Top Header */}
      <header className="border-b border-stone-200 bg-white/95 sticky top-0 z-40 backdrop-blur-md shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-900 to-rose-950 flex items-center justify-center text-amber-400 shadow-md border border-amber-400/50">
              <span className="text-2xl">👑</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-300">
                  Adult Census 1994
                </span>
                <span className="text-xs text-stone-500 font-mono">ML Arena</span>
              </div>
              <h1 className="font-serif font-bold text-xl sm:text-2xl text-rose-900 tracking-tight">
                Qirollik Kengashi: Mashinali O'rganish
              </h1>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 bg-stone-100 p-1.5 rounded-xl border border-stone-200">
            <button
              onClick={() => { sound.playClick(); setActiveTab('predict'); }}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'predict' ? 'bg-white text-rose-900 shadow-sm border border-amber-300/80' : 'text-stone-700 hover:text-rose-900'
              }`}
            >
              <span>🏰</span> Zodagonmi yoki Fuqaro?
            </button>
            <button
              onClick={() => { sound.playClick(); setActiveTab('matrix'); }}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'matrix' ? 'bg-white text-rose-900 shadow-sm border border-amber-300/80' : 'text-stone-700 hover:text-rose-900'
              }`}
            >
              <span>⚔️</span> Confusion Matrix (2x2)
            </button>
            <button
              onClick={() => { sound.playClick(); setActiveTab('models'); }}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'models' ? 'bg-white text-rose-900 shadow-sm border border-amber-300/80' : 'text-stone-700 hover:text-rose-900'
              }`}
            >
              <span>🛡️</span> Ritsarlar (Python)
            </button>
            <button
              onClick={() => { sound.playClick(); setActiveTab('glossary'); }}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'glossary' ? 'bg-white text-rose-900 shadow-sm border border-amber-300/80' : 'text-stone-700 hover:text-rose-900'
              }`}
            >
              <span>📜</span> Qirollik Lug'ati
            </button>
          </nav>

          {/* Audio toggle */}
          <button
            onClick={() => {
              const next = !soundMuted;
              setSoundMuted(next);
              if (!next) sound.playFanfare();
            }}
            className={`p-2.5 rounded-xl border text-sm font-semibold flex items-center gap-1.5 transition-all ${
              !soundMuted ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-stone-100 border-stone-300 text-stone-500'
            }`}
          >
            <span>{soundMuted ? '🔇' : '🔔'}</span>
            <span className="hidden sm:inline text-xs font-mono">{soundMuted ? "Ovozsiz" : "Qirollik Sadolari"}</span>
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        {activeTab === 'predict' && <ModulePredict />}
        {activeTab === 'matrix' && <ModuleMatrix />}
        {activeTab === 'models' && <ModuleModels />}
        {activeTab === 'glossary' && <ModuleGlossary />}
      </main>
    </div>
  );
}

// Module 1: Income Prediction
function ModulePredict() {
  const [age, setAge] = useState(42);
  const [education, setEducation] = useState('Bachelors');
  const [occupation, setOccupation] = useState('Exec-managerial');
  const [maritalStatus, setMaritalStatus] = useState('Married-civ-spouse');
  const [hoursPerWeek, setHoursPerWeek] = useState(45);
  const [selectedKnight, setSelectedKnight] = useState('rf');
  const [isThinking, setIsThinking] = useState(false);
  const [prediction, setPrediction] = useState(null);

  const eduOptions = [
    { label: "Boshlang'ich (7-8 sinf)", val: '7th-8th', num: 4 },
    { label: "O'rta maktab (HS-grad)", val: 'HS-grad', num: 9 },
    { label: "Kollej / Litsey (Some-college)", val: 'Some-college', num: 10 },
    { label: "Bakalavr (Bachelors)", val: 'Bachelors', num: 13 },
    { label: "Magistr (Masters)", val: 'Masters', num: 14 },
    { label: "Fan Doktori (Doctorate)", val: 'Doctorate', num: 16 },
  ];

  const occOptions = [
    { label: "Vazir / Saroy Rahbari (Exec-managerial)", val: 'Exec-managerial', weight: 35 },
    { label: "Olim / Mutaxassis (Prof-specialty)", val: 'Prof-specialty', weight: 32 },
    { label: "Savdogar / Tijoratchi (Sales)", val: 'Sales', weight: 15 },
    { label: "Hunarmand / Usta (Craft-repair)", val: 'Craft-repair', weight: 10 },
    { label: "Dehqon / Bog'bon (Farming-fishing)", val: 'Farming-fishing', weight: -10 },
    { label: "Xizmatkor (Handlers-cleaners)", val: 'Handlers-cleaners', weight: -20 },
  ];

  const maritalOptions = [
    { label: "Turmush qurgan (Oila boshlig'i - Married)", val: 'Married-civ-spouse', weight: 30 },
    { label: "Hech qachon uylanmagan (Never-married)", val: 'Never-married', weight: -10 },
    { label: "Ajrashgan (Divorced)", val: 'Divorced', weight: -5 },
  ];

  const runPrediction = () => {
    sound.playSword();
    setIsThinking(true);
    setPrediction(null);

    setTimeout(() => {
      let score = 0;
      if (age >= 38 && age <= 60) score += 28;
      else if (age >= 30 && age < 38) score += 16;
      else if (age > 60) score += 10;
      else score -= 12;

      const selectedEdu = eduOptions.find(e => e.val === education);
      const eduScore = ((selectedEdu ? selectedEdu.num : 9) - 9) * 6;
      score += eduScore;

      const selectedOcc = occOptions.find(o => o.val === occupation);
      score += (selectedOcc ? selectedOcc.weight : 0);

      const selectedMar = maritalOptions.find(m => m.val === maritalStatus);
      score += (selectedMar ? selectedMar.weight : 0);

      if (hoursPerWeek >= 45) score += 15;
      else if (hoursPerWeek >= 40) score += 5;
      else score -= 15;

      let jitter = selectedKnight === 'dt' ? (score > 35 ? 12 : -12) : 0;
      let rawProb = 1 / (1 + Math.exp(-(score + jitter - 28) / 18));
      let finalProb = Math.min(0.98, Math.max(0.02, rawProb));
      let isNoble = finalProb >= 0.50;

      setPrediction({
        isNoble,
        probability: Math.round(finalProb * 100),
        incomeClass: isNoble ? ">50K $ (Zodagon)" : "<=50K $ (Oddiy Fuqaro)",
        factors: [
          { name: "Ta'lim Darajasi", impact: eduScore > 10 ? "Katta ijobiy" : "O'rtacha", positive: eduScore >= 0 },
          { name: "Mansab & Kasb", impact: (selectedOcc?.weight || 0) > 10 ? "Yuqori ta'sir" : "Oddiy", positive: (selectedOcc?.weight || 0) >= 0 },
          { name: "Oilaviy Maqom", impact: maritalStatus === 'Married-civ-spouse' ? "Oila boshlig'i" : "Past", positive: maritalStatus === 'Married-civ-spouse' },
          { name: "Haftalik Mehnat", impact: `${hoursPerWeek} soat/hafta`, positive: hoursPerWeek >= 40 }
        ]
      });
      setIsThinking(false);
      if (isNoble) sound.playFanfare();
    }, 1000);
  };

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-50 via-white to-rose-50 rounded-2xl p-6 sm:p-8 border border-amber-300 shadow-sm">
        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-900 text-white">
          Modul 1: Klassifikatsiya Sinovi
        </span>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-rose-900 mt-2">
          Zodagon yoki Oddiy Fuqaro? (Income Prediction)
        </h2>
        <p className="text-stone-700 mt-2 leading-relaxed">
          Adult Census ma'lumotlariga ko'ra fuqaroning xususiyatlarini kiriting. Sun'iy intellekt ritsarlari uning daromadi <strong>&gt;50K (Zodagon)</strong> yoki <strong>&lt;=50K (Oddiy Fuqaro)</strong> ekanini 
          <span className="font-semibold text-rose-900"> bashorat qiladi</span>
          <ExplainBadge termKey="predict" />!
        </p>

        <div className="mt-4 pt-3 border-t border-amber-200/60 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-stone-700 uppercase">⚡ Shablonlar:</span>
          {MOCK_CITIZENS.map((c, i) => (
            <button
              key={i}
              onClick={() => {
                sound.playClick();
                setAge(c.age);
                setEducation(c.education);
                setOccupation(c.occupation);
                setMaritalStatus(c.marital);
                setHoursPerWeek(c.hours);
                setPrediction(null);
              }}
              className="px-3 py-1 bg-white hover:bg-amber-100 text-stone-800 border border-amber-300 rounded-lg text-xs font-medium"
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl border-2 border-stone-200 p-6 sm:p-7 shadow-sm">
          <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-6">
            <h3 className="font-serif font-bold text-lg text-rose-900 flex items-center gap-2">
              <span>📜</span> Fuqaroning Shaxsiy Kitobchasi
            </h3>
            <span className="text-xs text-stone-500 font-mono">Xususiyatlar (Features)</span>
          </div>

          <div className="space-y-5">
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-sm font-bold text-stone-800">
                  🎂 Fuqaro Yoshi: <span className="ml-2 font-mono text-rose-900 font-extrabold">{age} yosh</span>
                </label>
              </div>
              <input
                type="range"
                min="18"
                max="90"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-rose-900"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-stone-800 mb-1.5">🎓 Ta'lim Darajasi:</label>
              <select
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm"
              >
                {eduOptions.map((opt) => (
                  <option key={opt.val} value={opt.val}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-stone-800 mb-1.5">🛡️ Kasbi (Occupation):</label>
              <select
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm"
              >
                {occOptions.map((opt) => (
                  <option key={opt.val} value={opt.val}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-stone-800 mb-1.5">💍 Oilaviy Holati:</label>
              <select
                value={maritalStatus}
                onChange={(e) => setMaritalStatus(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm"
              >
                {maritalOptions.map((opt) => (
                  <option key={opt.val} value={opt.val}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-bold text-stone-800 block mb-1.5">
                ⏳ Haftalik Mehnat: <span className="font-mono text-rose-900 font-extrabold">{hoursPerWeek} soat</span>
              </label>
              <input
                type="range"
                min="10"
                max="80"
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
              />
            </div>

            <div className="pt-3 border-t border-stone-200">
              <label className="block text-sm font-bold text-stone-800 mb-2">⚔️ Hukm chiqaruvchi Ritsar (Model):</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedKnight('rf')}
                  className={`p-2.5 rounded-xl border text-center ${
                    selectedKnight === 'rf' ? 'border-amber-500 bg-amber-50' : 'border-stone-200 bg-white'
                  }`}
                >
                  <div className="text-xl">🌲</div>
                  <div className="text-xs font-bold mt-1">Random Forest</div>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedKnight('dt')}
                  className={`p-2.5 rounded-xl border text-center ${
                    selectedKnight === 'dt' ? 'border-rose-600 bg-rose-50' : 'border-stone-200 bg-white'
                  }`}
                >
                  <div className="text-xl">🛡️</div>
                  <div className="text-xs font-bold mt-1">Decision Tree</div>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedKnight('knn')}
                  className={`p-2.5 rounded-xl border text-center ${
                    selectedKnight === 'knn' ? 'border-indigo-500 bg-indigo-50' : 'border-stone-200 bg-white'
                  }`}
                >
                  <div className="text-xl">🏹</div>
                  <div className="text-xs font-bold mt-1">KNN</div>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={runPrediction}
              disabled={isThinking}
              className="w-full mt-4 py-3.5 rounded-xl bg-gradient-to-r from-rose-900 to-rose-800 text-amber-200 font-serif font-bold text-base shadow-lg hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2 border border-amber-400"
            >
              {isThinking ? "Ritsar tahlil qilmoqda..." : "⚔️ BASHORAT QILISH (HUKM CHIQARILSIN!) 📜"}
            </button>
          </div>
        </div>

        {/* Right Result Card */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center min-h-[480px]">
          {isThinking ? (
            <div className="text-center p-8 bg-white border-2 border-amber-300 rounded-2xl shadow-xl w-full max-w-sm">
              <div className="text-5xl mb-3 animate-spin">🗡️</div>
              <h4 className="font-serif font-bold text-rose-900">Ritsarlar Kengashi Bahslashmoqda...</h4>
            </div>
          ) : prediction ? (
            <div className="w-full bg-white rounded-2xl border-4 border-amber-400 p-6 sm:p-7 shadow-xl relative text-left">
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-700 font-serif">
                QIROLLIK FARMONI
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-black text-rose-900 mt-1">
                {prediction.isNoble ? "ZODAGON (ASLZODA)" : "ODDIY FUQARO"}
              </h3>
              <div className="mt-2 text-xs font-mono font-bold">
                Sinif: <span className={prediction.isNoble ? "text-emerald-700" : "text-amber-700"}>{prediction.incomeClass}</span>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-stone-50 border border-stone-200">
                <div className="flex justify-between items-center text-xs font-bold text-stone-700 mb-1">
                  <span>Ritsarning Ishonch Darajasi:</span>
                  <span className="font-mono text-sm text-rose-900">{prediction.probability}%</span>
                </div>
                <div className="w-full bg-stone-200 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${prediction.isNoble ? 'bg-gradient-to-r from-amber-500 to-rose-700' : 'bg-stone-600'}`}
                    style={{ width: `${prediction.probability}%` }}
                  ></div>
                </div>
              </div>

              <div className="mt-5 space-y-2 text-xs">
                <div className="font-bold text-stone-700 uppercase">Ta'sir qilgan omillar:</div>
                {prediction.factors.map((f, i) => (
                  <div key={i} className="flex justify-between p-1.5 bg-stone-50 rounded border border-stone-100">
                    <span>{f.name}</span>
                    <strong className={f.positive ? 'text-emerald-700' : 'text-stone-500'}>{f.impact}</strong>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center p-8 bg-stone-50 border-2 border-dashed border-stone-300 rounded-2xl w-full max-w-sm">
              <div className="text-5xl mb-3 text-stone-400">🛡️</div>
              <h4 className="font-serif font-bold text-stone-800">Hukm Kutmoqda</h4>
              <p className="text-xs text-stone-500 mt-2">Ma'lumotlarni to'ldirib, bashorat qilish tugmasini bosing.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Module 2: Confusion Matrix
function ModuleMatrix() {
  const [tp, setTp] = useState(1600);
  const [fp, setFp] = useState(400);
  const [fn, setFn] = useState(800);
  const [tn, setTn] = useState(7200);

  const total = tp + fp + fn + tn;
  const accuracy = total > 0 ? (tp + tn) / total : 0;
  const precision = (tp + fp) > 0 ? tp / (tp + fp) : 0;
  const recall = (tp + fn) > 0 ? tp / (tp + fn) : 0;
  const f1 = (precision + recall) > 0 ? 2 * (precision * recall) / (precision + recall) : 0;

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-rose-50 via-white to-amber-50 rounded-2xl p-6 sm:p-8 border border-rose-200 shadow-sm">
        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-600 text-white">
          Modul 2: 2x2 Chalkashlik Arenasi
        </span>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-rose-900 mt-2 flex items-center">
          Chalkashlik Matritsasi (Confusion Matrix)
          <ExplainBadge termKey="confusion_matrix" />
        </h2>
        <p className="text-stone-700 mt-2">
          Qal'a darvozasi qo'riqchisi kimni to'g'ri kiritdi va kimni xato haydadi? 
        </p>

        <div className="mt-4 pt-3 border-t border-stone-200 flex flex-wrap gap-2">
          <button
            onClick={() => { setTp(1600); setFp(400); setFn(800); setTn(7200); }}
            className="px-3 py-1 bg-white hover:bg-stone-100 text-stone-900 border border-stone-300 rounded-lg text-xs font-semibold"
          >
            ⚖️ Muvozanatli Adult Census
          </button>
          <button
            onClick={() => { setTp(0); setFp(0); setFn(2400); setTn(7600); }}
            className="px-3 py-1 bg-rose-100 hover:bg-rose-200 text-rose-950 border border-rose-300 rounded-lg text-xs font-bold"
          >
            ⚠️ "Dangasa Ritsar" (Accuracy Tuzog'i!)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Matrix Grid */}
        <div className="lg:col-span-7 bg-white rounded-2xl border-2 border-stone-200 p-6 shadow-sm">
          <h3 className="font-serif font-bold text-lg text-rose-900 mb-4 flex items-center gap-2">
            <span>🏰</span> 2x2 Hukmlar Maydoni (Jami: {total.toLocaleString()})
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-xl border-2 bg-emerald-50/50 border-emerald-300">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-emerald-800">TP (True Positive) <ExplainBadge termKey="tp" /></span>
                <span>🎉</span>
              </div>
              <div className="text-2xl font-mono font-black text-emerald-900 my-1">{tp}</div>
              <div className="text-[11px] text-emerald-800">Haqiqiy Zodagon to'g'ri tanildi</div>
            </div>

            <div className="p-4 rounded-xl border-2 bg-amber-50/50 border-amber-300">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-amber-800">FP (False Positive) <ExplainBadge termKey="fp" /></span>
                <span>⚠️</span>
              </div>
              <div className="text-2xl font-mono font-black text-amber-900 my-1">{fp}</div>
              <div className="text-[11px] text-amber-800">Soxta Aslzoda (1-tur xatosi)</div>
            </div>

            <div className="p-4 rounded-xl border-2 bg-rose-50/50 border-rose-300">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-rose-800">FN (False Negative) <ExplainBadge termKey="fn" /></span>
                <span>❌</span>
              </div>
              <div className="text-2xl font-mono font-black text-rose-900 my-1">{fn}</div>
              <div className="text-[11px] text-rose-800">Haqiqiy Aslzoda quvib solindi (2-tur)</div>
            </div>

            <div className="p-4 rounded-xl border-2 bg-blue-50/50 border-blue-300">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-blue-800">TN (True Negative) <ExplainBadge termKey="tn" /></span>
                <span>✅</span>
              </div>
              <div className="text-2xl font-mono font-black text-blue-900 my-1">{tn}</div>
              <div className="text-[11px] text-blue-800">Oddiy fuqaro to'g'ri kuzatildi</div>
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border-2 border-stone-200 p-5 shadow-xs">
            <div className="flex justify-between items-center">
              <span className="font-serif font-bold text-sm">Aniqlik (Accuracy) <ExplainBadge termKey="accuracy" /></span>
              <span className="font-mono text-xl font-black text-rose-900">{(accuracy * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-stone-200 h-2 rounded-full mt-2">
              <div className="bg-rose-900 h-full rounded-full" style={{ width: `${accuracy * 100}%` }}></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-2 border-stone-200 p-5 shadow-xs">
            <div className="flex justify-between items-center">
              <span className="font-serif font-bold text-sm">Ishonchlilik (Precision) <ExplainBadge termKey="precision" /></span>
              <span className="font-mono text-xl font-black text-amber-700">{(precision * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-stone-200 h-2 rounded-full mt-2">
              <div className="bg-amber-600 h-full rounded-full" style={{ width: `${precision * 100}%` }}></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-2 border-stone-200 p-5 shadow-xs">
            <div className="flex justify-between items-center">
              <span className="font-serif font-bold text-sm">Qamrov (Recall) <ExplainBadge termKey="recall" /></span>
              <span className="font-mono text-xl font-black text-blue-700">{(recall * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-stone-200 h-2 rounded-full mt-2">
              <div className="bg-blue-600 h-full rounded-full" style={{ width: `${recall * 100}%` }}></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-2 border-stone-200 p-5 shadow-xs">
            <div className="flex justify-between items-center">
              <span className="font-serif font-bold text-sm">F1-Ball <ExplainBadge termKey="f1" /></span>
              <span className="font-mono text-xl font-black text-purple-700">{(f1 * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-stone-200 h-2 rounded-full mt-2">
              <div className="bg-purple-600 h-full rounded-full" style={{ width: `${f1 * 100}%` }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Module 3: Models & Code
function ModuleModels() {
  return (
    <div className="space-y-6">
      <div className="bg-white border-2 border-stone-200 rounded-2xl p-6">
        <h2 className="text-2xl font-serif font-bold text-rose-900">Python Scikit-Learn Kodlari</h2>
        <p className="text-stone-600 text-sm mt-1">Random Forest va Decision Tree modellari qanday quriladi?</p>

        <div className="mt-4 bg-stone-900 text-stone-100 rounded-xl p-5 font-mono text-xs overflow-x-auto leading-relaxed">
          <pre>{`from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier

# 1. Random Forest modeli
rf_model = RandomForestClassifier(n_estimators=100, max_depth=10, random_state=42)
rf_model.fit(X_train, y_train)
predictions = rf_model.predict(X_test)

# 2. Decision Tree modeli
dt_model = DecisionTreeClassifier(max_depth=5, random_state=42)
dt_model.fit(X_train, y_train)`}</pre>
        </div>
      </div>
    </div>
  );
}

// Module 4: Glossary
function ModuleGlossary() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {Object.entries(GLOSSARY).map(([key, item]) => (
        <div key={key} className="bg-white border-2 border-stone-200 p-5 rounded-2xl">
          <h3 className="font-serif font-bold text-rose-900 text-base">{item.title}</h3>
          <p className="text-xs text-amber-800 italic mt-1 bg-amber-50 p-2 rounded">"{item.analogy}"</p>
          <p className="text-xs text-stone-700 mt-2">{item.desc}</p>
        </div>
      ))}
    </div>
  );
}
