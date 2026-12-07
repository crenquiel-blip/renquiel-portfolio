document.addEventListener("DOMContentLoaded", () => {
  // 1. macOS Loader
  const loader = document.getElementById("macos-loader");
  if (loader) {
    setTimeout(() => loader.classList.add("is-done"), 550);
  }

  // 2. Dark Mode Toggle (syncs <meta name="color-scheme"> + localStorage)
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById("theme-toggle");
  const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const getCurrentRenderedScheme = () => {
    const stored = localStorage.getItem("color-scheme");
    if (stored === "light" || stored === "dark") return stored;
    return systemDarkQuery.matches ? "dark" : "light";
  };

  const applyScheme = (value) => {
    if (metaScheme) metaScheme.content = value || "light dark";
  };

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const target = getCurrentRenderedScheme() === "dark" ? "light" : "dark";
      const systemScheme = systemDarkQuery.matches ? "dark" : "light";
      try {
        if (target === systemScheme) {
          localStorage.removeItem("color-scheme");
          applyScheme("light dark");
        } else {
          localStorage.setItem("color-scheme", target);
          applyScheme(target);
        }
      } catch (e) {
        applyScheme(target);
      }
    });
  }

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      applyScheme(e.newValue ?? "light dark");
    }
  });

  // 3. Mobile Navigation
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Active Section Detection
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navItems.forEach((item) => {
            item.classList.toggle("active", item.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((sec) => navObserver.observe(sec));

  // 5. Scroll Reveal
  const reveals = document.querySelectorAll(".reveal-up");
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-pending");
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => {
      el.classList.add("is-pending");
      revealObserver.observe(el);
    });
  }

  // 6. Back to Top
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 7. Contact Form Validation & AJAX Submit
  const contactForm = document.getElementById("contact-form");
  const formToast = document.getElementById("form-toast");
  const submitBtn = document.getElementById("submit-btn");

  const syncAria = (el) => {
    if (!el.matches?.("input, textarea")) return;
    const invalid = el.matches(":user-invalid");
    el.setAttribute("aria-invalid", invalid ? "true" : "false");
    const errId = el.dataset.error;
    if (errId) {
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errId);
      if (invalid) ids.push(errId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    }
  };

  if (contactForm) {
    contactForm.querySelectorAll("input, textarea").forEach((el) => {
      el.setAttribute("aria-invalid", "false");
      el.addEventListener("blur", () => syncAria(el));
      el.addEventListener("input", () => syncAria(el));
    });

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        const firstInvalid = contactForm.querySelector(":invalid");
        contactForm.querySelectorAll("input, textarea").forEach(syncAria);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      try {
        const res = await fetch(contactForm.action, {
          method: "POST",
          headers: { "X-Requested-With": "XMLHttpRequest" },
          body: new FormData(contactForm),
        });
        const data = await res.json();
        if (formToast) {
          formToast.hidden = false;
          formToast.className = `toast ${res.ok ? "toast-success" : "toast-error"}`;
          formToast.textContent = data.message;
        }
        if (res.ok) contactForm.reset();
      } catch (err) {
        if (formToast) {
          formToast.hidden = false;
          formToast.className = "toast toast-error";
          formToast.textContent = "Network error. Please try again.";
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
});
