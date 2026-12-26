(async () => {
  "use strict";
  document.documentElement.classList.add("js-ready");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const identityRotators = [...document.querySelectorAll("[data-identity-rotation]")];
  const identityWords = ["HAI DUONG", "HACKATO"];
  const aiWorkQuotes = ["Mình dùng AI để biến câu hỏi thành bước đi đầu tiên.","AI giúp mình thử nhanh; tư duy giúp mình chọn đúng hướng.","Từ một ý tưởng nhỏ, cùng AI dựng nên bản đầu tiên.","Mình không chỉ hỏi AI — mình cùng AI làm đến khi ra sản phẩm.","AI mở rộng khả năng; sự tò mò giữ mình tiến về phía trước.","Mỗi lần thử với AI là một cơ hội học thêm điều mới.","Mình biến việc khó thành từng bước rõ ràng cùng AI.","AI đồng hành từ phác thảo, xây dựng đến hoàn thiện."];
  const aiQuote = document.getElementById("ai-quote");
  if (aiQuote && !reducedMotion) {
    let quoteIndex = 0;
    window.setInterval(() => {
      if (document.hidden) return;
      quoteIndex = (quoteIndex + 1) % aiWorkQuotes.length;
      aiQuote.classList.add("quote-changing");
      window.setTimeout(() => {
        aiQuote.textContent = aiWorkQuotes[quoteIndex];
        aiQuote.classList.remove("quote-changing");
      }, 180);
    }, 5000);
  }
  if (!reducedMotion && identityRotators.length) {
    let identityIndex = 0;
    window.setInterval(() => {
      if (document.hidden) return;
      identityIndex = (identityIndex + 1) % identityWords.length;
      identityRotators.forEach(element => {
        element.classList.remove("is-changing");
        void element.offsetWidth;
        element.textContent = identityWords[identityIndex];
        element.classList.add("is-changing");
      });
    }, 2600);
  }

  async function discoverPhotoPaths() {
    const maxNumber = 50;
    const batchSize = 6;
    const missingLimit = 6;
    const found = [];
    let consecutiveMissing = 0;

    for (let first = 0; first <= maxNumber && consecutiveMissing < missingLimit; first += batchSize) {
      const indexes = Array.from({ length: Math.min(batchSize, maxNumber - first + 1) }, (_, offset) => first + offset);
      const paths = await Promise.all(indexes.map(async index => {
        const filename = index === 0 ? "picture.jpg" : "picture" + index + ".jpg";
        const path = "./images/" + filename;
        try {
          const response = await fetch(path, { method: "HEAD", cache: "force-cache" });
          return response.ok ? path : null;
        } catch (_) {
          return null;
        }
      }));

      for (const path of paths) {
        if (path) {
          found.push(path);
          consecutiveMissing = 0;
        } else {
          consecutiveMissing += 1;
          if (consecutiveMissing >= missingLimit) break;
        }
      }
    }
    return found;
  }

  async function setupPhotoCarousel() {
    const photoPaths = await discoverPhotoPaths();
    if (!photoPaths.length) photoPaths.push("./images/picture.jpg");
    const captions = photoPaths.map((_, index) => "Khoảnh khắc " + String(index + 1).padStart(2, "0"));
    const portrait = document.getElementById("portrait");
    const caption = document.getElementById("photo-caption");
    let previous = null;
    try {
      const stored = sessionStorage.getItem("duong-profile-photo");
      if (stored !== null) previous = Number(stored);
    } catch (_) {}

    const choices = photoPaths.map((_, index) => index).filter(index => index !== previous);
    let activePhoto = choices[Math.floor(Math.random() * choices.length)];
    let activeRequest = 0;

    function showPhoto(index, animate = true) {
      activePhoto = (index + photoPaths.length) % photoPaths.length;
      const request = ++activeRequest;
      const image = new Image();
      let updated = false;
      const update = () => {
        if (updated || request !== activeRequest) return;
        updated = true;
        portrait.src = photoPaths[activePhoto];
        caption.textContent = "Khoảnh khắc " + String(activePhoto + 1).padStart(2, "0");
        portrait.classList.remove("swapping");
        try { sessionStorage.setItem("duong-profile-photo", String(activePhoto)); } catch (_) {}
      };
      if (animate && !reducedMotion) portrait.classList.add("swapping");
      image.onload = update;
      image.onerror = () => {
        if (request === activeRequest) {
          portrait.classList.remove("swapping");
          caption.textContent = "Ảnh chưa tải được";
        }
      };
      image.src = photoPaths[activePhoto];
      if (image.complete && image.naturalWidth > 0) update();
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
  }

  setupPhotoCarousel();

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
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.focus();
    }
  });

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
