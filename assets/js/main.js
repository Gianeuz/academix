// ACADEMIX landing page: dropdown navigation, mobile menu, smooth scroll and typewriter.
// Plain JS (previously depended on jQuery from the deprecated Skypack CDN).

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initGetStarted();
  initTypewriter();
});

function initNavigation() {
  const navLinks = document.querySelector(".nav-links");
  const hamburger = document.getElementById("hamburger");

  const closeMenus = (scope = document) => {
    scope.querySelectorAll(".has-child.active").forEach((li) => li.classList.remove("active"));
  };

  document.querySelectorAll(".has-child").forEach((item) => {
    item.insertAdjacentHTML("beforeend", '<i class="fas fa-chevron-down" aria-hidden="true"></i>');

    item.addEventListener("click", (event) => {
      event.stopPropagation();
      // Clicking a real link inside a submenu should just navigate.
      const link = event.target.closest("a");
      if (link && link.getAttribute("href") !== "#" && link.parentElement !== item) return;
      event.preventDefault();

      const isOpen = item.classList.contains("active");
      // Close sibling menus at the same level.
      [...item.parentElement.children].forEach((sib) => {
        if (sib !== item) {
          sib.classList.remove("active");
          closeMenus(sib);
        }
      });
      item.classList.toggle("active", !isOpen);
      if (isOpen) closeMenus(item);
    });
  });

  document.addEventListener("click", () => closeMenus());

  hamburger.addEventListener("click", (event) => {
    event.stopPropagation();
    const open = navLinks.classList.toggle("active");
    hamburger.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", String(open));
  });

  // In-page links: smooth scroll, close mobile menu, and update the active nav item.
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach((a) => {
    a.addEventListener("click", (event) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      navLinks.classList.remove("active");
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
      document.querySelectorAll(".nav-links > li").forEach((li) => {
        li.classList.toggle("active", li.querySelector(":scope > a") === a);
      });
    });
  });
}

function initGetStarted() {
  const button = document.getElementById("get-started");
  const about = document.getElementById("about");
  if (!button || !about) return;
  button.addEventListener("click", () => {
    about.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function initTypewriter() {
  const typewriter = document.getElementById("typewriter");
  if (!typewriter) return;

  const statements = [
    "E-Learning",
    "Innovative",
    "'A little progress each day adds up to big results' - Satya Nani",
    "Transformative learning",
    "Accessible education",
    "'The best way to predict the future is to create it' - Abraham Lincoln",
  ];
  const typingSpeed = 120;
  const deletingSpeed = 40;
  const pauseAfterTyping = 1500;

  let index = 0;
  let charCount = 0;
  let deleting = false;

  const tick = () => {
    const target = statements[index];
    charCount += deleting ? -1 : 1;
    typewriter.textContent = target.substring(0, charCount);

    if (!deleting && charCount === target.length) {
      deleting = true;
      return setTimeout(tick, pauseAfterTyping);
    }
    if (deleting && charCount === 0) {
      deleting = false;
      index = (index + 1) % statements.length;
    }
    setTimeout(tick, deleting ? deletingSpeed : typingSpeed);
  };

  tick();
}
