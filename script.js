document.addEventListener('DOMContentLoaded', function() {
    // --- Carousel Logic ---
    let currentIndex = 0;
    const slides = document.querySelectorAll('.hero-slide');
    const totalSlides = slides.length;
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let autoSlideInterval;

    function updateCarousel() {
        if (totalSlides === 0) return;
        slides.forEach((slide, index) => {
            slide.classList.remove('active');
        });
        slides[currentIndex].classList.add('active');
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }

    function startAutoSlide() {
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(showNext, 5000);
    }

    if(prevBtn && nextBtn && totalSlides > 0) {
        nextBtn.addEventListener('click', () => {
            showNext();
            startAutoSlide(); 
        });

        prevBtn.addEventListener('click', () => {
            showPrev();
            startAutoSlide(); 
        });
        
        updateCarousel();
        startAutoSlide();
    }

    // --- Language Switcher Logic ---
    const languageSwitcher = document.getElementById('language-switcher');
    const langButtons = languageSwitcher.querySelectorAll('button');
    let currentLang = localStorage.getItem('lang') || 'zh-CN';

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('lang', lang);
        
        document.documentElement.lang = lang.startsWith('zh') ? 'zh-CN' : 'en-US';

        const elementsToTranslate = document.querySelectorAll('[data-key]');
        elementsToTranslate.forEach(el => {
            const key = el.getAttribute('data-key');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        langButtons.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });
    }

    if (languageSwitcher && typeof translations !== 'undefined') {
        langButtons.forEach(button => {
            button.addEventListener('click', () => {
                const lang = button.getAttribute('data-lang');
                setLanguage(lang);
            });
        });
        
        // Set initial language on page load
        setLanguage(currentLang);
    }
});