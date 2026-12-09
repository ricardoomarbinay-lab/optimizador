(() => {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (finePointer) document.body.classList.add("pointer-fine");

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  if (menuToggle && siteNav) {
    const setMenu = (open) => {
      siteNav.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    };
    menuToggle.addEventListener("click", () => setMenu(!siteNav.classList.contains("open")));
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });
    document.addEventListener("pointerdown", (event) => {
      if (siteNav.classList.contains("open") && !event.target.closest(".site-header")) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });
    const desktop = window.matchMedia("(min-width: 861px)");
    desktop.addEventListener("change", (event) => {
      if (event.matches) setMenu(false);
    });
  }

  // Scroll reveal
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("in"));
  }

  // Disk ring animation
  const diskRing = document.getElementById("diskRing");
  if (diskRing) {
    if ("IntersectionObserver" in window && !reduceMotion) {
      const ringObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            diskRing.classList.add("in");
            ringObserver.disconnect();
          }
        });
      }, { threshold: 0.35 });
      ringObserver.observe(diskRing);
    } else {
      diskRing.classList.add("in");
    }
  }

  // Hero tilt
  const heroVisual = document.getElementById("heroVisual");
  const appWindow = document.getElementById("appWindow");
  if (heroVisual && appWindow && finePointer && !reduceMotion) {
    let raf = 0;
    let targetX = 2;
    let targetY = -5;
    let currentX = 2;
    let currentY = -5;
    const animate = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      appWindow.style.setProperty("--rx", currentX.toFixed(2) + "deg");
      appWindow.style.setProperty("--ry", currentY.toFixed(2) + "deg");
      if (Math.abs(targetX - currentX) > 0.01 || Math.abs(targetY - currentY) > 0.01) {
        raf = requestAnimationFrame(animate);
      } else {
        raf = 0;
      }
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(animate); };
    heroVisual.addEventListener("pointermove", (event) => {
      const rect = heroVisual.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      targetX = 2 - py * 5;
      targetY = -5 + px * 8;
      kick();
    });
    heroVisual.addEventListener("pointerleave", () => {
      targetX = 2;
      targetY = -5;
      kick();
    });
  }

  // Cursor glow
  const cursorGlow = document.querySelector(".cursor-glow");
  if (cursorGlow && finePointer && !reduceMotion) {
    window.addEventListener("pointermove", (event) => {
      cursorGlow.style.left = event.clientX + "px";
      cursorGlow.style.top = event.clientY + "px";
    }, { passive: true });
  }

  // Copy hash
  const copyButton = document.getElementById("copySha");
  const shaText = document.getElementById("shaText");
  const toast = document.getElementById("toast");
  if (copyButton && shaText) {
    copyButton.addEventListener("click", async () => {
      const text = shaText.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const area = document.createElement("textarea");
        area.value = text;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      if (toast) {
        toast.classList.add("show");
        clearTimeout(window.__toastTimer);
        window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
      }
      const label = copyButton.querySelector("span");
      if (label) {
        const previous = label.textContent;
        label.textContent = "Copiado";
        setTimeout(() => { label.textContent = previous; }, 1800);
      }
    });
  }

  // Ambient particles
  const canvas = document.getElementById("particles");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(22,Math.min(58, Math.floor(width * height / 32000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.5 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -0.04 - Math.random() * 0.12,
        a: 0.08 + Math.random() * 0.24,
        violet: Math.random() > 0.45
      }));
    };

    let last = performance.now();
    const draw = (now) => {
      const dt = Math.min(32, now - last) / 16.67;
      last = now;
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.violet
          ? `rgba(168,85,247,${p.a})`
          : `rgba(244,241,255,${p.a * 0.72})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    requestAnimationFrame(draw);
  }
  // Optional deep view for previews/links: ?view=espacio
  const viewParam = new URLSearchParams(location.search).get("view");
  if (viewParam) {
    setTimeout(() => {
      const target = document.getElementById(viewParam);
      if (!target) return;
      const previous = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      const top = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo(0, Math.max(0, top));
      document.documentElement.style.scrollBehavior = previous;
    }, 500);
  }
})();

