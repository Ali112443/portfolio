const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function setActiveLink(id) {
  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
  });
}

// Smooth scroll for in-page links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    const target = href && href.length > 1 ? document.querySelector(href) : null;
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
    if (navLinks.includes(link)) setActiveLink(target.id);
    history.pushState(null, "", href);
  });
});

if ("IntersectionObserver" in window) {
  // Active nav item
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    },
    { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
  );
  sections.forEach((section) => navObserver.observe(section));

  // Reveal on scroll
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
} else {
  document.documentElement.classList.add("no-observer");
}

// Cursor spotlight (desktop pointers only)
const spotlight = document.querySelector(".spotlight");
if (spotlight && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener(
    "pointermove",
    (e) => {
      spotlight.style.setProperty("--mx", `${e.clientX}px`);
      spotlight.style.setProperty("--my", `${e.clientY}px`);
    },
    { passive: true }
  );
}

// Copy email
const copyBtn = document.querySelector(".copy-btn");
if (copyBtn) {
  const label = copyBtn.querySelector(".copy-text");
  const original = label.textContent;
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.copy);
      label.textContent = "Copied to clipboard ✓";
      copyBtn.classList.add("is-copied");
    } catch {
      window.location.href = `mailto:${copyBtn.dataset.copy}`;
      return;
    }
    setTimeout(() => {
      label.textContent = original;
      copyBtn.classList.remove("is-copied");
    }, 1800);
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
