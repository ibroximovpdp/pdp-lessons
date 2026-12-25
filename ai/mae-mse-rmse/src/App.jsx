import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, FlaskConical, Code2, Trophy, ChevronRight, Info,
  ArrowRight, CheckCircle2, XCircle, Sparkles, GripVertical,
  ToggleLeft, ToggleRight, Play, RotateCcw, HelpCircle, Lightbulb,
  Target, TrendingUp, AlertTriangle, Award
} from 'lucide-react';
import confetti from 'canvas-confetti';

/* ───── constants ───── */
const TABS = [
  { id: 'theory', label: '1. Nazariya', sublabel: 'Tushunish', icon: BookOpen, color: '#2563eb' },
  { id: 'practice', label: '2. Interaktiv Praktika', sublabel: 'Laboratoriya', icon: FlaskConical, color: '#ff4d4f' },
  { id: 'code', label: '3. Kod Tahlili', sublabel: 'Code Explorer', icon: Code2, color: '#7c3aed' },
  { id: 'quiz', label: '4. Bilimni Tekshirish', sublabel: 'Mini Test', icon: Trophy, color: '#10b981' },
];

const BLUE = '#2563eb';
const RED = '#ff4d4f';
const GREEN = '#10b981';
const PURPLE = '#7c3aed';

/* ───── Utility: animated counter ───── */
function AnimatedNumber({ value, decimals = 2, color = '#000' }) {
  const [display, setDisplay] = useState(value);
  const rafRef = useRef(null);
  const prevRef = useRef(value);

  useEffect(() => {
    const from = prevRef.current;
    const to = value;
    prevRef.current = value;
    const start = performance.now();
    const duration = 400;

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(from + (to - from) * eased);
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value]);

  return (
    <motion.span
      style={{ color, fontVariantNumeric: 'tabular-nums' }}
      className="font-bold text-2xl"
    >
      {display.toFixed(decimals)}
    </motion.span>
  );
}

