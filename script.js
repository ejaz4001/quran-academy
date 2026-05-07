document.addEventListener('DOMContentLoaded', () => {
    // Accordion Logic
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mobile Menu Toggle (simplified)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            // This would normally toggle a side menu class
            alert('Mobile menu clicked');
        });
    }

    // Quran Player Logic
    const qariSelect = document.getElementById('qari-select');
    const surahSelect = document.getElementById('surah-select');
    const playBtn = document.getElementById('main-play-btn');
    const audio = document.getElementById('quran-audio');
    const displayQari = document.getElementById('display-qari');
    const displaySurah = document.getElementById('display-surah');
    const progressFill = document.getElementById('progress-fill');

    const surahNames = [
        "الفاتحہ", "البقرہ", "آل عمران", "النساء", "المائدہ", "الانعام", "الاعراف", "الانفال", "التوبہ", "یونس", "ھود", "یوسف", "الرعد", "ابراہیم", "الحجر", "النحل", "الاسراء", "الکہف", "مریم", "طہ", "الانبیاء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنکبوت", "الروم", "لقمان", "السجدہ", "الاحزاب", "سبا", "فاطر", "یس", "الصفت", "ص", "الزمر", "غافر", "فصلت", "الشوری", "الزخرف", "الدخان", "الجاثیہ", "الاحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاریات", "الطور", "النجم", "القمر", "الرحمن", "الواقعہ", "الحدید", "المجادلہ", "الحشر", "الممتحنہ", "الصف", "الجمعہ", "المنافقون", "التغابن", "الطلاق", "التحریم", "الملک", "القلم", "الحاقہ", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القیامہ", "النسان", "المرسلات", "النبا", "النازعات", "عبس", "التکویر", "الانفطار", "المطففین", "الانشقاق", "البروج", "الطارق", "الاعلی", "الغاشیہ", "الفجر", "البلد", "الشمس", "اللیل", "الضحی", "الشرح", "التین", "العلق", "القدر", "البینہ", "الزلزلہ", "العادیات", "القارعہ", "التکاثر", "العصر", "الہمزہ", "الفیل", "قریش", "الماعون", "الکوثر", "الکافرون", "النصر", "المسد", "الاخلاص", "الفلق", "الناس"
    ];

    // Populate Surah Select
    surahNames.forEach((name, index) => {
        const option = document.createElement('option');
        option.value = (index + 1).toString().padStart(3, '0');
        option.textContent = `${index + 1}. ${name}`;
        surahSelect.appendChild(option);
    });

    function updateAudioSource() {
        const qariBaseUrl = qariSelect.value;
        const surahNum = surahSelect.value;
        
        // Update display
        displayQari.textContent = qariSelect.options[qariSelect.selectedIndex].text;
        displaySurah.textContent = `سورۃ ${surahNames[parseInt(surahNum) - 1]}`;

        // Set source and handle potential errors
        audio.src = `${qariBaseUrl}${surahNum}.mp3`;
        
        // Auto-play if already playing
        if (!audio.paused) {
            audio.play().catch(e => {
                console.log("Audio play failed, trying fallback...");
                // Try 1.mp3 instead of 001.mp3 if needed
                const simpleNum = parseInt(surahNum).toString();
                audio.src = `${qariBaseUrl}${simpleNum}.mp3`;
                audio.play();
            });
        }
    }

    qariSelect.addEventListener('change', updateAudioSource);
    surahSelect.addEventListener('change', updateAudioSource);

    playBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().then(() => {
                playBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
            }).catch(e => {
                // Try fallback (1.mp3 instead of 001.mp3)
                const surahNum = surahSelect.value;
                const qariBaseUrl = qariSelect.value;
                const simpleNum = parseInt(surahNum).toString();
                audio.src = `${qariBaseUrl}${simpleNum}.mp3`;
                
                audio.play().then(() => {
                    playBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
                }).catch(err => {
                    alert("آڈیو لوڈ نہیں ہو سکی۔ براہ کرم دوبارہ کوشش کریں یا سرور تبدیل کریں۔");
                });
            });
        } else {
            audio.pause();
            playBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
        }
    });

    audio.addEventListener('timeupdate', () => {
        const percent = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = `${percent}%`;
    });

    audio.addEventListener('ended', () => {
        playBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    });

    // Language Switcher Logic
    const btnUr = document.getElementById('btn-ur');
    const btnEn = document.getElementById('btn-en');
    const translatableElements = document.querySelectorAll('[data-en]');

    if (btnUr && btnEn) {
        function switchLanguage(lang) {
            if (lang === 'en') {
                btnEn.classList.add('active');
                btnUr.classList.remove('active');
                document.documentElement.dir = 'ltr';
                document.body.style.fontFamily = "'Outfit', sans-serif";
                translatableElements.forEach(el => {
                    if (!el.dataset.ur) el.dataset.ur = el.innerHTML;
                    el.innerHTML = el.dataset.en;
                });
            } else {
                btnUr.classList.add('active');
                btnEn.classList.remove('active');
                document.documentElement.dir = 'rtl';
                document.body.style.fontFamily = "'Noto Nastaliq Urdu', serif";
                translatableElements.forEach(el => {
                    el.innerHTML = el.dataset.ur || el.innerHTML;
                });
            }
        }

        btnEn.addEventListener('click', (e) => { e.preventDefault(); switchLanguage('en'); });
        btnUr.addEventListener('click', (e) => { e.preventDefault(); switchLanguage('ur'); });
    }



    // Handle Scroll Animations for new components
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.teacher-card, .feature-item, .pricing-card, .quran-player-container').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});
