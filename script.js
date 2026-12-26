(async () => {
  "use strict";
  document.documentElement.classList.add("js-ready");

  const identityRotators = [...document.querySelectorAll("[data-identity-rotation]")];
  const identityWords = ["HAI DUONG", "HACKATO"];
  let identityIndex = 0;
  window.setInterval(() => {
    identityIndex = (identityIndex + 1) % identityWords.length;
    identityRotators.forEach(element => {
      element.classList.remove("is-changing");
      void element.offsetWidth;
      element.textContent = identityWords[identityIndex];
      element.classList.add("is-changing");
    });
  }, 2300);

  const photoPaths = await Promise.all(
    Array.from({ length: 51 }, (_, index) => new Promise(resolve => {
      const filename = index === 0 ? "picture.jpg" : "picture" + index + ".jpg";
      const path = "./images/" + filename;
      const image = new Image();
      image.onload = () => resolve(path);
      image.onerror = () => resolve(null);
      image.src = path;
    }))
  ).then(paths => paths.filter(Boolean));
  if (!photoPaths.length) photoPaths.push("./images/picture.jpg");
  const captions = photoPaths.map((_, index) => "Khoảnh khắc " + String(index + 1).padStart(2, "0"));
  const portrait = document.getElementById("portrait");
  const caption = document.getElementById("photo-caption");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let previous = null;
  try {
    const stored = sessionStorage.getItem("duong-profile-photo");
    if (stored !== null) previous = Number(stored);
  } catch (_) {}

  const choices = photoPaths.map((_, index) => index).filter(index => index !== previous);
  let activePhoto = choices[Math.floor(Math.random() * choices.length)];
  const preloaded = photoPaths.map(path => {
    const image = new Image();
    image.src = path;
    return image;
  });

  function showPhoto(index, animate = true) {
    activePhoto = (index + photoPaths.length) % photoPaths.length;
    const update = () => {
      portrait.src = photoPaths[activePhoto];
      caption.textContent = captions[activePhoto];
      portrait.classList.remove("swapping");
      try { sessionStorage.setItem("duong-profile-photo", String(activePhoto)); } catch (_) {}
    };
    if (animate && !reducedMotion) {
      portrait.classList.add("swapping");
      window.setTimeout(update, 180);
    } else update();
  }
  showPhoto(activePhoto, false);

  document.getElementById("next-photo").addEventListener("click", () => showPhoto(activePhoto + 1));
  document.getElementById("prev-photo").addEventListener("click", () => showPhoto(activePhoto - 1));
  portrait.closest(".portrait-card").addEventListener("click", () => showPhoto(activePhoto + 1));

  const pauseButton = document.getElementById("pause-photos");
  let paused = reducedMotion;
  let photoTimer = null;
  function updatePauseButton() {
    pauseButton.setAttribute("aria-pressed", String(paused));
    pauseButton.textContent = paused ? "▶" : "Ⅱ";
    pauseButton.setAttribute("aria-label", paused ? "Tiếp tục tự chuyển ảnh" : "Tạm dừng tự chuyển ảnh");
    pauseButton.title = paused ? "Tiếp tục tự chuyển ảnh" : "Tạm dừng tự chuyển ảnh";
  }
  function startCarousel() {
    if (photoTimer) window.clearInterval(photoTimer);
    if (!paused && !document.hidden) photoTimer = window.setInterval(() => showPhoto(activePhoto + 1), 5200);
  }
  updatePauseButton();
  startCarousel();
  pauseButton.addEventListener("click", () => {
    paused = !paused;
    updatePauseButton();
    startCarousel();
  });
  document.addEventListener("visibilitychange", startCarousel);

  const menuButton = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));

  const progress = document.getElementById("scroll-progress");
  const backTop = document.getElementById("back-top");
  let scheduled = false;
  function updateScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
    backTop.classList.toggle("visible", window.scrollY > 480);
    scheduled = false;
  }
  window.addEventListener("scroll", () => {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(updateScroll);
    }
  }, { passive: true });
  updateScroll();
  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

    const sectionLinks = [...nav.querySelectorAll("a")];
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          sectionLinks.forEach(link => {
            if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        }
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    sectionLinks.forEach(link => {
      const section = document.querySelector(link.hash);
      if (section) sectionObserver.observe(section);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(element => element.classList.add("visible"));
  }
})();
