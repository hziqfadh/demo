// 1. Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");
const navLinks = navbar.querySelectorAll("a");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", navbar.classList.contains("active"));
});

navLinks.forEach(link =>
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    })
);

// 2. Dark / light theme toggle
const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "☀️ Light Mode";
}
themeToggle.addEventListener("click", () => {
    const light = document.body.classList.toggle("light");
    themeToggle.textContent = light ? "☀️ Light Mode" : "🌙 Dark Mode";
    localStorage.setItem("theme", light ? "light" : "dark");
});

// 3. Scroll reveal + 4. Active nav link
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");

        navLinks.forEach(link =>
            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + entry.target.id
            )
        );
    });
}, { threshold: 0.15 });

sections.forEach(s => observer.observe(s));

// 5. Back to top
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 300);
});

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


// ============================================================
// 6. Live clock
// ============================================================
const clock = document.getElementById("clock");

function updateClock() {
    if (!clock) return;
    const now = new Date();
    clock.textContent = now.toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();


// ============================================================
// 7. Current year in footer
// ============================================================
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();


// ============================================================
// 8. Image lightbox — click image to show full size
// ============================================================
const projectImages = document.querySelectorAll(".project-card img");

projectImages.forEach(img => {
    img.addEventListener("click", () => {
        const overlay = document.createElement("div");
        overlay.className = "lightbox";

        const bigImg = document.createElement("img");
        bigImg.src = img.src;
        bigImg.alt = img.alt;

        const closeBtn = document.createElement("button");
        closeBtn.className = "lightbox-close";
        closeBtn.textContent = "✕";

        overlay.appendChild(bigImg);
        overlay.appendChild(closeBtn);
        document.body.appendChild(overlay);

        overlay.addEventListener("click", () => overlay.remove());
    });

// 9. Click email to copy
const emailLink = document.querySelector('a[href^="mailto:"]');
if (emailLink) {
    emailLink.addEventListener("click", (e) => {
        e.preventDefault();
        navigator.clipboard.writeText("haziqfadhlillah@gmail.com");
        emailLink.textContent = "✅ Copied!";
        setTimeout(() => {
            emailLink.textContent = "haziqfadhlillah@gmail.com";
        }, 2000);
    });
}

// 10. Add hover class to all links
document.querySelectorAll("a").forEach(link => {
    link.addEventListener("mouseenter", () => link.classList.add("hovering"));
    link.addEventListener("mouseleave", () => link.classList.remove("hovering"));
});

    
});

