// Bootstrap Tooltips
var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl)
});

// Preloader
var preloder = document.getElementById("preloder");
function preloder1() {
    preloder.style.display = 'none';
}

// Sticky Navbar
window.addEventListener('scroll', function () {
    var header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 0);
});

// Typed.js
new Typed('#typed', {
    strings: ['Full Stack Web Developer', 'Front-end Designer', 'Back-end Developer', 'WordPress Theme Developer'],
    typeSpeed: 140,
    loop: true
});

// AOS (Animate On Scroll)
AOS.init({ duration: 800, once: true });

// Swiper - Testimonials
new Swiper('.testimonial-swiper', {
    loop: true,
    autoplay: { delay: 5000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    slidesPerView: 1,
});

// Skill bar fill animation — triggers when the progress bar section scrolls into view
var skillSection = document.querySelector('.prograss-bar');
if (skillSection) {
    var skillObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                document.querySelectorAll('.skill-fill').forEach(function (bar) {
                    bar.classList.add('animate');
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    skillObserver.observe(skillSection);
}
