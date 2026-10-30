/**
 * ACADEMIX — Interactive Platform Controller
 * Includes Cinematic Intro Splash, Live Search & Filters, Mega-Navigation,
 * Dynamic Typewriter, Scrollspy & Responsive Drawer.
 */

document.addEventListener("DOMContentLoaded", () => {
  initIntroSplash();
  initNavigation();
  initTypewriter();
  initAppFiltersAndSearch();
  initDisclaimerToggle();
  initBackToTop();
  initScrollAnimations();
});

/* ==========================================================================
   1. CINEMATIC INTRO SPLASH ANIMATION
   ========================================================================== */

function initIntroSplash() {
  const splash = document.getElementById("intro-splash");
  const progressBar = document.getElementById("intro-progress-bar");
  const progressPct = document.getElementById("intro-progress-pct");
  const statusText = document.getElementById("intro-status-text");
  const skipBtn = document.getElementById("intro-skip-btn");
  const replayBtn = document.getElementById("replay-intro-btn");

  if (!splash) return;

  const statusMessages = [
    { at: 0, text: "INITIALIZING LEARNING ENVIRONMENT..." },
    { at: 22, text: "LOADING STUDY SUITE & FLASHCARDS..." },
    { at: 50, text: "CALIBRATING BRAIN GAMES & LOGIC PUZZLES..." },
    { at: 78, text: "PREPARING STUDENT PRODUCTIVITY SUITE..." },
    { at: 96, text: "WELCOME TO ACADEMIX!" }
  ];

  let currentPct = 0;
  let animationFrameId = null;
  let isDone = false;

  const finishIntro = () => {
    if (isDone) return;
    isDone = true;
    cancelAnimationFrame(animationFrameId);

    if (progressBar) progressBar.style.width = "100%";
    if (progressPct) progressPct.textContent = "100%";
    if (statusText) statusText.textContent = "WELCOME TO ACADEMIX!";

    setTimeout(() => {
      splash.classList.add("fade-out");
      sessionStorage.setItem("academix_intro_viewed", "true");
      setTimeout(() => {
        splash.style.display = "none";
      }, 850);
    }, 250);
  };

  const startAnimation = (duration = 2400) => {
    isDone = false;
    currentPct = 0;
    splash.style.display = "flex";
    splash.classList.remove("fade-out");

    const startTime = performance.now();

    const updateFrame = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Smooth cubic easing
      const eased = 1 - Math.pow(1 - progress, 3);
      currentPct = Math.round(eased * 100);

      if (progressBar) progressBar.style.width = `${currentPct}%`;
      if (progressPct) progressPct.textContent = `${currentPct}%`;

      // Update status message
      const activeStatus = statusMessages
        .slice()
        .reverse()
        .find((item) => currentPct >= item.at);
      if (activeStatus && statusText) {
        statusText.textContent = activeStatus.text;
      }

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateFrame);
      } else {
        finishIntro();
      }
    };

    animationFrameId = requestAnimationFrame(updateFrame);
  };

  // Skip button click
  if (skipBtn) {
    skipBtn.addEventListener("click", finishIntro);
  }

  // Keyboard 'Escape' to skip intro
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !isDone && splash.style.display !== "none") {
      finishIntro();
    }
  });

  // Check session storage
  const alreadyViewed = sessionStorage.getItem("academix_intro_viewed");
  if (alreadyViewed === "true") {
    // Quick fast splash (500ms) on reload if already seen
    startAnimation(600);
  } else {
    // Full cinematic experience on first visit
    startAnimation(2400);
  }

  // Allow replaying intro from footer or menu
  window.replayIntroAnimation = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    startAnimation(2200);
  };

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      window.replayIntroAnimation();
    });
  }
}

/* ==========================================================================
   2. NAVIGATION & MEGA-MENU
   ========================================================================== */

function initNavigation() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.getElementById("nav-links");
  const hamburger = document.getElementById("hamburger");
  const dropdownParents = document.querySelectorAll(".has-child");

  // Sticky nav shadow
  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }, { passive: true });

  // Mobile menu toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = navLinks.classList.toggle("active");
      hamburger.classList.toggle("active", open);
      hamburger.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });

    // Close when clicking outside
    document.addEventListener("click", (e) => {
      if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    });
  }

  // Mobile Dropdown toggles
  dropdownParents.forEach((parent) => {
    const trigger = parent.querySelector(".dropdown-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        e.stopPropagation();
        const isOpen = parent.classList.toggle("active");
        trigger.setAttribute("aria-expanded", String(isOpen));
      }
    });
  });

  // Smooth in-page scrolling & active link updates
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      e.preventDefault();
      const navHeight = navbar ? navbar.offsetHeight : 70;
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });

      // Close mobile drawer if open
      if (navLinks && navLinks.classList.contains("active")) {
        navLinks.classList.remove("active");
        if (hamburger) {
          hamburger.classList.remove("active");
          hamburger.setAttribute("aria-expanded", "false");
        }
        document.body.style.overflow = "";
      }
    });
  });

  // Scrollspy: update active nav link on scroll
  const sections = document.querySelectorAll("main[id], section[id]");
  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll(".nav-links > li").forEach((li) => {
          const link = li.querySelector("a");
          if (link && link.getAttribute("href") === `#${id}`) {
            li.classList.add("active");
          } else if (link && link.getAttribute("href") && link.getAttribute("href").startsWith("#")) {
            li.classList.remove("active");
          }
        });
      }
    });
  }, { passive: true });
}

