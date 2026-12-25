/**
 * PYTHON FUNCTIONS MASTERCLASS - INTERACTIVE ENGINE
 * Barcha funksiyalar, simulyatorlar va test sinovlari
 */

// 1. O'qish Jarayoni (Scroll Progress Bar)
window.addEventListener('scroll', () => {
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  if (!scrollProgressBar) return;
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  scrollProgressBar.style.width = scrollPercent + '%';
});

// 2. Terminal Simulyatori (Animated Run Execution)
function runSimulatedCode(terminalId, outputLines) {
  const terminal = document.getElementById(terminalId);
  if (!terminal) return;
  
  const contentArea = terminal.querySelector('.terminal-content');
  if (!contentArea) return;

  // Terminalni tozalash va tayyorlash
  contentArea.classList.remove('placeholder-text');
  contentArea.innerHTML = '<div style="color: #94a3b8; font-style: italic; margin-bottom: 6px;">[Dastur ishga tushirildi...]</div>';

  let index = 0;
  function printNextLine() {
    if (index < outputLines.length) {
      const lineDiv = document.createElement('div');
      lineDiv.className = 'term-line';
      lineDiv.innerHTML = `<span style="color: #38bdf8; margin-right: 6px;">&gt;</span> ${escapeHtml(outputLines[index])}`;
      contentArea.appendChild(lineDiv);
      index++;
      setTimeout(printNextLine, 140);
    } else {
      const endDiv = document.createElement('div');
      endDiv.style.cssText = 'color: #10b981; font-size: 0.78rem; margin-top: 8px; border-top: 1px dashed rgba(255,255,255,0.1); padding-top: 4px;';
      endDiv.innerHTML = '✔ Jarayon muvaffaqiyatli yakunlandi (Chiqish kodi: 0)';
      contentArea.appendChild(endDiv);
    }
  }

  setTimeout(printNextLine, 120);
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// 3. Laboratoriya Tablarini O'zgartirish
function switchLabTab(tabIndex) {
  const tabs = document.querySelectorAll('.lab-tab');
  const panes = document.querySelectorAll('.lab-content-pane');

  tabs.forEach((tab, idx) => {
    if (idx + 1 === tabIndex) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  panes.forEach((pane, idx) => {
    if (idx + 1 === tabIndex) {
      pane.classList.add('active');
    } else {
      pane.classList.remove('active');
    }
  });
}

// ========================================================
// 4. LABORATORIYA VAZIFALARI SINASH FUNKSIYALARI
// ========================================================

// MASALA 1: PERIMETER
function rectanglePerimeterCalc(a, b) {
  return 2 * (a + b);
}

function testPerimeter() {
  const a = parseFloat(document.getElementById('p1-a').value);
  const b = parseFloat(document.getElementById('p1-b').value);
  const resBox = document.getElementById('result-p1');

  if (isNaN(a) || isNaN(b) || a < 0 || b < 0) {
    resBox.innerHTML = `
      <span class="status-badge fail">Xatolik</span>
      <div class="calc-output" style="color: #ef4444;">Iltimos, musbat sonlarni kiriting!</div>
    `;
    return;
  }

  const result = rectanglePerimeterCalc(a, b);
  resBox.innerHTML = `
    <span class="status-badge success">Muvaffaqiyatli</span>
    <div class="calc-output">
      <strong>Chaqiruv:</strong> rectangle_perimeter(${a}, ${b})<br>
      <strong>Qaytarilgan qiymat:</strong> <span style="color: #2563eb; font-weight: bold; font-size: 1.1rem;">${result}</span>
    </div>
  `;
}

function runAutomatedPerimeterTests() {
  const tests = [
    { a: 5, b: 7, expected: 24, id: 'tc1-1' },
    { a: 10, b: 20, expected: 60, id: 'tc1-2' },
    { a: 3.5, b: 2.5, expected: 12.0, id: 'tc1-3' }
  ];

  tests.forEach((t, i) => {
    setTimeout(() => {
      const actual = rectanglePerimeterCalc(t.a, t.b);
      const elem = document.getElementById(t.id);
      const statusElem = elem.querySelector('.tc-status');
      if (Math.abs(actual - t.expected) < 0.0001) {
        statusElem.className = 'tc-status pass';
        statusElem.textContent = 'PASS ✔';
      } else {
        statusElem.className = 'tc-status fail';
        statusElem.textContent = 'FAIL ✘';
      }
    }, i * 180);
  });
}

// MASALA 2: AREA
function rectangleAreaCalc(a, b) {
  return a * b;
}

function testArea() {
  const a = parseFloat(document.getElementById('p2-a').value);
  const b = parseFloat(document.getElementById('p2-b').value);
  const resBox = document.getElementById('result-p2');

  if (isNaN(a) || isNaN(b) || a < 0 || b < 0) {
    resBox.innerHTML = `
      <span class="status-badge fail">Xatolik</span>
      <div class="calc-output" style="color: #ef4444;">Iltimos, to'g'ri musbat sonlarni kiriting!</div>
    `;
    return;
  }

  const result = rectangleAreaCalc(a, b);
  resBox.innerHTML = `
    <span class="status-badge success">Muvaffaqiyatli</span>
    <div class="calc-output">
      <strong>Chaqiruv:</strong> rectangle_area(${a}, ${b})<br>
      <strong>Qaytarilgan qiymat:</strong> <span style="color: #2563eb; font-weight: bold; font-size: 1.1rem;">${result}</span>
    </div>
  `;
}

function runAutomatedAreaTests() {
  const tests = [
    { a: 6, b: 8, expected: 48, id: 'tc2-1' },
    { a: 12, b: 5, expected: 60, id: 'tc2-2' },
    { a: 4.5, b: 2, expected: 9.0, id: 'tc2-3' }
  ];

  tests.forEach((t, i) => {
    setTimeout(() => {
      const actual = rectangleAreaCalc(t.a, t.b);
      const elem = document.getElementById(t.id);
      const statusElem = elem.querySelector('.tc-status');
      if (Math.abs(actual - t.expected) < 0.0001) {
        statusElem.className = 'tc-status pass';
        statusElem.textContent = 'PASS ✔';
      } else {
        statusElem.className = 'tc-status fail';
        statusElem.textContent = 'FAIL ✘';
      }
    }, i * 180);
  });
}

// MASALA 3: ODD / EVEN
function isEvenOddCalc(n) {
  return n % 2 === 0 ? "Even" : "Odd";
}

function testOddEven() {
  const n = parseInt(document.getElementById('p3-n').value, 10);
  const resBox = document.getElementById('result-p3');

  if (isNaN(n)) {
    resBox.innerHTML = `
      <span class="status-badge fail">Xatolik</span>
      <div class="calc-output" style="color: #ef4444;">Butun son kiriting!</div>
    `;
    return;
  }

  const result = isEvenOddCalc(n);
  const uzbekDesc = result === "Even" ? "Juft son" : "Toq son";
  resBox.innerHTML = `
    <span class="status-badge success">Tekshirildi</span>
    <div class="calc-output">
      <strong>Chaqiruv:</strong> is_even_odd(${n})<br>
      <strong>Qaytgan natija:</strong> <span style="color: #2563eb; font-weight: bold;">"${result}"</span> (${uzbekDesc})
    </div>
  `;
}

function runAutomatedOddEvenTests() {
  const tests = [
    { n: 10, expected: "Even", id: 'tc3-1' },
    { n: 7, expected: "Odd", id: 'tc3-2' },
    { n: 0, expected: "Even", id: 'tc3-3' }
  ];

  tests.forEach((t, i) => {
    setTimeout(() => {
      const actual = isEvenOddCalc(t.n);
      const elem = document.getElementById(t.id);
      const statusElem = elem.querySelector('.tc-status');
      if (actual === t.expected) {
        statusElem.className = 'tc-status pass';
        statusElem.textContent = 'PASS ✔';
      } else {
        statusElem.className = 'tc-status fail';
        statusElem.textContent = 'FAIL ✘';
      }
    }, i * 180);
  });
}

// MASALA 4: FIND MAX OF 3 NUMBERS
function findMaxCalc(a, b, c) {
  let biggest = a;
  if (b > biggest) {
    biggest = b;
  }
  if (c > biggest) {
    biggest = c;
  }
  return biggest;
}

function testFindMax() {
  const a = parseFloat(document.getElementById('p4-a').value);
  const b = parseFloat(document.getElementById('p4-b').value);
  const c = parseFloat(document.getElementById('p4-c').value);
  const resBox = document.getElementById('result-p4');

  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    resBox.innerHTML = `
      <span class="status-badge fail">Xatolik</span>
      <div class="calc-output" style="color: #ef4444;">Iltimos, 3 ta sonni to'liq kiriting!</div>
    `;
    return;
  }

  const result = findMaxCalc(a, b, c);
  resBox.innerHTML = `
    <span class="status-badge success">Aniqlangan</span>
    <div class="calc-output">
      <strong>Chaqiruv:</strong> find_max(${a}, ${b}, ${c})<br>
      <strong>Eng katta son:</strong> <span style="color: #2563eb; font-weight: bold; font-size: 1.1rem;">${result}</span>
    </div>
  `;
}

function runAutomatedFindMaxTests() {
  const tests = [
    { a: 10, b: 50, c: 30, expected: 50, id: 'tc4-1' },
    { a: 99, b: 12, c: 4, expected: 99, id: 'tc4-2' },
    { a: -5, b: -2, c: -15, expected: -2, id: 'tc4-3' }
  ];

  tests.forEach((t, i) => {
    setTimeout(() => {
      const actual = findMaxCalc(t.a, t.b, t.c);
      const elem = document.getElementById(t.id);
      const statusElem = elem.querySelector('.tc-status');
      if (actual === t.expected) {
        statusElem.className = 'tc-status pass';
        statusElem.textContent = 'PASS ✔';
      } else {
        statusElem.className = 'tc-status fail';
        statusElem.textContent = 'FAIL ✘';
      }
    }, i * 180);
  });
}

// MASALA 5: FACTORIAL
function factorialCalc(n) {
  if (n === 0 || n === 1) return 1;
  let res = 1;
  for (let i = 1; i <= n; i++) {
    res *= i;
  }
  return res;
}

function testFactorial() {
  const n = parseInt(document.getElementById('p5-n').value, 10);
  const resBox = document.getElementById('result-p5');

  if (isNaN(n) || n < 0) {
    resBox.innerHTML = `
      <span class="status-badge fail">Xatolik</span>
      <div class="calc-output" style="color: #ef4444;">Faqat manfiy bo'lmagan butun son kiriting (n >= 0)!</div>
    `;
    return;
  }

  if (n > 20) {
    resBox.innerHTML = `
      <span class="status-badge fail">Cheklov</span>
      <div class="calc-output" style="color: #ef4444;">Juda katta son! Iltimos, n <= 20 kiriting.</div>
    `;
    return;
  }

  const result = factorialCalc(n);
  resBox.innerHTML = `
    <span class="status-badge success">Hisoblandi</span>
    <div class="calc-output">
      <strong>Chaqiruv:</strong> factorial(${n})<br>
      <strong>Natija (${n}!):</strong> <span style="color: #2563eb; font-weight: bold; font-size: 1.1rem;">${result}</span>
    </div>
  `;
}

function runAutomatedFactorialTests() {
  const tests = [
    { n: 5, expected: 120, id: 'tc5-1' },
    { n: 0, expected: 1, id: 'tc5-2' },
    { n: 6, expected: 720, id: 'tc5-3' }
  ];

  tests.forEach((t, i) => {
    setTimeout(() => {
      const actual = factorialCalc(t.n);
      const elem = document.getElementById(t.id);
      const statusElem = elem.querySelector('.tc-status');
      if (actual === t.expected) {
        statusElem.className = 'tc-status pass';
        statusElem.textContent = 'PASS ✔';
      } else {
        statusElem.className = 'tc-status fail';
        statusElem.textContent = 'FAIL ✘';
      }
    }, i * 180);
  });
}

// MASALA 6: FIBONACCI
function fibonacciCalc(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  const seq = [0, 1];
  while (seq.length < n) {
    const nextVal = seq[seq.length - 1] + seq[seq.length - 2];
    seq.push(nextVal);
  }
  return seq;
}

function testFibonacci() {
  const n = parseInt(document.getElementById('p6-n').value, 10);
  const resBox = document.getElementById('result-p6');

  if (isNaN(n) || n <= 0) {
    resBox.innerHTML = `
      <span class="status-badge fail">Xatolik</span>
      <div class="calc-output" style="color: #ef4444;">Iltimos, n >= 1 musbat butun son kiriting!</div>
    `;
    return;
  }

  const seq = fibonacciCalc(n);
  resBox.innerHTML = `
    <span class="status-badge success">Hosil qilindi</span>
    <div class="calc-output">
      <strong>Chaqiruv:</strong> fibonacci(${n})<br>
      <strong>Qaytgan ro'yxat:</strong> <span style="color: #2563eb; font-weight: bold;">[${seq.join(', ')}]</span>
    </div>
  `;
}

function runAutomatedFibonacciTests() {
  const tests = [
    { n: 1, expected: [0], id: 'tc6-1' },
    { n: 5, expected: [0, 1, 1, 2, 3], id: 'tc6-2' },
    { n: 8, expected: [0, 1, 1, 2, 3, 5, 8, 13], id: 'tc6-3' }
  ];

  tests.forEach((t, i) => {
    setTimeout(() => {
      const actual = fibonacciCalc(t.n);
      const elem = document.getElementById(t.id);
      const statusElem = elem.querySelector('.tc-status');
      const isMatch = JSON.stringify(actual) === JSON.stringify(t.expected);
      if (isMatch) {
        statusElem.className = 'tc-status pass';
        statusElem.textContent = 'PASS ✔';
      } else {
        statusElem.className = 'tc-status fail';
        statusElem.textContent = 'FAIL ✘';
      }
    }, i * 180);
  });
}

// ========================================================
// 5. ACTIVE RECALL QUIZ (VIKTORINA MANTIG'I)
// ========================================================

const quizData = {
  1: {
    answered: false,
    correctExplanation: "To'g'ri! Pythonda yangi funksiya yaratish uchun 'def' (define so'zidan olingan) kalit so'zi ishlatiladi.",
    wrongExplanation: "Noto'g'ri. Pythonda funksiya faqat 'def' kalit so'zi orqali e'lon qilinadi (boshqa tillardagi 'function' emas)."
  },
  2: {
    answered: false,
    correctExplanation: "A'lo darajada! Parametr funksiya e'lon qilinayotganda qavs ichida turadigan 'tutqich' o'zgaruvchidir, argument esa unga yuboriladigan haqiqiy ma'lumotdir.",
    wrongExplanation: "Noto'g'ri. Parametr — ta'rifdagi o'zgaruvchi (handle), Argument — chaqiruv paytida beriladigan aniq qiymatdir."
  },
  3: {
    answered: false,
    correctExplanation: "Barakalla! Agar funksiya return qilmasa, Pythonda u avtomatik ravishda 'None' (hech narsa) maxsus obyektini qaytaradi.",
    wrongExplanation: "Noto'g'ri. Python hech qanday return bo'lmaganda yashirincha 'None' qiymatini qaytaradi."
  },
  4: {
    answered: false,
    correctExplanation: "To'g'ri! b=2 standart qiymatga ega bo'lgani sababli, faqat 3 berilganda: a=3, b=2 bo'ladi va 3 ** 2 = 9 qaytadi.",
    wrongExplanation: "Noto'g'ri. b=2 standart parametrdir. calc(3) chaqirilganda a=3, b=2 bo'ladi va 3 ** 2 = 9 hisoblanadi."
  },
  5: {
    answered: false,
    correctExplanation: "To'g'ri! DRY — 'Don't Repeat Yourself' (O'zingizni takrorlamang). Dasturlashda bir xil kodni qayta yozmasdan, funksiyaga aylantirish lozim.",
    wrongExplanation: "Noto'g'ri. DRY tamoyili 'Don't Repeat Yourself' deb nomlanadi."
  }
};

let userScore = 0;
let totalAnswered = 0;

function checkAnswer(qNum, btnElem, isCorrect) {
  if (quizData[qNum].answered) return;
  quizData[qNum].answered = true;
  totalAnswered++;

  const card = document.getElementById(`q${qNum}`);
  const feedback = card.querySelector('.q-feedback');
  const allBtns = card.querySelectorAll('.q-opt');

  // Tugmalarni nofaol qilish
  allBtns.forEach(btn => {
    btn.disabled = true;
  });

  if (isCorrect) {
    userScore++;
    btnElem.classList.add('correct');
    feedback.className = 'q-feedback correct-fb';
    feedback.innerHTML = `<strong>✔ To'g'ri javob!</strong> ${quizData[qNum].correctExplanation}`;
  } else {
    btnElem.classList.add('incorrect');
    feedback.className = 'q-feedback incorrect-fb';
    feedback.innerHTML = `<strong>✘ Noto'g'ri javob.</strong> ${quizData[qNum].wrongExplanation}`;
    
    // To'g'ri variantni belgilab ko'rsatish
    allBtns.forEach(btn => {
      if (btn.getAttribute('onclick').includes('true')) {
        btn.classList.add('correct');
      }
    });
  }

  feedback.classList.remove('hidden');
  updateQuizSummary();
}

function updateQuizSummary() {
  const scoreText = document.getElementById('scoreText');
  const scoreMsg = document.getElementById('scoreMessage');
  scoreText.textContent = `${userScore} / 5`;

  if (totalAnswered === 5) {
    if (userScore === 5) {
      scoreMsg.innerHTML = "🏆 <strong>Ajoyib natija! 5/5!</strong> Siz Python funksiyalari mavzusini 100% mukammal o'zlashtirdingiz!";
    } else if (userScore >= 3) {
      scoreMsg.innerHTML = "👏 <strong>Yaxshi natija!</strong> Asosiy tushunchalarni yaxshi bilasiz, biroz qaytarib ko'rish foydali bo'ladi.";
    } else {
      scoreMsg.innerHTML = "💡 <strong>Mavzuni yana bir bor ko'rib chiqing.</strong> Nazariy tushuntirishlarni o'qib, yana qayta urinib ko'ring!";
    }
  }
}

function resetQuiz() {
  userScore = 0;
  totalAnswered = 0;
  for (let i = 1; i <= 5; i++) {
    quizData[i].answered = false;
    const card = document.getElementById(`q${i}`);
    const feedback = card.querySelector('.q-feedback');
    const allBtns = card.querySelectorAll('.q-opt');

    feedback.classList.add('hidden');
    feedback.className = 'q-feedback hidden';
    allBtns.forEach(btn => {
      btn.disabled = false;
      btn.classList.remove('correct', 'incorrect');
    });
  }
  document.getElementById('scoreText').textContent = '0 / 5';
  document.getElementById('scoreMessage').textContent = "Barcha savollarga javob bering va o'z darajangizni baholang!";
}
