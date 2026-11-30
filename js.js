    // رسالة ترحيب في الكونسول
    console.log("🎮 مرحبًا بك في موقع FIFA!");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // تمرير ناعم عند النقر على روابط القائمة
    document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    });
    });

    // تغيير خلفية الناف بار عند التمرير
    const navbar = document.querySelector('.navbar');
    if (navbar) {
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
    }

    // زر العودة لأعلى الصفحة
    const scrollBtn = document.createElement("button");
    scrollBtn.innerText = "↑";
    scrollBtn.className = "scroll-top-btn";
    scrollBtn.type = "button";
    scrollBtn.setAttribute("aria-label", "العودة لأعلى الصفحة");
    scrollBtn.style.display = "none";
    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
    scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
    }, { passive: true });

    scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    });

    // زر التحميل المعطّل فقط (قبل كده كان بياخد أول .btn في الصفحة، يعني زرار الهيرو)
    const downloadBtn = document.querySelector('.download .btn.disabled');
    if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
        const note = document.getElementById('download-note');
        if (note) note.textContent = "اللعبة مش متاحة للتحميل حاليًا، الرابط هيضاف لما يتوفر.";
    });
    }

    // سنة الفوتر الحالية بدل 2025 ثابتة
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
