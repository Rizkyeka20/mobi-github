const wrapper = document.getElementById('sliderWrapper');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('sliderDots');

let currentIndex = 0;

// Membuat sistem navigasi dots secara dinamis
slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function updateSlider() {
    wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
    });
}

function goToSlide(index) {
    currentIndex = index;
    updateSlider();
}

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
});

// Fitur Auto Slide
let autoSlide = setInterval(() => {
    nextBtn.click();
}, 4000);

const container = document.querySelector('.slider-container');
container.addEventListener('mouseenter', () => clearInterval(autoSlide));
container.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => { nextBtn.click(); }, 4000);
});
// ==========================================================================
// FITUR TEXT REVEAL BUAT FASILIITAS MOBI
// ==========================================================================
document.addEventListener("DOMContentLoaded", function() {
    const facilityItems = document.querySelectorAll('.facilities-list li');
    const facilitySection = document.querySelector('.facilities');

    if (facilitySection && facilityItems.length > 0) {
        // Konfigurasi observer: Animasi mulai saat 20% elemen terlihat di layar
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.2 
        };

        const facilityObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Berikan delay berurutan (staggered) untuk setiap elemen <li>
                    facilityItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('reveal-active');
                        }, index * 150); // 150ms adalah jeda kemunculan antar list
                    });
                    
                    // Hentikan observer agar animasi tidak berulang saat di-scroll naik-turun
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        facilityObserver.observe(facilitySection);
    }
});
// ==========================================================================
// EFEK PARALLAX BUAT TAMPILAN AWAL
// ==========================================================================
document.addEventListener("scroll", function() {
    const heroImage = document.querySelector('.hero img');
    let scrollPosition = window.scrollY;
    
    // Menggeser gambar ke bawah secara perlahan (0.4 adalah kecepatan efeknya)
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrollPosition * 0.4}px)`;
    }
});