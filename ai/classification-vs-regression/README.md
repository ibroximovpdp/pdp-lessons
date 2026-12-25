# 🎓 Machine Learning: Tasniflash (Classification) vs Regressiya (Regression)

AIGrow uslubidagi, sof oq dizaynga ega, chuqur interaktiv va to'liq o'zbek tilidagi ta'limiy veb-ilova.

---

## 🌟 Asosiy Imkoniyatlar va Modullar

1. **🏛️ Modul 1: Asosiy Farq va Nazariya (Tushunchalar Poydevori)**
   - **Supervised Learning** (Nazorat ostidagi ta'lim)ning ikki asosiy tarmog'i:
     - **Tasniflash (Classification):** Diskret kategoriyalar ("Bu qaysi guruh?"), masalan: Spam/Ham, Sog'lom/Kasal.
     - **Regressiya (Regression):** Uzluksiz sonli qiymatlar ("Qancha? Necha pul?"), masalan: Uy narxi, Havo harorati.
   - **Interaktiv "Sort & Predict Arena":** 8 ta real hayotiy stsenariy bo'yicha jonli saralash simulyatori (Mijoz krediti, Toshkentdagi uy narxi, Rentgen tahlili, Taksi vaqti va h.k.).

2. **🧪 Modul 2: Vizual Laboratoriya (Chiziq vs Chegara)**
   - **Tasniflash Chegarasi (Decision Boundary):** 
     - Interaktiv 2D maydon: foydalanuvchi xohlagan joyga bosib nuqta qo'shishi mumkin.
     - K-Nearest Neighbors (KNN) algoritmi orqali eng yaqin $K$ ta qo'shnining ovozi hisoblanib, yangi nuqtaga rang beriladi.
     - $K$ qiymatini (1, 3, 5, 7) boshqaruvchi slayd.
   - **Chiziqli Regressiya (Linear Regression):**
     - Uy maydoni ($m^2$) va narxi ($k) grafigi.
     - Glowing "Best Fit Line" ($y = wx + b$) bo'ylab harakatlanuvchi bashorat nuqtasi.
     - **Residuals (Qoldiq xatolar)** ko'rsatkichi: nuqtalardan chiziqqacha bo'lgan vertikal masofalar.

3. **📐 Modul 3: Chuqur Nazariya: Formulalar va Baholash Metrikalari**
   - **Tasniflash Metrikalari:**
     - Confusion Matrix (TP, FP, FN, TN) interaktiv tahlili.
     - Accuracy, Precision, Recall, F1-Score formulalari va tushuntirishlari.
   - **Regressiya Metrikalari:**
     - **MAE** (Mean Absolute Error — O'rtacha mutlaq xato).
     - **MSE** (Mean Squared Error — Kvadratik xato, katta xatolarni qattiq jazolashi).
     - **RMSE** (Root Mean Squared Error).
     - **R² Score** (Determinatsiya koeffitsienti — 0 dan 1 gacha model tushunishi).
   - **Interaktiv "Xato Kalkulyatori":** Slayder yordamida bitta uy xatosini oshirganda MAE ning chiziqli, MSE ning esa kvadratik tarzda "sakrab" ketishini jonli hisoblash.

4. **⚔️ Modul 4: Algoritmlar Solishtiruvi & Mini Test (Quiz)**
   - Bitta algoritm oilasining ikki qiyofasi:
     - `KNeighborsClassifier` vs `KNeighborsRegressor`
     - `DecisionTreeClassifier` vs `DecisionTreeRegressor`
     - `RandomForestClassifier` vs `RandomForestRegressor`
     - `LogisticRegression` (nomida Regression bo'lsa-da, tasniflash modeli!) vs `LinearRegression`
   - **4 ta savolli test:** har bir variant uchun batafsil o'zbekcha tushuntirishlar.

5. **💡 Batafsil Tushuntirish (Glowing Glossary):**
   - `Supervised Learning`, `Continuous vs Discrete`, `y = wx + b`, `Residuals`, `MSE`, `R² Score` terminlari bo'yicha hayotiy o'xshatishlar (analogiyalar) bilan boyitilgan modallar.

---

## 🚀 Ishga Tushirish (2 ta oson usul)

### 1-usul: Darhol Brauzerda Ochish (Eng osoni, o'rnatish shart emas!)
Faqatgina papkadagi `index.html` faylini istalgan brauzerda (Chrome, Safari, Edge, Firefox) ikki marta bosib ochishingiz kifoya:
```bash
open index.html
```

### 2-usul: Mavjud React / Vite / Next.js loyihaga ulash
Loyiha ichidagi `App.jsx` faylini o'z loyihangizga ko'chirib o'ting va komponent sifatida import qiling:
```jsx
import App from './App';

export default function Page() {
  return <App />;
}
```
Tailwind CSS va Lucide React bilan to'liq mos keladi.
