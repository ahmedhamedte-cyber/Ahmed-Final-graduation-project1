// Initialize Lucide Icons
lucide.createIcons();

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// 1. Hero Animations
gsap.from("#heroTitle", { opacity: 0, y: -50, duration: 1.5, ease: "power4.out" });
gsap.from("#heroQuote", { opacity: 0, scale: 0.8, duration: 1.5, delay: 0.5, ease: "back.out(1.7)" });

// 2. Scroll Animations for Journey Boxes
gsap.from(".reveal-left", {
    scrollTrigger: { trigger: ".reveal-left", start: "top 80%" },
    x: -100, opacity: 0, duration: 1
});

gsap.from(".reveal-right", {
    scrollTrigger: { trigger: ".reveal-right", start: "top 80%" },
    x: 100, opacity: 0, duration: 1
});

// 3. Skills Progress Bar Animation
gsap.utils.toArray(".progress-fill").forEach(bar => {
    gsap.to(bar, {
        scrollTrigger: { trigger: bar, start: "top 90%" },
        width: bar.getAttribute("data-width"),
        duration: 2,
        ease: "power2.out"
    });
});

// 4. Achievement Cards Stagger
gsap.from(".achievement-card", {
    scrollTrigger: { trigger: ".achievement-grid", start: "top 85%" },
    y: 50, opacity: 0, stagger: 0.1, duration: 0.8
});

// 5. Dark Mode Logic
const themeBtn = document.getElementById('themeBtn');
const body = document.body;

themeBtn.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    body.setAttribute('data-theme', newTheme);
    themeBtn.innerHTML = newTheme === 'light' ? '🌓 Toggle Mode' : '☀️ Light Mode';
});