/* ───── Tooltip ───── */
function Tooltip({ text, children, color = PURPLE }) {
  const [show, setShow] = useState(false);
  return (
    <span className="relative inline-block">
      <span
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        className="cursor-help"
      >
        {children}
      </span>
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg text-white text-xs whitespace-nowrap shadow-lg"
            style={{ backgroundColor: color }}
          >
            {text}
            <div
              className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0"
              style={{
                borderLeft: '6px solid transparent',
                borderRight: '6px solid transparent',
                borderTop: `6px solid ${color}`,
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}

/* ───────────────────────────────────────────
   TAB 1  —  NAZARIYA (Theory)
   ─────────────────────────────────────────── */
function TheoryTab() {
  const [expandedCard, setExpandedCard] = useState(null);

  const cards = [
    {
      key: 'mae',
      title: 'MAE — Adolatli Chizg\'ich',
      subtitle: 'Mean Absolute Error',
      color: BLUE,
      icon: Target,
      formula: 'MAE = (1/n) · Σ|yᵢ − ŷᵢ|',
      points: [
        'Har bir xatoning mutlaq qiymati |y − ŷ| olinadi',
        'Kichik va katta xatolarni teng ko\'radi — "adolatli"',
        'Natija asl birlikda: dollar yoki ball',
        'Oson tushuniladigan, sodda metrika',
      ],
      example: 'Agar bashorat 5 ball xato qilsa → xato = 5. Agar 10 ball xato qilsa → xato = 10. Hech qanday "jazo" yo\'q — oddiy o\'rtacha.',
      analogy: '📏 Chizg\'ich bilan xatoni o\'lchaysiz — har bir santimetr teng ahamiyatga ega.',
    },
    {
      key: 'mse',
      title: 'MSE — Qattiq Jazolovchi Kvadrat',
      subtitle: 'Mean Squared Error',
      color: RED,
      icon: AlertTriangle,
      formula: 'MSE = (1/n) · Σ(yᵢ − ŷᵢ)²',
      points: [
        'Har bir xato kvadratga ko\'tariladi (y − ŷ)²',
        'Kichik xato 2 → 4, LEKIN katta xato 10 → 100!',
        'Anomaliyalarni (outlier) juda qattiq jazoleydi',
        'Natija kvadrat birlikda: dollar² yoki ball²',
      ],
      example: 'Xato 2 → 2² = 4. Xato 10 → 10² = 100. Faqat 5 barobar katta xato, LEKIN 25 barobar katta jazo!',
      analogy: '🔨 Katta xato qilsangiz — MSE sizni "bolg\'a" bilan uradi!',
    },
    {
      key: 'rmse',
      title: 'RMSE — Oltin Muvozanat',
      subtitle: 'Root Mean Squared Error',
      color: GREEN,
      icon: Award,
      formula: 'RMSE = √MSE = √[(1/n) · Σ(yᵢ − ŷᵢ)²]',
      points: [
        'MSE dan ildiz (√) olinadi',
        'Birlik asl holatga qaytadi: dollar yoki ball',
        'Katta xatolarni hali ham qattiq jazoleydi',
        'Eng mashhur va universal metrika',
      ],
      example: 'MSE = 100 → RMSE = √100 = 10. Birlik qaytdi, lekin katta xatolar hali ham og\'irroq!',
      analogy: '⚖️ MSE ning kuchini saqlaydi, lekin natijani inson tushunadigan tilga tarjima qiladi.',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero: Residual Concept */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100"
      >
        <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
          <Lightbulb className="text-amber-500" size={22} />
          Xato (Residual) nima?
        </h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Machine Learning modelimiz bashorat qilganda, u <strong>haqiqiy qiymatdan</strong> farq qiladi.
          Bu farq — <strong>"Xato" (Residual)</strong> deyiladi:
        </p>
        <div className="bg-white rounded-xl p-4 border border-blue-200 text-center">
          <span className="text-lg font-mono font-bold text-slate-800">
            Xato = Haqiqiy qiymat − Bashorat = <span className="text-blue-600">yᵢ</span> − <span className="text-red-500">ŷᵢ</span>
          </span>
        </div>
        <p className="text-slate-500 text-sm mt-3">
          Misol: Uy narxi <span className="font-semibold text-blue-600">500,000$</span> (haqiqiy), model aytdi <span className="font-semibold text-red-500">480,000$</span>.
          Xato = 500,000 − 480,000 = <span className="font-bold text-emerald-600">20,000$</span>
        </p>

        {/* SVG Residual Visual */}
        <svg viewBox="0 0 500 180" className="w-full mt-4 max-w-lg mx-auto">
          {/* regression line */}
          <line x1="40" y1="140" x2="460" y2="40" stroke={GREEN} strokeWidth="2.5" strokeDasharray="6 4" />
          <text x="465" y="38" fill={GREEN} fontSize="11" fontWeight="600">Bashorat chizig'i</text>
          {/* points */}
          {[
            { x: 100, actual: 110, pred: 118 },
            { x: 180, actual: 70, pred: 94 },
            { x: 260, actual: 95, pred: 70 },
            { x: 340, actual: 40, pred: 55 },
            { x: 420, actual: 55, pred: 42 },
          ].map((p, i) => (
            <g key={i}>
              <motion.line
                x1={p.x} y1={p.actual} x2={p.x} y2={p.pred}
                stroke={BLUE} strokeWidth="2" strokeDasharray="4 2"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.5 }}
              />
              <motion.circle
                cx={p.x} cy={p.actual} r="5" fill={BLUE}
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1, type: 'spring' }}
              />
              <text x={p.x + 8} y={p.actual - 2} fill={BLUE} fontSize="9" fontWeight="600">yᵢ</text>
              <motion.circle
                cx={p.x} cy={p.pred} r="4" fill={RED} opacity={0.7}
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.4 + i * 0.1, type: 'spring' }}
              />
            </g>
          ))}
          <text x="30" y="175" fill="#64748b" fontSize="10">← Xato (Residual) vertikal chiziqlar</text>
        </svg>
      </motion.div>

      {/* Symbol Legend */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
      >
        {[
          { sym: 'n', desc: "Ma'lumotlar soni (nechta qiymat bor)" },
          { sym: 'Σ', desc: "Yig'indi — barchasini qo'shish" },
          { sym: 'yᵢ', desc: 'i-chi haqiqiy qiymat' },
          { sym: 'ŷᵢ', desc: 'i-chi bashorat qilingan qiymat' },
        ].map((s) => (
          <Tooltip key={s.sym} text={s.desc} color={PURPLE}>
            <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-center hover:shadow-md transition-shadow cursor-help">
              <span className="text-2xl font-mono font-bold text-purple-600">{s.sym}</span>
              <HelpCircle size={12} className="inline ml-1 text-purple-400 -mt-3" />
              <p className="text-xs text-slate-500 mt-1">{s.desc}</p>
            </div>
          </Tooltip>
        ))}
      </motion.div>

      {/* 3 Metric Cards */}
      <div className="grid md:grid-cols-3 gap-5">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          const isOpen = expandedCard === card.key;
          return (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 * idx, type: 'spring', stiffness: 120 }}
              whileHover={{ y: -4, boxShadow: `0 12px 40px ${card.color}22` }}
              className="bg-white rounded-2xl border-2 overflow-hidden cursor-pointer"
              style={{ borderColor: card.color + '33' }}
              onClick={() => setExpandedCard(isOpen ? null : card.key)}
            >
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: card.color + '15' }}>
                    <Icon size={18} style={{ color: card.color }} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{card.title}</h4>
                    <p className="text-xs text-slate-400">{card.subtitle}</p>
                  </div>
                </div>

                {/* Formula */}
                <div className="bg-slate-50 rounded-lg p-3 my-3 text-center border border-slate-100">
                  <code className="font-mono text-sm font-semibold" style={{ color: card.color }}>
                    {card.formula}
                  </code>
                </div>

                {/* Key Points */}
                <ul className="space-y-1.5">
                  {card.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <ChevronRight size={14} className="mt-0.5 flex-shrink-0" style={{ color: card.color }} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {/* Expand toggle */}
                <button className="mt-3 text-xs font-medium flex items-center gap-1" style={{ color: card.color }}>
                  {isOpen ? 'Yopish ▲' : 'Misol & Analogiya ▼'}
                </button>
              </div>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-1 space-y-3 border-t" style={{ borderColor: card.color + '22' }}>
                      <div className="rounded-lg p-3" style={{ backgroundColor: card.color + '08' }}>
                        <p className="text-sm font-medium text-slate-700 mb-1">📌 Misol:</p>
                        <p className="text-sm text-slate-600">{card.example}</p>
                      </div>
                      <div className="rounded-lg bg-amber-50 p-3 border border-amber-100">
                        <p className="text-sm text-slate-700">{card.analogy}</p>
                      </div>

                      {/* MSE Square Animation */}
                      {card.key === 'mse' && (
                        <div className="flex items-end gap-6 justify-center pt-2">
                          <div className="text-center">
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: 'spring', delay: 0.2 }}
                              className="border-2 border-red-400 bg-red-50 mx-auto"
                              style={{ width: 32, height: 32 }}
                            />
                            <p className="text-xs text-slate-500 mt-1">Xato=2 → 2²=<strong>4</strong></p>
                          </div>
                          <div className="text-center">
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: 'spring', delay: 0.5 }}
                              className="border-2 border-red-500 bg-red-100 mx-auto"
                              style={{ width: 90, height: 90 }}
                            />
                            <p className="text-xs text-slate-500 mt-1">Xato=10 → 10²=<strong>100</strong></p>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Comparison Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
      >
        <div className="p-4 border-b border-slate-100 bg-slate-50">
          <h4 className="font-bold text-slate-800">📊 Qisqacha Taqqoslash Jadvali</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-600">
                <th className="text-left px-4 py-3 font-semibold">Xususiyat</th>
                <th className="px-4 py-3 font-semibold" style={{ color: BLUE }}>MAE</th>
                <th className="px-4 py-3 font-semibold" style={{ color: RED }}>MSE</th>
                <th className="px-4 py-3 font-semibold" style={{ color: GREEN }}>RMSE</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-t border-slate-100">
                <td className="px-4 py-2.5 font-medium">Anomaliyaga sezgirligi</td>
                <td className="px-4 py-2.5 text-center">📏 Past</td>
                <td className="px-4 py-2.5 text-center">🔨 Juda yuqori</td>
                <td className="px-4 py-2.5 text-center">⚖️ Yuqori</td>
              </tr>
              <tr className="border-t border-slate-100 bg-slate-50/50">
                <td className="px-4 py-2.5 font-medium">Birlik</td>
                <td className="px-4 py-2.5 text-center">Asl ($ / ball)</td>
                <td className="px-4 py-2.5 text-center">Kvadrat ($²)</td>
                <td className="px-4 py-2.5 text-center">Asl ($ / ball)</td>
              </tr>
              <tr className="border-t border-slate-100">
                <td className="px-4 py-2.5 font-medium">Tushunarlilik</td>
                <td className="px-4 py-2.5 text-center">✅ Eng oson</td>
                <td className="px-4 py-2.5 text-center">⚠️ Qiyin</td>
                <td className="px-4 py-2.5 text-center">✅ Oson</td>
              </tr>
              <tr className="border-t border-slate-100 bg-slate-50/50">
                <td className="px-4 py-2.5 font-medium">Qachon ishlatiladi?</td>
                <td className="px-4 py-2.5 text-center text-xs">Barcha xatolar teng bo'lsa</td>
                <td className="px-4 py-2.5 text-center text-xs">Gradient descent, model optimizatsiya</td>
                <td className="px-4 py-2.5 text-center text-xs">Eng mashhur umumiy metrika</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

