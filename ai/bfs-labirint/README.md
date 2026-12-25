# 🎮 BFS LABIRINT — Yo'l Topuvchi

Sizning BFS (Kenglik bo'yicha qidiruv) kodingiz asosida yasalgan **to'liq brauzer o'yini**.
Algoritm o'zgarmagan — o'sha `queue`, `visited`, `parent`, `reconstructPath` — lekin endi
u **o'yin dvigateli** bo'lib ishlaydi.

---

## 🚀 Qanday ishga tushirish

### Eng oson yo'l
`index.html` faylini ikki marta bosing (yoki brauzerga tortib tashlang). Tamom.

> ⚠️ **Eslatma:** `file://` orqali ochilganda ba'zi brauzerlar `localStorage`ni bloklaydi.
> Unda o'yin ishlaydi, lekin **yulduzlar va bosqichlar saqlanmaydi** (barcha bosqichlar ochiq bo'ladi).

### Saqlash ishlashi uchun (tavsiya etiladi)
Papkani ichida kichik server ishga tushiring:

```bash
cd bfs-oyin
python3 -m http.server 8000
```

So'ng brauzerda oching: **http://localhost:8000**

Endi natijalar `localStorage`da saqlanadi va bosqichlar ketma-ket ochiladi.

---

## 🎯 O'yin qoidalari

| Nima | Ma'nosi |
|---|---|
| 🟩 **S** | Boshlanish nuqtasi |
| ⭐ **G** | Maqsad |
| 💎 **Olmos** | Yo'lingiz shu kataklardan o'tishi shart |
| ▨ **Chiziqli devor** | Qattiq devor — o'zgartirib bo'lmaydi |
| ▩ **To'q devor** | **Siz qo'ygan devor** (bosib qo'yasiz/olasiz) |

### Qanday o'ynaladi
1. Katak ustiga bosing → **devor qo'yiladi**. Yana bossangiz → olinadi.
2. Ko'k rangda yonib turgan yo'l — **BFS topgan eng qisqa yo'l**. Har bir o'zgarishda qayta hisoblanadi.
3. Qahramon **har doim shu yo'l bo'ylab yuradi**. Siz uni boshqara olmaysiz — faqat labirintni.
4. **Maqsad:** shunday devorlar qo'yingki, eng qisqa yo'l **hamma olmosdan o'tib** ⭐ ga yetsin.
5. **Kam devor ishlatsangiz — ko'proq yulduz:** ★★★ eng yaxshi natija.

### Nega bu qiziq?
BFS "ahmoq" emas — u **har doim eng qisqa yo'lni** tanlaydi. Shuning uchun siz
to'g'ridan-to'g'ri yo'lni **to'sib qo'yishingiz** kerak, shunda algoritm uzoqroq, lekin
olmoslardan o'tadigan yo'lni tanlashga majbur bo'ladi. Bu BFS ni **ichidan** tushunishning
eng yaxshi usuli.

---

## ⌨️ Boshqaruv

| Tugma | Vazifa |
|---|---|
| Sichqoncha / barmoq | Devor qo'yish yoki olish |
| **↑ ↓ ← →** | Kursorni siljitish |
| **Bo'shliq** / **Enter** | Kursor turgan katakka devor qo'yish |
| **Y** | YUR! (qahramonni yuritish) |
| **R** | Bosqichni qaytadan boshlash |
| **C** | Barcha devorlarni tozalash |
| **A** | BFS tahlilini yoqish/o'chirish |
| **Esc** | Menyuga qaytish |

---

## ✨ Xususiyatlar

- **10 ta qo'lda tekshirilgan bosqich** — 5×5 dan 8×8 gacha. Har biri yechilishi
  matematik tekshirilgan (`tools/verify-levels.js`).
- **BFS to'lqin animatsiyasi** — "YUR!" bosilganda algoritm kataklarni qanday
  qatlamma-qatlam kezishini ko'rasiz.
- **🔍 Tahlil rejimi** — har bir katakka S dan **necha qadamda** yetilganini raqamda ko'rsatadi.
- **Yo'lni ketma-ket chizish** animatsiyasi.
- **Ovoz effektlari** — Web Audio API orqali generatsiya qilinadi (tashqi `.mp3` kerak emas).
- **Konfetti** g'alaba animatsiyasi.
- **Yulduzlar tizimi** + `localStorage`da saqlanadigan progress.
- **💡 Yechim tugmasi** — tayyor yechimni qo'yadi (lekin maksimum 1★).
- **Mobil va kompyuter** uchun to'liq moslashgan (responsive).
- **Ovozsiz rejim**, tezlik sozlagichi (Sekin / O'rta / Tez).

---

## 📁 Fayllar

```
bfs-oyin/
├── index.html          # O'yin sahifasi
├── style.css           # Dizayn, animatsiyalar (glassmorphism, neon)
├── engine.js           # BFS algoritmi + yechim qidiruvchi (brauzer + Node)
├── levels.js           # 10 ta tekshirilgan bosqich
├── game.js             # O'yin mantiqi, animatsiya, ovoz, konfetti
├── README.md
└── tools/
    ├── generate-levels.js   # Bosqichlar generatori (ishlab chiqish uchun)
    ├── verify-levels.js     # Bosqichlarni tekshirish
    └── gen-one.js           # Bitta qo'shimcha bosqich yasash
```

---

## 🧠 Dvigatel (engine.js) — sizning kodingiz

Asosiy BFS funksiyasi sizning kodingizdagi mantiqning o'zi, faqat kengaytirilgan:

```js
function bfs(base, start, goal, walls) {
  var queue = [start];                    // Navbat (FIFO)
  var visited = new Set();                // Ko'rilgan kataklar
  var parent = {};                        // Ota-onalar (yo'lni tiklash uchun)
  var order = [];                         // BFS tartibi (animatsiya uchun)

  while (queue.length > 0) {
    var [r, c] = queue.shift();
    if (r === goal[0] && c === goal[1]) {
      return { path: reconstructPath(parent, start, goal), order, dist };
    }
    for (var [dr, dc] of DIRS) { /* qo'shnilarni tekshirish */ }
  }
  return { path: null, order, dist };
}
```

Qo'shilgan narsalar:
- `order` massivi — BFS kataklarni **qanday tartibda** ko'rgani (to'lqin animatsiyasi uchun).
- `dist` obyekti — har bir katakgacha bo'lgan qadamlar soni (tahlil rejimi uchun).
- `solve()` — bosqichni yecha oladigan devorlar to'plamini qidiradi
  (iterativ chuqurlashuvchi tasodifiy DFS + "faqat eng qisqa yo'ldagi kataklarga
  devor qo'yish" evristikasi).

---

## 🛠 Ishlab chiqish buyruqlari

```bash
# Barcha bosqichlar yechilishini tekshirish
node tools/verify-levels.js

# Yangi bosqichlar generatsiya qilish (levels.js ni qayta yozadi)
node tools/generate-levels.js

# Bitta qo'shimcha bosqich yasash
node tools/gen-one.js 8 0.12 4 5 4242
```

---

## 🔗 Foydali havolalar

O'yinni to'g'ridan-to'g'ri ma'lum bosqichdan boshlash uchun havola parametrlari:

| Havola | Natija |
|---|---|
| `index.html#lvl=5` | 5-bosqichdan boshlaydi |
| `index.html#lvl=5&an=1` | Tahlil rejimi yoqilgan holda |
| `index.html#lvl=5&solve=1` | Yechim qo'yilgan holda |
| `index.html#lvl=5&solve=1&run=1` | Darhol yuritib ko'rsatadi |

---

Yaxshi o'yin! 🏆
