# 🔍 BFS va DFS — Uninformed Search

> **Mavzu:** Sun'iy intellekt → Search (qidiruv) → **Uninformed / Blind search**
> **Manba:** Russell & Norvig, *Artificial Intelligence: A Modern Approach* (AIMA), 3-bob
> **Tayyorlagan:** AI kursi konspekti
> **Teglar:** `#AI` `#search` `#BFS` `#DFS` `#IDDFS` `#exam`

---

> 💡 **Bir jumlada:** BFS va DFS — boshqaruvsiz (ko'r) qidiruvning eng birinchi ikkita algoritmi. Ikkalasi ham bir xil skeletda ishlaydi; **yagona farq** — *frontier* dan tugunni qaysi tartibda olishda.

---

## 1. Qidiruv masalasini formalash (5 komponent)

Har qanday AI qidiruv masalasi shu 5 element bilan yoziladi — imtihonda majburiy:

| # | Komponent | Ma'nosi | Misol (8-puzzle) |
|---|---|---|---|
| 1 | **State** | Muammoning bir lahzalik holati | Koshinchalar joylashuvi |
| 2 | **Initial state** | Boshlang'ich holat | Aralashgan holat |
| 3 | **Actions / Successor fn** | Bir holatdan qayerga o'tish mumkin | Koshinchani surish |
| 4 | **Goal test** | Maqsadga yetdikmi? | Tartib to'g'rimi? |
| 5 | **Path cost** | Har qadamning narxi | Qadamlar soni |

### Atamalar (imtihonda so'raladi)

| Belgi | Nom | Ma'nosi |
|---|---|---|
| **b** | branching factor | Bitta tugundan chiqadigan shoxlar soni |
| **d** | depth of optimal solution | Eng sayoz yechimning chuqurligi |
| **m** | maximum depth | Daraxtning maksimal chuqurligi |
| **frontier** | open list | Hali tekshirilmagan tugunlar |
| **explored** | closed list | Tekshirilgan tugunlar |
| **expand** | — | Tugundan bolalarni hosil qilish |

---

## 2. Umumiy skelet (ikkalasi bir xil)

```python
frontier = [initial_state]      # ochiq ro'yxat (open list)
explored = set()                # yopiq ro'yxat (closed list)

while frontier:                 # toki ro'yxat bo'sh bo'lmaguncha
    node = frontier.pop()       # <-- BFS va DFS FAQAT SHU YERDA farq qiladi
    if goal_test(node):
        return node
    for child in expand(node):
        if child not in frontier and child not in explored:
            frontier.add(child)
    explored.add(node)
return None                     # yechim topilmadi
```

> ⚠️ **Muhim:** `frontier` ni **navbat (FIFO Queue)** qilsang → **BFS**. **Stek (LIFO Stack)** qilsang → **DFS**.

### Tree search vs Graph search

| | `explored` | Natija |
|---|---|---|
| **Tree search** | Yo'q | Sikl bo'lsa **cheksiz aylanadi** ❌ |
| **Graph search** | Bor | Takrorlanish oldi olinadi ✅ |

> 📌 "Nega DFS tree search bilan xato qiladi?" — javob: sikl aniqlanmaydi.

---

## 3. BFS — Breadth-First Search

**G'oya:** avval hamma 1-qatlam, keyin hamma 2-qatlam, keyin 3-qatlam...

```
            A            ← qatlam 0
         /  |  \
        B   C   D        ← qatlam 1
       /|   |   |\
      E F   G   H I      ← qatlam 2
```

**Qidiruv tartibi:** `A → B → C → D → E → F → G → H → I`

**Sabab:** navbatdan chiqqan tugunning bolalari ro'yxat **oxiriga** qo'shiladi → qatlam tartibi buzilmaydi.

### Xossalari

| Xossa | Natija | Izoh |
|---|---|---|
| Complete? | ✅ Ha | b chekli bo'lsa |
| Optimal? | ✅ Ha | **Faqat barcha qadam narxi teng bo'lsa** |
| Time | $O(b^d)$ | |
| **Space** | $O(b^d)$ | ⚠️ **asosiy muammo** |

> 🚨 **Nega xotirasi muammo:** $b = 10$, $d = 10$ bo'lsa ~$10^{10}$ tugun kerak. Amalda BFS **vaqt yetmagani uchun emas, xotira yetmagani uchun** ishlamaydi.

### Xotira o'sishi ($b = 10$)

| Chuqurlik $d$ | Taxminan tugunlar |
|---|---|
| 2 | ~$10^2$ |
| 4 | ~$10^4$ |
| 6 | ~$10^6$ |
| 8 | ~$10^8$ |
| 10 | ~$10^{10}$ 😵 |
| 12 | ~$10^{12}$ |

---

## 4. DFS — Depth-First Search

**G'oya:** bitta shoxdan oxirigacha kiraverasan, boshi berk ko'cha bo'lsa orqaga qaytasan (**backtracking**).

```
            A
         /  |  \
        B   C   D
       /|   |   |\
      E F   G   H I
```

**Qidiruv tartibi (chapdan):** `A → B → E → F → C → G → D → H → I`

**Sabab:** stek — oxirgi qo'shilgan birinchi chiqadi, shuning uchun algoritm eng chuquriga sho'ng'iydi.

### Xossalari

| Xossa | Natija | Izoh |
|---|---|---|
| Complete? | ❌ Yo'q | Cheksiz chuqurlikda aylanib qoladi |
| Optimal? | ❌ Yo'q | Chuqur yechimni sayozdan oldin topadi |
| Time | $O(b^m)$ | |
| **Space** | $O(b \cdot m)$ | ✅ **chiziqli — katta afzallik** |

> ✅ **Nega xotirasi kam:** faqat hozirgi yo'l + shoxlanmagan tugunlar saqlanadi. Shu sababli **butun daraxtni** aylanib chiqish mumkin — BFS bilan esa yo'q.

---

## 5. Taqqoslash jadvali ⭐ (imtihon uchun asosiy)

| Mezon | BFS | DFS |
|---|---|---|
| Ma'lumot tuzilmasi | Queue (FIFO) | Stack (LIFO) / Rekursiya |
| Qidiruv tartibi | Qatlamma-qatlam | Chuqurlikka |
| Complete | ✅ Ha | ❌ Yo'q |
| Optimal | ✅ Ha (teng narxda) | ❌ Yo'q |
| Vaqt | $O(b^d)$ | $O(b^m)$ |
| **Xotira** | $O(b^d)$ ❌ | $O(b \cdot m)$ ✅ |
| Yechim qayerda bo'lsa tez | Ildizga yaqin | Chuqurda |
| Qachon ishlatiladi | Eng qisqa yo'l kerak | Yechim bor-yo'qligini bilish kerak |

---

## 6. Kengaytmalar (kursda shundan keyin keladi)

### 6.1 Depth-Limited Search (DLS)

DFS ga chuqurlik limiti $l$ qo'yiladi.

- ➕ Cheksizlik muammosi yo'qoladi
- ➖ $l$ ni oldindan bilish kerak

### 6.2 Iterative Deepening DFS (IDDFS) ⭐

DLS ni qayta-qayta ishga tushirasan: $l = 0, 1, 2, 3, \dots$

| | BFS | DFS | **IDDFS** |
|---|---|---|---|
| Xotira | $O(b^d)$ | $O(b \cdot m)$ | **$O(b \cdot d)$** ✅ |
| Vaqt | $O(b^d)$ | $O(b^m)$ | **$O(b^d)$** ✅ |
| Complete | ✅ | ❌ | **✅** |
| Optimal | ✅ | ❌ | **✅** |

> 🏆 **IDDFS = BFS ning to'liqligi + DFS ning xotira tejamkorligi.** Shu sababli ko'p hollarda BFS dan afzal hisoblanadi. Qayta hisoblash "isrof" tuyuladi, lekin chuqur qatlamlar ustunlik qilgani uchun umumiy vaqt faqat ~2 barobar oshadi.

### 6.3 Uniform-Cost Search (UCS)

- Har qadam narxi **har xil** bo'lsa ishlatiladi — BFS ning umumlashmasi
- Frontier: **priority queue**, kalit = yo'l narxi $g(n)$
- Dijkstra algoritmining ko'rinishi

### 6.4 Informed search → A*

- Bu yerdan boshlab evristika $h(n)$ qo'shiladi
- **Greedy Best-First:** faqat $h(n)$
- **A\*:** $f(n) = g(n) + h(n)$

---

## 7. AI'da amaliy qo'llanishi

| AI sohasi | Qaysi biri va nega |
|---|---|
| **O'yin daraxtlari** (shaxmat, tic-tac-toe) | DFS asosi → Minimax, Alpha-Beta pruning |
| **Rejalashtirish (Planning)** | DFS + backtracking — harakatlar ketma-ketligini qurish |
| **CSP** (Sudoku, xarita bo'yash, jadval tuzish) | DFS + backtracking + constraint propagation |
| **Theorem proving** (mantiqiy isbot) | DFS — isbot daraxtini chuqur qidirish |
| **Robot navigatsiya** | BFS — eng qisqa yo'l |
| **Labirint / 8-puzzle / Sokoban** | BFS optimal, amalda IDDFS |
| **NLP parsing** | DFS — sintaksis daraxtini qurish |
| **SAT solverlar** | DFS (DPLL) + backtracking |

### Kundalik hayotdan misollar

| Tizim | Algoritm | Nega |
|---|---|---|
| Google Maps | BFS | Eng qisqa marshrut |
| Facebook "Balki taniysiz" | BFS | Do'st → do'stning do'sti |
| Google bot (crawler) | BFS | Saytni qatlamma-qatlam yig'ish |
| `rm -r`, `find`, `du` | DFS | Papka ichiga oxirigacha kirish |
| `npm install`, `make` | DFS | Bog'liqliklarni tartiblash (topological sort) |
| Photoshop Paint Bucket | DFS/BFS | Flood fill |
| Garbage Collector | BFS | Mark-sweep |

---

## 8. 🎯 30 sekundlik imtihon javobi

> BFS va DFS — bu **uninformed (blind) search** algoritmlari. Ikkalasi ham `frontier` dan tugun olib, uni `expand` qiladi; farqi shundaki, **BFS queue (FIFO)** ishlatib qatlamma-qatlam, **DFS stack (LIFO)** ishlatib chuqurlikka qarab qidiradi.
>
> BFS **complete va optimal** (barcha qadam narxi teng bo'lganda), lekin xotirasi $O(b^d)$ — juda qimmat. DFS xotirasi $O(b \cdot m)$ — tejamkor, lekin **complete ham, optimal ham emas** (cheksiz chuqurlikda aylanib qoladi).
>
> Shu ikki kamchilikni birlashtirib **IDDFS** chiqarilgan: BFS ning optimaligi + DFS ning xotira tejamkorligi.

---

## 9. ✅ O'z-o'zini tekshirish

1. **BFS qanday ma'lumot tuzilmasidan foydalanadi?**
   → Navbat (FIFO Queue).
2. **DFS qachon optimal bo'lmaydi?**
   → Har doim — u chuqurroq yechimni sayozroqdan oldin topib qo'yishi mumkin.
3. **BFS ning asosiy kamchiligi nima?**
   → Xotira: $O(b^d)$ — eksponensial o'sadi.
4. **IDDFS ning vaqt murakkabligi qancha?**
   → $O(b^d)$ — BFS bilan bir xil, xotirasi esa $O(b \cdot d)$.
5. **Tree search va Graph search farqi?**
   → Graph search da `explored` (closed list) bor — takrorlanish va sikllar oldi olinadi.
6. **$b = 4$, $d = 3$ bo'lsa, BFS qancha tugun ochadi (taxminan)?**
   → $4^3 = 64$ (aniqrog'i $1 + 4 + 16 + 64 = 85$).
7. **Nega DFS butun daraxtni aylana oladi, BFS esa yo'q?**
   → DFS xotirasi chiziqli $O(b \cdot m)$, BFS niki eksponensial $O(b^d)$.

---

## 10. 📖 Lug'at (EN → UZ)

| Inglizcha | O'zbekcha |
|---|---|
| Uninformed / Blind search | Boshqaruvsiz / ko'r qidiruv |
| Frontier / Open list | Ochiq ro'yxat |
| Explored / Closed list | Yopiq ro'yxat |
| Expand | Tugunni ochish |
| Branching factor (b) | Shoxlanish koeffitsienti |
| Depth | Chuqurlik |
| Backtracking | Orqaga qaytish |
| Complete | To'liq (yechim topsa, kafolatlaydi) |
| Optimal | Optimal (eng arzon yechimni topadi) |
| Time / Space complexity | Vaqt / xotira murakkabligi |
| Iterative deepening | Iterativ chuqurlashtirish |