/* ───────────────────────────────────────────
   TAB 2  —  INTERAKTIV PRAKTIKA
   ─────────────────────────────────────────── */
const BASE_POINTS = [
  { x: 2, y: 25 }, { x: 3, y: 35 }, { x: 4, y: 45 },
  { x: 5, y: 50 }, { x: 6, y: 55 }, { x: 7, y: 65 },
  { x: 8, y: 72 }, { x: 9, y: 80 },
];
// regression line: y ≈ 7.5x + 10
const regLine = (x) => 7.5 * x + 10;

function PracticeTab() {
  const [outlierY, setOutlierY] = useState(50);
  const [showOutlier, setShowOutlier] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const svgRef = useRef(null);

  const outlierPoint = { x: 5, y: outlierY };

  const allPoints = useMemo(() => {
    return showOutlier ? [...BASE_POINTS, outlierPoint] : [...BASE_POINTS];
  }, [showOutlier, outlierY]);

  const metrics = useMemo(() => {
    const errors = allPoints.map((p) => p.y - regLine(p.x));
    const absErrors = errors.map((e) => Math.abs(e));
    const sqErrors = errors.map((e) => e * e);
    const mae = absErrors.reduce((a, b) => a + b, 0) / absErrors.length;
    const mse = sqErrors.reduce((a, b) => a + b, 0) / sqErrors.length;
    const rmse = Math.sqrt(mse);
    return { mae, mse, rmse };
  }, [allPoints]);

  // SVG coordinate mapping
  const svgW = 500, svgH = 300;
  const pad = { l: 50, r: 20, t: 20, b: 40 };
  const xRange = [0, 11];
  const yRange = [0, 110];
  const toSvgX = (v) => pad.l + ((v - xRange[0]) / (xRange[1] - xRange[0])) * (svgW - pad.l - pad.r);
  const toSvgY = (v) => svgH - pad.b - ((v - yRange[0]) / (yRange[1] - yRange[0])) * (svgH - pad.t - pad.b);
  const fromSvgY = (sv) => ((svgH - pad.b - sv) / (svgH - pad.t - pad.b)) * (yRange[1] - yRange[0]) + yRange[0];

  const handleDrag = useCallback((e) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const clientY = e.type.startsWith('touch') ? e.touches[0].clientY : e.clientY;
    const svgY = ((clientY - rect.top) / rect.height) * svgH;
    const dataY = fromSvgY(svgY);
    setOutlierY(Math.max(0, Math.min(110, dataY)));
  }, []);

  const startDrag = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  useEffect(() => {
    if (!isDragging) return;
    const move = (e) => handleDrag(e);
    const up = () => setIsDragging(false);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
    window.addEventListener('touchmove', move);
    window.addEventListener('touchend', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
      window.removeEventListener('touchmove', move);
      window.removeEventListener('touchend', up);
    };
  }, [isDragging, handleDrag]);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-indigo-50 to-sky-50 rounded-2xl p-5 border border-blue-100"
      >
        <h3 className="text-lg font-bold text-slate-800 mb-1 flex items-center gap-2">
          <FlaskConical size={20} className="text-blue-500" />
          Xato & Anomaliya Laboratoriyasi
        </h3>
        <p className="text-sm text-slate-500">
          Qizil nuqtani (anomaliya) yuqoriga yoki pastga <strong>suring</strong> va metrikalar qanday o'zgarishini kuzating!
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-5">
        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-4"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-slate-700">📈 O'qish soati vs. Imtihon bali</p>
            <button
              onClick={() => setShowOutlier(!showOutlier)}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-colors"
              style={{
                borderColor: showOutlier ? RED : '#94a3b8',
                color: showOutlier ? RED : '#64748b',
                backgroundColor: showOutlier ? '#fff1f2' : '#f8fafc'
              }}
            >
              {showOutlier ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
              Anomaliya {showOutlier ? 'ON' : 'OFF (df.drop)'}
            </button>
          </div>

          <svg ref={svgRef} viewBox={`0 0 ${svgW} ${svgH}`} className="w-full select-none" style={{ touchAction: 'none' }}>
            {/* Grid lines */}
            {[0, 20, 40, 60, 80, 100].map((v) => (
              <g key={v}>
                <line x1={pad.l} y1={toSvgY(v)} x2={svgW - pad.r} y2={toSvgY(v)} stroke="#e2e8f0" strokeWidth="1" />
                <text x={pad.l - 8} y={toSvgY(v) + 4} textAnchor="end" fill="#94a3b8" fontSize="10">{v}</text>
              </g>
            ))}
            {[2, 4, 6, 8, 10].map((v) => (
              <g key={v}>
                <line x1={toSvgX(v)} y1={pad.t} x2={toSvgX(v)} y2={svgH - pad.b} stroke="#e2e8f0" strokeWidth="1" />
                <text x={toSvgX(v)} y={svgH - pad.b + 16} textAnchor="middle" fill="#94a3b8" fontSize="10">{v}</text>
              </g>
            ))}
            <text x={svgW / 2} y={svgH - 4} textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="600">O'qish soati</text>
            <text x={12} y={svgH / 2} textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="600"
              transform={`rotate(-90, 12, ${svgH / 2})`}>Ball</text>

            {/* Regression Line */}
            <line
              x1={toSvgX(0.5)} y1={toSvgY(regLine(0.5))}
              x2={toSvgX(10.5)} y2={toSvgY(regLine(10.5))}
              stroke={GREEN} strokeWidth="2.5" strokeDasharray="8 4" opacity={0.8}
            />
            <text x={toSvgX(10.2)} y={toSvgY(regLine(10.2)) - 8} fill={GREEN} fontSize="10" fontWeight="600">ŷ = 7.5x + 10</text>

            {/* Error lines & squares for base points */}
            {BASE_POINTS.map((p, i) => {
              const predY = regLine(p.x);
              const error = Math.abs(p.y - predY);
              const squareSize = Math.min(error * 1.8, 40);
              return (
                <g key={i}>
                  {/* Blue MAE line */}
                  <motion.line
                    x1={toSvgX(p.x)} y1={toSvgY(p.y)}
                    x2={toSvgX(p.x)} y2={toSvgY(predY)}
                    stroke={BLUE} strokeWidth="1.5" strokeDasharray="3 2" opacity={0.6}
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                  />
                  {/* Red MSE square */}
                  {error > 1 && (
                    <motion.rect
                      x={toSvgX(p.x) - squareSize / 2}
                      y={Math.min(toSvgY(p.y), toSvgY(predY))}
                      width={squareSize} height={squareSize}
                      fill={RED} opacity={0.1} stroke={RED} strokeWidth="0.8" rx={2}
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.08, type: 'spring' }}
                    />
                  )}
                  {/* Point */}
                  <motion.circle
                    cx={toSvgX(p.x)} cy={toSvgY(p.y)} r="5"
                    fill={BLUE} stroke="white" strokeWidth="2"
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    transition={{ delay: 0.2 + i * 0.06, type: 'spring' }}
                  />
                </g>
              );
            })}

            {/* Outlier point */}
            {showOutlier && (() => {
              const predY = regLine(outlierPoint.x);
              const error = Math.abs(outlierPoint.y - predY);
              const squareSize = Math.min(error * 1.8, 80);
              return (
                <g>
                  {/* Error line */}
                  <line
                    x1={toSvgX(outlierPoint.x)} y1={toSvgY(outlierPoint.y)}
                    x2={toSvgX(outlierPoint.x)} y2={toSvgY(predY)}
                    stroke={RED} strokeWidth="2" strokeDasharray="4 2"
                  />
                  {/* MSE square */}
                  {error > 1 && (
                    <rect
                      x={toSvgX(outlierPoint.x) + 6}
                      y={Math.min(toSvgY(outlierPoint.y), toSvgY(predY))}
                      width={squareSize} height={squareSize}
                      fill={RED} opacity={0.15} stroke={RED} strokeWidth="1" rx={2}
                    />
                  )}
                  {/* Draggable outlier */}
                  <circle
                    cx={toSvgX(outlierPoint.x)} cy={toSvgY(outlierPoint.y)} r="9"
                    fill={RED} stroke="white" strokeWidth="3"
                    className="cursor-grab active:cursor-grabbing"
                    onMouseDown={startDrag}
                    onTouchStart={startDrag}
                  />
                  <text x={toSvgX(outlierPoint.x) + 14} y={toSvgY(outlierPoint.y) + 4}
                    fill={RED} fontSize="10" fontWeight="700">
                    Anomaliya ({outlierY.toFixed(0)})
                  </text>
                </g>
              );
            })()}
          </svg>
          <p className="text-xs text-slate-400 mt-2 text-center">
            💡 Qizil nuqtani tepaga suring — MSE qanday "portlashini" ko'ring!
          </p>
        </motion.div>

        {/* Gauges */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 space-y-4"
        >
          {[
            { label: 'MAE', sublabel: 'Adolatli chizg\'ich', color: BLUE, value: metrics.mae, max: 50 },
            { label: 'MSE', sublabel: 'Qattiq jazolovchi', color: RED, value: metrics.mse, max: 2500 },
            { label: 'RMSE', sublabel: 'Oltin muvozanat', color: GREEN, value: metrics.rmse, max: 50 },
          ].map((m) => (
            <div key={m.label} className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-xs font-semibold text-slate-400">{m.sublabel}</span>
                  <h4 className="font-bold text-sm" style={{ color: m.color }}>{m.label}</h4>
                </div>
                <AnimatedNumber value={m.value} color={m.color} />
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: m.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((m.value / m.max) * 100, 100)}%` }}
                  transition={{ type: 'spring', stiffness: 80, damping: 15 }}
                />
              </div>
            </div>
          ))}

          <div className="bg-amber-50 rounded-xl border border-amber-200 p-4">
            <p className="text-sm text-amber-800 font-medium flex items-center gap-1.5">
              <Lightbulb size={16} className="text-amber-500" />
              Nima ko'rdingiz?
            </p>
            <p className="text-xs text-amber-700 mt-1.5 leading-relaxed">
              Anomaliya nuqtasini tepaga surganingizda, <strong style={{ color: RED }}>MSE</strong> tezda
              "portlaydi" (kvadrat tufayli), <strong style={{ color: BLUE }}>MAE</strong> esa sekin o'sadi.
              <strong style={{ color: GREEN }}> RMSE</strong> ikkalasining o'rtasida turadi — shuning uchun u <em>"Oltin muvozanat"</em>.
            </p>
          </div>

          {/* Slider fallback */}
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <label className="text-xs text-slate-500 font-medium block mb-2">
              Anomaliya ball qiymati: <strong className="text-red-500">{outlierY.toFixed(0)}</strong>
            </label>
            <input
              type="range" min="0" max="110" step="1"
              value={outlierY}
              onChange={(e) => setOutlierY(Number(e.target.value))}
              className="w-full accent-red-500"
            />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>0 (kichik xato)</span>
              <span>110 (katta xato)</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────
   TAB 3  —  KOD TAHLILI (Code Explorer)
   ─────────────────────────────────────────── */
const CODE_LINES = [
  { code: '# 1. Kutubxonalarni import qilish', type: 'comment' },
  { code: 'from sklearn.datasets import fetch_california_housing', type: 'import', id: 'import_data' },
  { code: 'from sklearn.linear_model import LinearRegression', type: 'import', id: 'import_model' },
  { code: 'from sklearn.metrics import mean_absolute_error, mean_squared_error', type: 'import', id: 'import_metrics' },
  { code: 'import numpy as np', type: 'import' },
  { code: 'import pandas as pd', type: 'import' },
  { code: '', type: 'empty' },
  { code: "# 2. Ma'lumotlarni yuklash", type: 'comment' },
  { code: 'housing = fetch_california_housing()', type: 'code', id: 'fetch' },
  { code: "X = pd.DataFrame(housing.data, columns=housing.feature_names)", type: 'code' },
  { code: 'y = housing.target  # Uy narxi (100,000$ da)', type: 'code', id: 'target' },
  { code: '', type: 'empty' },
  { code: "# 3. Anomaliyani olib tashlash (ixtiyoriy)", type: 'comment' },
  { code: "# df = df.drop(index=outlier_indices)  # Anomaliyalarni o'chirish", type: 'comment', id: 'drop' },
  { code: '', type: 'empty' },
  { code: '# 4. Modelni o\'rgatish', type: 'comment' },
  { code: 'model = LinearRegression()', type: 'code' },
  { code: 'model.fit(X, y)', type: 'code', id: 'fit' },
  { code: 'y_pred = model.predict(X)', type: 'code', id: 'predict' },
  { code: '', type: 'empty' },
  { code: '# 5. Metrikalarni hisoblash', type: 'comment' },
  { code: 'mae = mean_absolute_error(y, y_pred)', type: 'metric', id: 'mae_calc' },
  { code: 'mse = mean_squared_error(y, y_pred)', type: 'metric', id: 'mse_calc' },
  { code: 'rmse = np.sqrt(mse)', type: 'metric', id: 'rmse_calc' },
  { code: '', type: 'empty' },
  { code: "# 6. Natijalarni chiqarish", type: 'comment' },
  { code: "print(f'MAE:  {mae:.4f}')", type: 'code' },
  { code: "print(f'MSE:  {mse:.4f}')", type: 'code' },
  { code: "print(f'RMSE: {rmse:.4f}')", type: 'code' },
];

const EXPLANATIONS = {
  import_data: {
    title: 'California uy-joy dataseti',
    text: "Bu funksiya sklearn kutubxonasidan California shtatidagi 20,000+ uy narxlari haqidagi ma'lumotlarni yuklaydi. Har bir uyning 8 ta xususiyati (xonalar soni, yoshi, joylashuvi, ...) va narxi bor.",
    color: BLUE,
  },
  import_metrics: {
    title: 'Xatolik metrikalari',
    text: "mean_absolute_error — MAE hisoblaydi (|y - ŷ| o'rtachasi). mean_squared_error — MSE hisoblaydi ((y - ŷ)² o'rtachasi). RMSE uchun alohida funksiya yo'q — np.sqrt(mse) ishlatiladi!",
    color: PURPLE,
  },
  fetch: {
    title: "Ma'lumotlarni yuklash",
    text: "fetch_california_housing() funksiyasi internetdan emas, sklearn kutubxonasi ichidan tayyor datasetni olib beradi. Hech qanday fayl yuklab olish kerak emas!",
    color: BLUE,
  },
  mae_calc: {
    title: 'MAE — Hisoblash',
    text: "mean_absolute_error(y, y_pred) — haqiqiy (y) va bashorat (y_pred) orasidagi mutlaq farqlar o'rtachasini qaytaradi. Bu eng sodda va tushunarli metrika.",
    color: BLUE,
  },
  mse_calc: {
    title: 'MSE — Hisoblash',
    text: "mean_squared_error(y, y_pred) — xatolarni kvadratga oshirib o'rtachalashtiradi. Katta xatolar juda og'ir jazoga olinadi! Birlik: dollar².",
    color: RED,
  },
  rmse_calc: {
    title: 'RMSE — Hisoblash',
    text: "scikit-learn da RMSE uchun alohida funksiya yo'q! Shuning uchun np.sqrt(mse) yozamiz — MSE dan ildiz olamiz. Natija yana asl birlikda: dollar yoki ball.",
    color: GREEN,
  },
  drop: {
    title: "Anomaliyalarni o'chirish",
    text: "df.drop(index=...) — pandas DataFrame dan ma'lum qatorlarni o'chiradi. Anomaliyalarni olib tashlash MSE va RMSE ni keskin tushiradi, MAE ga ta'siri kamroq bo'ladi.",
    color: RED,
  },
  fit: {
    title: "Modelni o'rgatish",
    text: "model.fit(X, y) — model X (xususiyatlar) va y (maqsad — narxlar) o'rtasidagi bog'lanishni o'rganadi. Bu 'training' deb ataladi.",
    color: GREEN,
  },
  predict: {
    title: "Bashorat qilish",
    text: "model.predict(X) — o'rgatilgan model asosida har bir uy uchun narx bashorat qiladi. Bu bashoratlar (y_pred) haqiqiy qiymatlar (y) bilan taqqoslanib, xatolik hisoblanadi.",
    color: GREEN,
  },
};

function CodeTab() {
  const [selectedLine, setSelectedLine] = useState(null);

  const syntaxHighlight = (code) => {
    if (code.startsWith('#')) return <span className="text-green-400">{code}</span>;
    return code.split(/(\b(?:from|import|as|def|return|print|for|in|if)\b|'[^']*'|"[^"]*"|\b\d+\b)/g).map((part, i) => {
      if (/^(from|import|as|def|return|print|for|in|if)$/.test(part)) return <span key={i} className="text-purple-400">{part}</span>;
      if (/^['"]/.test(part)) return <span key={i} className="text-amber-300">{part}</span>;
      if (/^\d+$/.test(part)) return <span key={i} className="text-sky-300">{part}</span>;
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-5 border border-purple-100"
      >
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <Code2 size={20} className="text-purple-500" />
          Python Kod Tahlili
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          Quyidagi koddagi <strong className="text-purple-600">rangli qatorlarni bosing</strong> — har bir qator haqida tushuntirish paydo bo'ladi!
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-5">
        {/* Code Editor */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 rounded-2xl overflow-hidden border border-slate-700"
        >
          {/* IDE title bar */}
          <div className="bg-slate-800 px-4 py-2.5 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <span className="text-slate-400 text-xs ml-3 font-mono">metrikalar.py</span>
          </div>
          <div className="bg-slate-900 p-4 overflow-x-auto max-h-[600px] overflow-y-auto">
            {CODE_LINES.map((line, i) => {
              const isClickable = !!line.id && EXPLANATIONS[line.id];
              const isSelected = selectedLine === line.id;
              return (
                <div
                  key={i}
                  className={`flex items-start font-mono text-sm leading-6 rounded px-2 -mx-2 transition-colors ${
                    isClickable ? 'cursor-pointer hover:bg-slate-800' : ''
                  } ${isSelected ? 'bg-purple-900/40 ring-1 ring-purple-500/50' : ''}`}
                  onClick={() => isClickable && setSelectedLine(isSelected ? null : line.id)}
                >
                  <span className="text-slate-600 w-8 flex-shrink-0 text-right mr-4 select-none text-xs leading-6">
                    {i + 1}
                  </span>
                  <span className={`text-slate-300 ${line.type === 'metric' ? 'text-amber-200 font-semibold' : ''}`}>
                    {line.code === '' ? '\u00A0' : syntaxHighlight(line.code)}
                  </span>
                  {isClickable && (
                    <span className="ml-2 flex-shrink-0">
                      <HelpCircle size={13} className={`${isSelected ? 'text-purple-400' : 'text-slate-600'}`} />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Explanation Panel */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {selectedLine && EXPLANATIONS[selectedLine] ? (
              <motion.div
                key={selectedLine}
                initial={{ opacity: 0, x: 20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="bg-white rounded-2xl border-2 p-5 sticky top-4"
                style={{ borderColor: EXPLANATIONS[selectedLine].color + '44' }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: EXPLANATIONS[selectedLine].color + '15' }}>
                    <Info size={16} style={{ color: EXPLANATIONS[selectedLine].color }} />
                  </div>
                  <h4 className="font-bold text-slate-800">{EXPLANATIONS[selectedLine].title}</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {EXPLANATIONS[selectedLine].text}
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <code className="text-xs font-mono px-2 py-1 rounded" style={{
                    color: EXPLANATIONS[selectedLine].color,
                    backgroundColor: EXPLANATIONS[selectedLine].color + '10'
                  }}>
                    {CODE_LINES.find(l => l.id === selectedLine)?.code}
                  </code>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-slate-50 rounded-2xl border border-slate-200 border-dashed p-8 text-center"
              >
                <Code2 size={40} className="text-slate-300 mx-auto mb-3" />
                <p className="text-sm text-slate-400">
                  Koddagi rangli qatorni bosing — tushuntirish shu yerda paydo bo'ladi
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────
   TAB 4  —  BILIMNI TEKSHIRISH (Quiz)
   ─────────────────────────────────────────── */
const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'Agar katta xatolarni qattiq jazolash kerak bo\'lsa, qaysi metrikani tanlaysiz?',
    options: ['MAE', 'MSE yoki RMSE', 'Farqi yo\'q'],
    correct: 1,
    feedback: "To'g'ri! MSE va RMSE xatolarni kvadratga ko'taradi, shuning uchun katta xatolar juda og'ir jazoga olinadi. MAE esa barcha xatolarni teng ko'radi.",
  },
  {
    id: 2,
    question: 'RMSE da nega ildiz (√) olinadi?',
    options: [
      'Natijani kichiklashtirish uchun',
      'Birlikni asl holatga qaytarish uchun ($ yoki ball)',
      'Formulani chiroyli ko\'rsatish uchun',
    ],
    correct: 1,
    feedback: "To'g'ri! MSE da xatolar kvadratga ko'tarilgani uchun birlik ham o'zgaradi (dollar → dollar²). Ildiz olib, birlikni insonga tushunarli holatga qaytaramiz.",
  },
  {
    id: 3,
    question: 'Anomaliya (outlier) borligida qaysi metrika eng kam o\'zgaradi?',
    options: ['MAE', 'MSE', 'RMSE'],
    correct: 0,
    feedback: "To'g'ri! MAE mutlaq qiymat oladi va hech qanday 'jazo ko'paytirish' yo'q. Shuning uchun anomaliya MAE ga kam ta'sir qiladi, MSE va RMSE esa keskin oshadi.",
  },
];

const FILL_BLANKS = {
  template: `from sklearn.metrics import ___1___, ___2___
import numpy as np

mae = ___1___(y, y_pred)
mse = ___2___(y, y_pred)
rmse = ___3___`,
  blanks: [
    { id: '1', answer: 'mean_absolute_error', hint: 'MAE uchun sklearn funksiyasi' },
    { id: '2', answer: 'mean_squared_error', hint: 'MSE uchun sklearn funksiyasi' },
    { id: '3', answer: 'np.sqrt(mse)', hint: 'RMSE = √MSE' },
  ],
};

function QuizTab() {
  const [answers, setAnswers] = useState({});
  const [revealed, setRevealed] = useState({});
  const [blanks, setBlanks] = useState({ '1': '', '2': '', '3': '' });
  const [codeResult, setCodeResult] = useState(null);

  const handleAnswer = (qId, optIdx) => {
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
    setRevealed((prev) => ({ ...prev, [qId]: true }));
  };

  const checkCode = () => {
    const correct =
      blanks['1'].trim().toLowerCase() === 'mean_absolute_error' &&
      blanks['2'].trim().toLowerCase() === 'mean_squared_error' &&
      blanks['3'].trim().toLowerCase() === 'np.sqrt(mse)';

    setCodeResult(correct);
    if (correct) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: [BLUE, RED, GREEN, PURPLE],
      });
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setRevealed({});
    setBlanks({ '1': '', '2': '', '3': '' });
    setCodeResult(null);
  };

  return (
    <div className="space-y-8">
      {/* Part A: Code Challenge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
            <Code2 size={16} className="text-purple-600" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">A. Kodni To'ldiring</h3>
            <p className="text-xs text-slate-500">Bo'sh joylarni to'g'ri funksiya nomlari bilan to'ldiring</p>
          </div>
        </div>

        <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-700">
          <div className="bg-slate-800 px-4 py-2.5 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <span className="text-slate-400 text-xs ml-3 font-mono">challenge.py</span>
          </div>
          <div className="p-4 font-mono text-sm text-slate-300 space-y-2">
            <p><span className="text-purple-400">from</span> sklearn.metrics <span className="text-purple-400">import</span> <input
              className="bg-slate-800 border border-slate-600 rounded px-2 py-0.5 text-blue-300 w-48 text-sm font-mono focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 outline-none"
              placeholder="___1___"
              value={blanks['1']}
              onChange={(e) => setBlanks({ ...blanks, '1': e.target.value })}
            />, <input
              className="bg-slate-800 border border-slate-600 rounded px-2 py-0.5 text-red-300 w-48 text-sm font-mono focus:border-red-500 focus:ring-1 focus:ring-red-500/30 outline-none"
              placeholder="___2___"
              value={blanks['2']}
              onChange={(e) => setBlanks({ ...blanks, '2': e.target.value })}
            /></p>
            <p><span className="text-purple-400">import</span> numpy <span className="text-purple-400">as</span> np</p>
            <p></p>
            <p>mae = <span className="text-blue-300">___1___</span>(y, y_pred)</p>
            <p>mse = <span className="text-red-300">___2___</span>(y, y_pred)</p>
            <p>rmse = <input
              className="bg-slate-800 border border-slate-600 rounded px-2 py-0.5 text-green-300 w-48 text-sm font-mono focus:border-green-500 focus:ring-1 focus:ring-green-500/30 outline-none"
              placeholder="___3___"
              value={blanks['3']}
              onChange={(e) => setBlanks({ ...blanks, '3': e.target.value })}
            /></p>
          </div>
          <div className="px-4 pb-4 flex items-center gap-3">
            {FILL_BLANKS.blanks.map((b) => (
              <Tooltip key={b.id} text={b.hint} color={PURPLE}>
                <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded cursor-help border border-slate-700 hover:border-purple-500 transition-colors">
                  💡 ___{ b.id}___ maslahat
                </span>
              </Tooltip>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 mt-4">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={checkCode}
            className="flex items-center gap-2 px-5 py-2.5 bg-green-500 text-white rounded-xl font-medium text-sm shadow-lg shadow-green-500/25 hover:bg-green-600 transition-colors"
          >
            <Play size={16} />
            Kodni ishga tushirish (Run)
          </motion.button>
          <button
            onClick={resetQuiz}
            className="flex items-center gap-1.5 px-4 py-2.5 text-slate-500 rounded-xl text-sm hover:bg-slate-100 transition-colors"
          >
            <RotateCcw size={14} />
            Qayta boshlash
          </button>
        </div>

        <AnimatePresence>
          {codeResult !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              className={`mt-4 rounded-xl p-4 border ${
                codeResult
                  ? 'bg-green-50 border-green-200 text-green-800'
                  : 'bg-red-50 border-red-200 text-red-800'
              }`}
            >
              <div className="flex items-center gap-2 font-medium">
                {codeResult ? (
                  <>
                    <CheckCircle2 size={18} className="text-green-500" />
                    🎉 Barakalla! Kod to'g'ri ishladi!
                  </>
                ) : (
                  <>
                    <XCircle size={18} className="text-red-500" />
                    ❌ Xato! Qaytadan urinib ko'ring. Maslahatlarni o'qing.
                  </>
                )}
              </div>
              {codeResult && (
                <div className="mt-3 bg-white/60 rounded-lg p-3 font-mono text-xs space-y-1">
                  <p>{'>>>'} <span className="text-blue-600">MAE:  0.5332</span></p>
                  <p>{'>>>'} <span className="text-red-600">MSE:  0.5243</span></p>
                  <p>{'>>>'} <span className="text-green-600">RMSE: 0.7241</span></p>
                  <p className="text-slate-500 mt-2">✅ California Housing dataset natijalari</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Part B: Quiz Questions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
            <Trophy size={16} className="text-amber-600" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">B. Mini Test (3 savol)</h3>
            <p className="text-xs text-slate-500">To'g'ri javobni tanlang</p>
          </div>
        </div>

        <div className="space-y-4">
          {QUIZ_QUESTIONS.map((q, qi) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + qi * 0.1 }}
              className="bg-white rounded-xl border border-slate-200 p-5"
            >
              <p className="font-medium text-slate-800 mb-3 text-sm">
                <span className="text-purple-500 font-bold mr-1">{qi + 1}.</span>
                {q.question}
              </p>

              <div className="space-y-2">
                {q.options.map((opt, oi) => {
                  const isSelected = answers[q.id] === oi;
                  const isCorrect = q.correct === oi;
                  const isRevealed = revealed[q.id];

                  let borderColor = 'border-slate-200';
                  let bgColor = 'bg-white';
                  if (isRevealed && isCorrect) { borderColor = 'border-green-400'; bgColor = 'bg-green-50'; }
                  else if (isRevealed && isSelected && !isCorrect) { borderColor = 'border-red-400'; bgColor = 'bg-red-50'; }
                  else if (isSelected) { borderColor = 'border-blue-400'; bgColor = 'bg-blue-50'; }

                  return (
                    <motion.button
                      key={oi}
                      whileHover={!isRevealed ? { scale: 1.01 } : {}}
                      whileTap={!isRevealed ? { scale: 0.99 } : {}}
                      onClick={() => !isRevealed && handleAnswer(q.id, oi)}
                      disabled={isRevealed}
                      className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors flex items-center gap-2 ${borderColor} ${bgColor} ${!isRevealed ? 'hover:border-slate-300 cursor-pointer' : ''}`}
                    >
                      {isRevealed && isCorrect && <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" />}
                      {isRevealed && isSelected && !isCorrect && <XCircle size={16} className="text-red-500 flex-shrink-0" />}
                      {!isRevealed && <div className="w-4 h-4 rounded-full border-2 border-slate-300 flex-shrink-0"></div>}
                      <span className="text-slate-700">{opt}</span>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {revealed[q.id] && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 bg-blue-50 rounded-lg p-3 border border-blue-100"
                  >
                    <p className="text-sm text-blue-800 flex items-start gap-1.5">
                      <Lightbulb size={15} className="text-blue-500 mt-0.5 flex-shrink-0" />
                      {q.feedback}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ───────────────────────────────────────────
   MAIN APP
   ─────────────────────────────────────────── */
export default function App() {
  const [activeTab, setActiveTab] = useState('theory');

  const tabContent = {
    theory: <TheoryTab />,
    practice: <PracticeTab />,
    code: <CodeTab />,
    quiz: <QuizTab />,
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-500 text-white"
      >
        <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 150 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                <TrendingUp size={22} />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                  MAE, MSE va RMSE
                </h1>
                <p className="text-blue-100 text-sm">
                  Xatoliklarni O'lchash Metrikalari — Interaktiv Qo'llanma
                </p>
              </div>
            </div>
            <p className="text-blue-100/80 text-xs sm:text-sm mt-2 max-w-2xl">
              Machine Learning modelingiz qanchalik aniq bashorat qilayotganini 3 ta metrika orqali o'lchashni o'rganing!
            </p>
          </motion.div>
        </div>
      </motion.header>

      {/* Tab Bar */}
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-2 scrollbar-hide">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-white shadow-lg'
                      : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 rounded-xl"
                      style={{ backgroundColor: tab.color }}
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    <Icon size={16} />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.sublabel}</span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {tabContent[activeTab]}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-xs text-slate-400">
          <p>MAE, MSE va RMSE — Interaktiv Ta'lim Ilovasi</p>
          <p className="mt-1">React + Tailwind CSS + Framer Motion bilan yaratildi 🚀</p>
        </div>
      </footer>
    </div>
  );
}
