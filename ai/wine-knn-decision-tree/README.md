# Mashinali O'rganish: Wine Dataset, KNN va Decision Tree
## Interaktiv, Animatsiyali Ta'limiy Veb-Taqdimot (O'zbek tilida)

Ushbu loyiha zamonaviy **React**, **Tailwind CSS** va **Web Audio API** texnologiyalari asosida yaratilgan interaktiv taqdimotdir. Dizayn toza, yorug' (**Light / White theme**) uslubda ishlangan bo'lib, barcha matnlar, tushuntirishlar va hayotiy analogiyalar to'liq **o'zbek tilida** keltirilgan.

---

### 🚀 Qanday qilib ishga tushirish (Run) mumkin?

Ikki usuldan birini tanlang:

#### 1-usul: Brauzer orqali to'g'ridan-to'g'ri ochish (Eng tezkor)
Brauzeringizni oching va quyidagi manzilga kiring:
👉 **[http://localhost:3000](http://localhost:3000)**

Yoki terminalingizda quyidagi buyruqni bering:
```bash
open index.html
```

#### 2-usul: Python server orqali qayta ishga tushirish
```bash
python3 server.py
# yoki
python3 -m http.server 3000
```

---

### 🌟 Taqdimot Tarkibi va Asosiy Qismlar (Slaydlar)

#### 1. Wine Dataset (Sharoblar tahlili)
- Italiyaning 3 xil uzum navidan tayyorlangan 178 ta sharob namunasi haqida to'liq ma'lumot.
- **3 ta sinf:**
  - 🍷 **Barolo (Klass 1)** - Yuqori alkogol, yuqori prolin, boy va quruq ta'm.
  - 🍇 **Grignolino (Klass 2)** - Past alkogol, och rang, nozik mevali ta'm.
  - 🍾 **Barbera (Klass 3)** - Yuqori olma kislotasi, o'ta to'q yoqut rang.
- **Kimyoviy belgilar (Features):** Alkogol, Olma kislotasi, Rang intensivligi, Prolin aminokislotasi.
- **"💡 Bu nima?"** tugmalari - har bir belgi bo'yicha hayotiy o'zbekcha o'xshatishlar bilan ochiluvchi modal darchalar.
- **Interaktiv jadval:** Har bir qator ustiga bosilganda o'sha namunaning to'liq vizual kimyoviy pasporti ko'rsatiladi.
- **Python kodi:** `load_wine()` va `pandas` orqali datasetni yuklash.

#### 2. K-Nearest Neighbors (KNN) - Eng Yaqin Qo'shnilar
- **Interaktiv 2D maydon:** X-o'qi (Alkogol) va Y-o'qi (Rang intensivligi).
- Maydon ustiga istalgan joyga bosib, **`?` yangi sinov sharobi** nuqtasini joylashtirishingiz mumkin.
- **K slayderi (K = 1 dan 11 gacha):** O'zgarish bilan birga eng yaqin qo'shnilargacha bo'lgan jonli neon chiziqlar va doira radiusi real vaqtda chiziladi.
- **Evklid vs Manxetten:** Masofa formulalarini bitta tugma bilan almashtirib ko'rish.
- **Jonli ovoz berish:** Eng yaqin K ta qo'shnining ovozlari hisoblanib, g'olib sharob navi va aniqlik foizi e'lon qilinadi.
- **Python kodi:** `KNeighborsClassifier` va `StandardScaler`.

#### 3. Decision Tree (Qaror Daraxti) - Qadam-baqadam Mantiq
- **Interaktiv Flowchart:** `max_depth` (1, 2, 3) slayderi yordamida daraxt shoxlanishini kengaytirish.
- Har bir tugunda: Savol sharti, Gini nopokligi, namunalar soni.
- **"Sharobni tekshirish simulyatori":** Flavanoid, Prolin va Alkogol slayderlarini surib, **"Daraxtdan o'tkazish"** tugmasi bosilganda daraxt bo'ylab lazer traektoriyasi ketma-ket harakatlanib qaror qabul qiladi!
- **Python kodi:** `DecisionTreeClassifier` va `export_text`.

#### 4. Solishtirish: KNN vs Decision Tree
- **Split-Screen Arena:** Bir xil ma'lumotlar to'plami ustida ikkala algoritm taqqoslanadi.
- **"Jonli Duel Simulyatsiyasi" tugmasi:** Bir vaqtning o'zida ikkala model test namunalarini qayta ishlaydi, hisoblash vaqti va aniqlik tekshiriladi.
- **Batafsil solishtirish matritsasi:** O'qitish tezligi, bashorat tezligi, interpretability (tushunarlilik) va zaif tomonlar bo'yicha jadval.
- **Amaliy xulosa qutisi:** Qaysi holatda qaysi algoritm tanlanishi kerakligi haqida aniq o'zbekcha yo'riqnoma.

---

### 🎮 Qo'shimcha Gamifikatsiya va Qulayliklar
- **Web Audio sintezatori:** Tashqi audio fayllarsiz toza tovush effektlari (chertish, lazer nuri, xulosa ohangi). Xohlasangiz yuqori paneldan "Ovoz OFF" tugmasi orqali o'chirib qo'yishingiz mumkin.
- **Konfetti effekti:** Taqdimot yakunlanganida yoki duel g'olibi aniqlanganda bayramona konfetti otiladi.
- **Klaviatura boshqaruvi:**
  - `[←]` — Oldingi slayd
  - `[→]` — Keyingi slayd
  - `[Esc]` — Tushuntirish darchasini yopish
