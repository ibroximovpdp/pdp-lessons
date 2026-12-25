# AIGrow — Missing Data & SimpleImputer Interaktiv Darsligi

Ushbu interaktiv ta'limiy veb-ilovasi **AIGrow** platformasi uchun maxsus ishlab chiqilgan bo'lib, Mashinali O'rganish (Machine Learning) sohasidagi eng muhim amaliyotlardan biri — **Yetishmayotgan ma'lumotlar bilan ishlash (Missing Data & SimpleImputer)** mavzusini qamrab oladi.

Butun ilova interfeysi, vizualizatsiyalar, tushuntirishlar va xatoliklar tahlili sodda, tushunarli **o'zbek tilida** yozilgan.

---

## 🚀 Qanday ishga tushirish mumkin? (2 xil usul)

### 1-usul: Bir zumda brauzerda ochish (Hech qanday o'rnatish shart emas!)
Loyiha papkasidagi **`index.html`** faylini istalgan brauzerda (Chrome, Safari, Edge, Firefox) ikki marta bosib oching. Barcha kutubxonalar (React 18, Tailwind CSS, Lucide Icons, Canvas Confetti, Web Audio API) avtomatik ishlaydi.

### 2-usul: Vite / Node.js orqali ishga tushirish
```bash
# Kutubxonalarni o'rnatish
npm install

# Dasturni ishga tushirish
npm run dev
```

---

## 🎨 Dizayn va Ranglar Tizimi (AIGrow Pure White Aesthetic)

- **Asosiy fon**: Sof oq (`#ffffff`) va nozik shaffof kartalar (`#f8fafc`).
- **Missing Data (`NaN`) kataklari**: Pulsatsiyalanuvchi Qizil/Coral (`#ff4d4f`) ogohlantiruvchi yorug'lik.
- **`fit()` (O'rganish bosqichi)**: Electric Blue (`#2563eb`) lazer-skaner nuri va ustunlar ustida suzuvchi `statistics_` nishonlari.
- **`transform()` (To'ldirish bosqichi)**: Zangori/Zumrad Yashil (`#10b981`) pop-in animatsiyasi va g'olibona konfetti effekti.
- **Kod va Maslahatlar**: Qirollik Binafshasi (`#7c3aed`).
- **Python Kod Muharriri**: Zamonaviy Dark IDE (VS Code / Mac style window).

---

## 📚 4 Bosqichli Interaktiv O'quv Rejasi

### 1-Bo'lim: "1. Nazariya (O'qib tushunish)"
- **Real-dunyo analogiyasi**: Ko'chmas mulk jadvali (`Maydoni`, `Qurilgan yili`, `Narxi`). Nega ma'lumotlar yetishmaydi? (Egasi aytmagan, sensor buzilgan, arxiv yo'qolgan).
- **SimpleImputer — AI Tozalovchi Robot**: 50+ ustunga manual `df.fillna()` yozish mashaqqatini robot qanday yechadi.
- **4 xil strategiya interaktiv kartalari**:
  - `mean` (O'rtacha arifmetik) — Nega 100 kabi Outlier kelganda buziladi.
  - `median` (Mediana) — Nega narxlar va maydon uchun eng xavfsiz tanlov.
  - `most_frequent` (Moda) — Matnli va kategoriya ustunlar uchun.
  - `constant` (O'zgarmas qiymat) — Aniq belgilangan 0 yoki maxsus qiymat.
- **Oltin Qoida: Data Leakage (Ma'lumotlar sizib chiqishi)**:
  - `X_train` uchun `.fit_transform()`
  - `X_test` uchun 🔒 FAQAT `.transform()`

### 2-Bo'lim: "2. Amaliyot (Interaktiv Praktika)"
- 6 qatorli real ko'chmas mulk jadvali.
- Strategiyani tanlash va custom qiymat kiritish.
- **1-qadam: `.fit()`**: Lazerli skaner butun jadvalni skanerlaydi va ustunlar tepasida `statistics_` qutichalari suzib chiqadi.
- **2-qadam: `.transform()`**: O'rganilgan sonlar uchib kelib qizil `NaN` kataklarni yashil rangga aylantiradi.
- O'zbek tilidagi ovozli/matnli AI murabbiy sharhlari.

### 3-Bo'lim: "3. Kodni ko'rish (Code Explorer)"
- To'liq, ishlab chiqarishga tayyor Python kodi (`pandas`, `numpy`, `sklearn.impute.SimpleImputer`).
- Har bir qator ustiga bosilganda o'zbekcha "kapot ostidagi" mantiq ochiladi.
- Nega `SimpleImputer` natijasi NumPy massiv bo'lishi va uni qanday `pd.DataFrame` ga qaytarish tushuntirilgan.
- Bitta bosish bilan koddan nusxa olish tugmasi.

### 4-Bo'lim: "4. Kod yozish (Amaliy Mashq / Code Challenge)"
- Toshkent shahridagi klinikaning bemorlar jadvalini tozalash topshirig'i.
- Interaktiv bo'shliqlarni to'ldirish (Klass nomi, Strategiya, Train metodi, Test metodi).
- **Data Leakage tekshiruvchisi**: Agar o'quvchi test to'plamida `fit_transform` tanlasa, ilova darhol qizil ogohlantirish beradi va tushuntiradi.
- Barcha javoblar to'g'ri bo'lganda: To'liq rang-barang konfetti bayrami va tozalangan jadval natijasi render qilinadi!
- 3 bosqichli "Yordam / Maslahat (?)" tugmasi.
