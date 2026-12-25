# Ridge & Lasso — interaktiv o‘zbekcha dars

Bu loyiha slaydli taqdimot emas. Brauzerda ochiladigan, mavzular bo‘yicha bosib o‘rganiladigan mustaqil o‘quv saytidir. Internet yoki kutubxona o‘rnatish talab qilinmaydi.

## Ishga tushirish

1. `index.html` faylini Chrome, Safari yoki Firefox’da oching.
2. Chapdagi **Dars bo‘limlari** menyusidan mavzu tanlang yoki **Keyingi mavzu** tugmasini bosing.
3. Har bo‘limdagi qadamlarni bosib, izohlarini oching.
4. Ridge va Lasso tajribalarida λ slayderini surib, hisoblangan vaznlar qanday o‘zgarishini kuzating.
5. Python bo‘limida Ridge/Lasso tugmalarini almashtiring; **Nusxa olish** orqali kodni ko‘chiring.
6. Vaziyat savoliga javob berib, izohni ko‘ring.

## Mavzular

1. Ortiqcha moslashish (overfitting) muammosi.
2. Chiziqli bashorat: `ŷ = wx + b`.
3. Kvadrat xatolik va maqsad funksiyasi.
4. Regularizatsiya va λ.
5. Ridge formulasi, ovoz mikshri o‘xshatishi va slayderli matematik tajriba.
6. Lasso formulasi, nol vazn va slayderli tajriba.
7. Ridge va Lasso taqqoslash, javobli mashq.
8. scikit-learn’da Python kodi va standartlashtirish.
9. Cross-validation orqali λ tanlash.

## Belgilar

- `x` — kirish belgisi (masalan, uy maydoni)
- `w` — model o‘rgangan vazn
- `b` — kesishma yoki boshlang‘ich qiymat
- `y` — haqiqiy qiymat; `ŷ` — bashorat
- `m` — o‘quv kuzatuvlari soni; `p` — belgilar soni
- `λ` — regularizatsiya jarimasining kuchi

Saytdagi interaktiv Ridge va Lasso misollari — soddalashtirilgan matematik tajribalar, haqiqiy datasetda o‘qitilgan natija emas.

## Файл

- `index.html` — butun sayt: dizayn, 9 ta mavzu, bosqichma-bosqich izoh, interaktiv hisob, Python misoli va tekshiruv savoli.

## Ishlatilgan matematik formulalar

- Ridge: `J(w,b) = 1/(2m) [Σᵢ(ŷ⁽ⁱ⁾−y⁽ⁱ⁾)² + λΣⱼwⱼ²]`
- Lasso: `J(w,b) = 1/(2m) [Σᵢ(ŷ⁽ⁱ⁾−y⁽ⁱ⁾)² + λΣⱼ|wⱼ|]`

Bu yerda `i` kuzatuvni, `j` belgini bildiradi. Standart shaklda `b` jarimaga tortilmaydi. scikit-learn’da shu normallashtirish uchun Ridge `alpha = λ`, Lasso `alpha = λ/(2m)`; har bir fold’da `m` o‘zgarishiga e’tibor bering.
