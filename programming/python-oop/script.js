/**
 * Python OOP: Noldan Doskagacha - Interaktiv Skript
 * Barcha ta'riflar, tushuntirishlar va xabarlar o'zbek tilida.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. Terminal Natijalari Lug'ati (Terminal Output Simulation)
  // ==========================================================================
  const terminalOutputs = {
    'code-1': [
      "Mening mashinam g'ildiraklari: 4",
      "Obyekt turi: <class '__main__.Car'>"
    ],
    'code-2': [
      "Oq Cobalt yo'lga chiqdi! Vrum-vrum...",
      "Qizil Model 3 yo'lga chiqdi! Vrum-vrum..."
    ],
    'code-3': [
      "Balans: 50000",
      "20000 so'm qo'shildi. Yangi balans: 70000"
    ],
    'code-4': [
      "Olapar ovqatlanyapti...",
      "Olapar vov-vov qildi!"
    ],
    'code-5': [
      "Vov-vov!",
      "Miyov-miyov!",
      "Vov-vov!"
    ],
    'code-6': [
      "Click orqali 150000 so'm to'landi!"
    ]
  };

  // Terminal Runner tugmalari
  const runButtons = document.querySelectorAll('.run-code-btn');
  runButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const codeId = btn.getAttribute('data-code');
      const outputId = btn.getAttribute('data-output');
      const outputElem = document.getElementById(outputId);
      if (!outputElem) return;

      const linesContainer = outputElem.querySelector('.term-lines');
      const statusElem = outputElem.querySelector('.term-status');

      btn.disabled = true;
      btn.innerHTML = `<span class="play-icon">⏳</span> Bajarilmoqda...`;
      statusElem.textContent = "Bajarilmoqda...";
      statusElem.style.color = "#facc15";
      linesContainer.innerHTML = '';

      const lines = terminalOutputs[codeId] || ["Dastur muvaffaqiyatli yakunlandi."];

      // Terminal yozish simulyatsiyasi
      let currentLine = 0;
      const interval = setInterval(() => {
        if (currentLine < lines.length) {
          const div = document.createElement('div');
          div.textContent = lines[currentLine];
          div.style.opacity = '0';
          div.style.transform = 'translateY(4px)';
          div.style.transition = 'all 0.25s ease';
          linesContainer.appendChild(div);

          setTimeout(() => {
            div.style.opacity = '1';
            div.style.transform = 'translateY(0)';
          }, 30);

          currentLine++;
        } else {
          clearInterval(interval);
          statusElem.textContent = "Bajarildi (Chiqish kodi: 0)";
          statusElem.style.color = "#10b981";
          btn.disabled = false;
          btn.innerHTML = `<span class="play-icon">↻</span> Qaytadan Ishga Tushirish`;
        }
      }, 400);
    });
  });

  // ==========================================================================
  // 2. Nusxa Olish (Copy Code)
  // ==========================================================================
  const copyButtons = document.querySelectorAll('.copy-code-btn');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const codeElem = document.getElementById(targetId);
      if (!codeElem) return;

      // Faqat matnni ajratib olish (qator raqamlarsiz)
      const lines = codeElem.querySelectorAll('.line');
      let text = '';
      if (lines.length > 0) {
        text = Array.from(lines).map(l => {
          const clone = l.cloneNode(true);
          const ln = clone.querySelector('.ln');
          if (ln) ln.remove();
          return clone.textContent;
        }).join('\n');
      } else {
        text = codeElem.innerText;
      }

      navigator.clipboard.writeText(text).then(() => {
        const originalText = btn.textContent;
        btn.textContent = "Nusxalandi! ✓";
        btn.style.backgroundColor = "#10b981";
        btn.style.color = "#ffffff";
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.backgroundColor = "";
          btn.style.color = "";
        }, 2000);
      });
    });
  });

  // ==========================================================================
  // 3. O'qish Jarayoni Bar (Scroll Progress Bar)
  // ==========================================================================
  const progressBar = document.getElementById('reading-progress');
  window.addEventListener('scroll', () => {
    if (document.body.classList.contains('slide-mode')) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }
  });

  // ==========================================================================
  // 4. Navigatsiya va Bo'limga O'tish
  // ==========================================================================
  const navBtns = document.querySelectorAll('.nav-btn');
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');

      if (document.body.classList.contains('slide-mode')) {
        // Slayd rejimida tegishli slaydga o'tish
        if (targetId === 'all') {
          goToSlide(0);
        } else {
          const slideIndex = slides.findIndex(s => s.id === targetId);
          if (slideIndex !== -1) goToSlide(slideIndex);
        }
      } else {
        // Scroll rejimida silliq siljish
        navBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        if (targetId === 'all') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
            const headerOffset = 70;
            const elementPosition = targetEl.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
          }
        }
      }
    });
  });

  // ==========================================================================
  // 5. Taqdimot Rejimi (Slide Mode)
  // ==========================================================================
  const toggleViewBtn = document.getElementById('toggle-view-mode');
  const slideNavBar = document.getElementById('slide-nav-bar');
  const prevSlideBtn = document.getElementById('prev-slide-btn');
  const nextSlideBtn = document.getElementById('next-slide-btn');
  const exitSlideBtn = document.getElementById('exit-slide-btn');
  const slideCounter = document.getElementById('slide-counter');
  const slideIndicatorsContainer = document.getElementById('slide-indicators');

  const slides = Array.from(document.querySelectorAll('.presentation-step'));
  let currentSlide = 0;

  // Indikator nuqtalarni yaratish
  if (slideIndicatorsContainer) {
    slides.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.className = `indicator-dot ${idx === 0 ? 'active' : ''}`;
      dot.addEventListener('click', () => goToSlide(idx));
      slideIndicatorsContainer.appendChild(dot);
    });
  }

  function updateSlideUI() {
    slides.forEach((slide, idx) => {
      if (idx === currentSlide) {
        slide.classList.add('active-slide');
      } else {
        slide.classList.remove('active-slide');
      }
    });

    // Indikatorlarni yangilash
    const dots = document.querySelectorAll('.indicator-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlide);
    });

    slideCounter.textContent = `${currentSlide + 1} / ${slides.length}`;
    prevSlideBtn.disabled = currentSlide === 0;
    nextSlideBtn.disabled = currentSlide === slides.length - 1;

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goToSlide(index) {
    if (index >= 0 && index < slides.length) {
      currentSlide = index;
      updateSlideUI();
    }
  }

  function enterSlideMode() {
    document.body.classList.add('slide-mode');
    slideNavBar.style.display = 'flex';
    toggleViewBtn.querySelector('.mode-label').textContent = "Scroll Rejimi";
    toggleViewBtn.querySelector('.mode-icon').textContent = "📜";
    goToSlide(0);
  }

  function exitSlideMode() {
    document.body.classList.remove('slide-mode');
    slideNavBar.style.display = 'none';
    toggleViewBtn.querySelector('.mode-label').textContent = "Taqdimot Rejimi";
    toggleViewBtn.querySelector('.mode-icon').textContent = "📑";
  }

  toggleViewBtn.addEventListener('click', () => {
    if (document.body.classList.contains('slide-mode')) {
      exitSlideMode();
    } else {
      enterSlideMode();
    }
  });

  if (exitSlideBtn) exitSlideBtn.addEventListener('click', exitSlideMode);
  if (prevSlideBtn) prevSlideBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  if (nextSlideBtn) nextSlideBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

  // Klaviatura orqali slayd boshqaruvi
  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      if (!document.body.classList.contains('slide-mode')) {
        enterSlideMode();
      } else {
        goToSlide(currentSlide + 1);
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      if (document.body.classList.contains('slide-mode')) {
        goToSlide(currentSlide - 1);
      }
    } else if (e.key === 'Escape') {
      if (document.body.classList.contains('slide-mode')) {
        exitSlideMode();
      }
    }
  });

  // ==========================================================================
  // 6. Doska Mashqlari (Whiteboard Practice: Active Recall)
  // ==========================================================================

  // Tablarni almashtirish
  const wbTabBtns = document.querySelectorAll('.wb-tab-btn');
  const wbPanels = document.querySelectorAll('.wb-exercise-panel');

  wbTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      wbTabBtns.forEach(b => b.classList.remove('active'));
      wbPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(`${btn.getAttribute('data-task')}-panel`);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  // 1-MASHQ TEKSHIRUVI (BankHisobi)
  const verifyTask1Btn = document.getElementById('verify-task1-btn');
  const resetTask1Btn = document.getElementById('reset-task1-btn');
  const feedbackTask1 = document.getElementById('feedback-task1');

  verifyTask1Btn.addEventListener('click', () => {
    const c1 = document.getElementById('t1_c1');
    const c2 = document.getElementById('t1_c2');
    const c3 = document.getElementById('t1_c3');
    const c4 = document.getElementById('t1_c4');
    const c5 = document.getElementById('t1_c5');

    let errors = [];

    // Validatsiya
    if (c1.value.trim().toLowerCase() === 'bankaccount') {
      c1.className = 'code-input correct';
    } else {
      c1.className = 'code-input wrong';
      errors.push("1. Klass nomi 'BankAccount' bo'lishi kerak.");
    }

    if (c2.value.trim() === '__init__') {
      c2.className = 'code-input correct';
    } else {
      c2.className = 'code-input wrong';
      errors.push("2. Konstruktor nomi '__init__' bo'lishi kerak.");
    }

    if (c3.value.trim() === 'self') {
      c3.className = 'code-input correct';
    } else {
      c3.className = 'code-input wrong';
      errors.push("3. Har bir metodning 1-parametri 'self' bo'lishi shart!");
    }

    const val4 = c4.value.trim();
    if (val4 === '__balance' || val4 === '_balance') {
      c4.className = 'code-input correct';
    } else {
      c4.className = 'code-input wrong';
      errors.push("4. Yashirin balans atributi '__balance' (private) bo'lishi lozim.");
    }

    const val5 = c5.value.trim();
    if (val5 === val4 && (val5 === '__balance' || val5 === '_balance')) {
      c5.className = 'code-input correct';
    } else {
      c5.className = 'code-input wrong';
      errors.push("5. Depozit qilishda ham aynan o'sha maxfiy balansga pul qo'shiladi.");
    }

    if (errors.length === 0) {
      feedbackTask1.className = 'task-feedback success';
      feedbackTask1.innerHTML = '🎉 Barakalla! Barcha bo\'shliqlar to\'g\'ri to\'ldirildi. Siz doskada BankAccount klassini bexato yozishga tayyorsiz!';
    } else {
      feedbackTask1.className = 'task-feedback error';
      feedbackTask1.innerHTML = '⚠️ Quyidagi xatolarni to\'g\'rilang:<br>' + errors.join('<br>');
    }
  });

  resetTask1Btn.addEventListener('click', () => {
    ['t1_c1', 't1_c2', 't1_c3', 't1_c4', 't1_c5'].forEach(id => {
      const el = document.getElementById(id);
      el.value = '';
      el.className = 'code-input';
    });
    feedbackTask1.style.display = 'none';
  });

  // 2-MASHQ TEKSHIRUVI (Hayvonlar Vorisligi)
  const verifyTask2Btn = document.getElementById('verify-task2-btn');
  const resetTask2Btn = document.getElementById('reset-task2-btn');
  const feedbackTask2 = document.getElementById('feedback-task2');

  verifyTask2Btn.addEventListener('click', () => {
    const c1 = document.getElementById('t2_c1');
    const c2 = document.getElementById('t2_c2');
    const c3 = document.getElementById('t2_c3');

    let errors = [];

    if (c1.value.trim().toLowerCase() === 'animal') {
      c1.className = 'code-input correct';
    } else {
      c1.className = 'code-input wrong';
      errors.push("1. Bola klass qavs ichida Ota klass nomini (Animal) qabul qiladi.");
    }

    const c2Val = c2.value.trim().replace(/\s+/g, '');
    if (c2Val === 'super()') {
      c2.className = 'code-input correct';
    } else {
      c2.className = 'code-input wrong';
      errors.push("2. Ota klassning metodiga murojaat qilish uchun 'super()' deb yoziladi.");
    }

    if (c3.value.trim() === 'breed') {
      c3.className = 'code-input correct';
    } else {
      c3.className = 'code-input wrong';
      errors.push("3. Zotini saqlash uchun 'self.breed = breed' atributi beriladi.");
    }

    if (errors.length === 0) {
      feedbackTask2.className = 'task-feedback success';
      feedbackTask2.innerHTML = '🏆 Ajoyib natija! super() va vorislik sintaksisini xotiradan to\'g\'ri yozdingiz!';
    } else {
      feedbackTask2.className = 'task-feedback error';
      feedbackTask2.innerHTML = '⚠️ Xatolar:<br>' + errors.join('<br>');
    }
  });

  resetTask2Btn.addEventListener('click', () => {
    ['t2_c1', 't2_c2', 't2_c3'].forEach(id => {
      const el = document.getElementById(id);
      el.value = '';
      el.className = 'code-input';
    });
    feedbackTask2.style.display = 'none';
  });

  // 3-MASHQ: ERKIN DOSKA MUHARRIRI (Whiteboard Free Editor)
  const freeEditor = document.getElementById('wb-free-editor');
  const runWbCodeBtn = document.getElementById('run-wb-code-btn');
  const loadTemplateBtn = document.getElementById('load-template-btn');
  const clearEditorBtn = document.getElementById('clear-editor-btn');
  const wbResultBox = document.getElementById('wb-editor-result');

  const sampleStudentCode = `class Student:
    def __init__(self, name):
        self.name = name
        self.grades = []

    def add_grade(self, grade):
        self.grades.append(grade)

    def get_average(self):
        if not self.grades:
            return 0
        return sum(self.grades) / len(self.grades)

# Tekshirish
s = Student("Aziz")
s.add_grade(5)
s.add_grade(4)
print(f"{s.name}ning o'rtacha bahosi: {s.get_average()}")`;

  loadTemplateBtn.addEventListener('click', () => {
    freeEditor.value = sampleStudentCode;
    wbResultBox.style.display = 'none';
  });

  clearEditorBtn.addEventListener('click', () => {
    freeEditor.value = '';
    wbResultBox.style.display = 'none';
  });

  // Kodingizni xotiradan tahlil qiluvchi aqlli baholagich
  runWbCodeBtn.addEventListener('click', () => {
    const code = freeEditor.value;
    if (!code.trim()) {
      wbResultBox.className = 'wb-result-box active';
      wbResultBox.style.background = '#fef2f2';
      wbResultBox.style.color = '#991b1b';
      wbResultBox.innerHTML = '⚠️ Iltimos, doskaga kodingizni yozing!';
      return;
    }

    let points = 0;
    let feedback = [];

    // 1. Klass e'loni
    if (/class\s+Student\s*:/i.test(code)) {
      points += 20;
      feedback.push("✅ <code>class Student:</code> to'g'ri e'lon qilingan (+20 ball)");
    } else {
      feedback.push("❌ <code>class Student:</code> topilmadi yoki ikki nuqta qo'yilmagan.");
    }

    // 2. __init__ va self
    if (/def\s+__init__\s*\(\s*self\s*,/i.test(code) || /def\s+__init__\s*\(\s*self\s*\)/i.test(code)) {
      points += 20;
      feedback.push("✅ <code>def __init__(self, ...)</code> konstruktori to'g'ri (+20 ball)");
    } else {
      feedback.push("❌ <code>__init__</code> va birinchi parametr sifatida <code>self</code> bo'lishi kerak.");
    }

    // 3. self.name va self.grades
    if (/self\.name\s*=/i.test(code) && /self\.grades\s*=/i.test(code)) {
      points += 20;
      feedback.push("✅ <code>self.name</code> va <code>self.grades</code> to'g'ri biriktirilgan (+20 ball)");
    } else {
      feedback.push("❌ Konstruktorda <code>self.name = name</code> va <code>self.grades = []</code> belgilanganmi?");
    }

    // 4. add_grade metodi
    if (/def\s+add_grade\s*\(\s*self\s*,/i.test(code) && /\.append\(/i.test(code)) {
      points += 20;
      feedback.push("✅ <code>add_grade(self, grade)</code> metodi bahoni ro'yxatga qo'shmoqda (+20 ball)");
    } else {
      feedback.push("❌ <code>add_grade(self, grade)</code> metodi va <code>.append()</code> chaqiruvi tekshirilsin.");
    }

    // 5. get_average metodi
    if (/def\s+get_average\s*\(\s*self\s*\)/i.test(code) && (/sum\(/i.test(code) || /len\(/i.test(code))) {
      points += 20;
      feedback.push("✅ <code>get_average(self)</code> o'rtacha qiymatni hisoblaydi (+20 ball)");
    } else {
      feedback.push("❌ <code>get_average(self)</code> metodida o'rtacha baho hisoblanganmi?");
    }

    wbResultBox.className = 'wb-result-box active';
    if (points >= 80) {
      wbResultBox.style.background = '#ecfdf5';
      wbResultBox.style.color = '#065f46';
      wbResultBox.style.border = '1px solid #10b981';
      wbResultBox.innerHTML = `<h4>🎉 Tabriklaymiz! Natija: ${points} / 100 ball</h4><p style="margin-top:0.5rem">Siz doskada OOP kodi yozishga to'liq tayyorsiz!</p><div style="margin-top:0.75rem">${feedback.join('<br>')}</div>`;
    } else {
      wbResultBox.style.background = '#fffbeb';
      wbResultBox.style.color = '#92400e';
      wbResultBox.style.border = '1px solid #f59e0b';
      wbResultBox.innerHTML = `<h4>Natija: ${points} / 100 ball</h4><p style="margin-top:0.5rem">Kodni yana bir bor ko'zdan kechiring va tuzating:</p><div style="margin-top:0.75rem">${feedback.join('<br>')}</div>`;
    }
  });

});