/* ==========================================================================
   3. TYPEWRITER EFFECT
   ========================================================================== */

function initTypewriter() {
  const el = document.getElementById("typewriter");
  if (!el) return;

  const phrases = [
    "A little progress each day adds up to big results.",
    "12 interactive apps designed to supercharge your study sessions.",
    "Master definitions and active recall with custom flashcards.",
    "Train your mind with daily Sudoku, Wordle, and memory match games.",
    "The best way to predict the future is to create it.",
    "Free, accessible, and judgment-free learning for students everywhere."
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 65;
  const deleteSpeed = 30;
  const pauseEnd = 2000;
  const pauseStart = 400;

  const tick = () => {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      el.textContent = current.substring(0, charIndex);
    } else {
      charIndex++;
      el.textContent = current.substring(0, charIndex);
    }

    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === current.length) {
      delay = pauseEnd;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = pauseStart;
    }

    setTimeout(tick, delay);
  };

  setTimeout(tick, 1000);
}

/* ==========================================================================
   4. APPS FILTER & SEARCH
   ========================================================================== */

function initAppFiltersAndSearch() {
  const searchInput = document.getElementById("app-search");
  const clearBtn = document.getElementById("clear-search");
  const filterTabs = document.querySelectorAll(".filter-tab");
  const appCards = document.querySelectorAll(".app-card");
  const noResults = document.getElementById("no-apps-found");
  const resetBtn = document.getElementById("reset-filters-btn");

  let currentCategory = "all";
  let currentSearchQuery = "";

  const applyFilters = () => {
    let visibleCount = 0;
    const query = currentSearchQuery.trim().toLowerCase();

    appCards.forEach((card) => {
      const category = card.getAttribute("data-category") || "";
      const keywords = (card.getAttribute("data-keywords") || "").toLowerCase();
      const title = card.querySelector(".app-title")?.textContent.toLowerCase() || "";
      const desc = card.querySelector(".app-desc")?.textContent.toLowerCase() || "";

      const matchesCategory = currentCategory === "all" || category === currentCategory;
      const matchesSearch =
        query === "" ||
        title.includes(query) ||
        desc.includes(query) ||
        keywords.includes(query);

      if (matchesCategory && matchesSearch) {
        card.style.display = "flex";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (noResults) {
      noResults.style.display = visibleCount === 0 ? "block" : "none";
    }

    if (clearBtn) {
      clearBtn.style.display = query.length > 0 ? "block" : "none";
    }
  };

  // Search input event
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearchQuery = e.target.value;
      applyFilters();
    });
  }

  // Clear search button
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      currentSearchQuery = "";
      applyFilters();
      if (searchInput) searchInput.focus();
    });
  }

  // Category filter tabs
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      currentCategory = tab.getAttribute("data-filter") || "all";
      applyFilters();
    });
  });

  // Reset button in empty state
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      currentSearchQuery = "";
      currentCategory = "all";

      filterTabs.forEach((t) => {
        const isAll = t.getAttribute("data-filter") === "all";
        t.classList.toggle("active", isAll);
        t.setAttribute("aria-selected", String(isAll));
      });

      applyFilters();
    });
  }
}

/* ==========================================================================
   5. DISCLAIMER ACCORDION TOGGLE
   ========================================================================== */

function initDisclaimerToggle() {
  const toggleBtn = document.getElementById("disclaimer-toggle");
  const body = document.getElementById("disclaimer-body");

  if (!toggleBtn || !body) return;

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
    toggleBtn.classList.toggle("active", !isExpanded);
    body.style.display = isExpanded ? "none" : "block";
  });
}

/* ==========================================================================
   6. BACK TO TOP BUTTON
   ========================================================================== */

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 350) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* ==========================================================================
   7. SCROLL ENTRANCE ANIMATIONS
   ========================================================================== */

function initScrollAnimations() {
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".app-card, .feature-card, .pillar-card, .stat-card").forEach((el) => {
    observer.observe(el);
  });
}
