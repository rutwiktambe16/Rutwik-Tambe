/**
 * RUTWIK TAMBE — SCROLL-CHOREOGRAPHED AI FILM PORTFOLIO
 * GSAP ScrollTrigger Pinned Video Zoom · 3D Split-Letter Reveals
 * Diagonal Iris Monitor Switcher · Opposing Parallax · Aperture Scrub
 * Lenis Inertial Scrolling · Viewfinder Cursor (REC / PLAY)
 */
(function () {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || { profile: {}, works: [] };
  const allItems = (config.works || []).filter(Boolean);
  const motionClips = allItems.filter((i) => i.category === "AI Motion Graphics");
  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia?.("(pointer: fine)").matches;
  const isDesktop = window.matchMedia?.("(min-width: 821px)").matches;

  /* ---------- 1. Hydrate Contact Placeholders ---------- */
  const { profile } = config;
  if (profile) {
    const emailLink = document.getElementById("contactEmailLink");
    const orb = document.getElementById("magneticOrb");
    if (profile.email) {
      if (emailLink) { emailLink.textContent = profile.email; emailLink.href = `mailto:${profile.email}`; }
      if (orb) orb.href = `mailto:${profile.email}`;
    }
    const li = document.getElementById("contactLinkedinLink");
    if (li && profile.linkedinUrl) { li.textContent = profile.linkedinLabel || profile.linkedinUrl; li.href = profile.linkedinUrl; }
    const pImg = document.getElementById("aboutPortraitImg");
    if (pImg && profile.portraitSrc) pImg.src = profile.portraitSrc;
  }

  /* ---------- 2. Split Text Helpers (Chars & Words) ---------- */
  function splitAnyChars(container) {
    let idx = 0;
    const walk = (node) => {
      const frag = document.createDocumentFragment();
      node.childNodes.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          child.textContent.split(/(\s+)/).forEach((chunk) => {
            if (!chunk) return;
            if (/^\s+$/.test(chunk)) {
              frag.appendChild(document.createTextNode(chunk));
            } else {
              const wordKeep = document.createElement("span");
              wordKeep.style.display = "inline-block";
              wordKeep.style.whiteSpace = "nowrap";
              [...chunk].forEach((ch) => {
                const w = document.createElement("span"); w.className = "char-wrap";
                const i = document.createElement("span"); i.className = "char-inner";
                i.textContent = ch;
                i.style.transitionDelay = `${idx * 26}ms`;
                w.appendChild(i); wordKeep.appendChild(w); idx++;
              });
              frag.appendChild(wordKeep);
            }
          });
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          const clone = child.cloneNode(false);
          clone.appendChild(walk(child));
          frag.appendChild(clone);
        }
      });
      return frag;
    };
    const out = walk(container);
    container.innerHTML = "";
    container.appendChild(out);
  }

  function splitWords(el) {
    const walk = (node) => {
      const frag = document.createDocumentFragment();
      node.childNodes.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          child.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(p));
            else {
              const w = document.createElement("span"); w.className = "word-wrap";
              const i = document.createElement("span"); i.className = "word-inner"; i.textContent = p;
              w.appendChild(i); frag.appendChild(w);
            }
          });
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          const clone = child.cloneNode(false); clone.appendChild(walk(child)); frag.appendChild(clone);
        }
      });
      return frag;
    };
    const out = walk(el); el.innerHTML = ""; el.appendChild(out);
    el.querySelectorAll(".word-inner").forEach((w, idx) => { w.style.transitionDelay = `${idx * 55}ms`; });
  }

  const heroName = document.getElementById("heroName");
  if (!prefersReduced) {
    document.querySelectorAll('[data-split="chars"]').forEach(splitAnyChars);
    document.querySelectorAll('[data-split="words"]').forEach(splitWords);
  }

  /* ---------- 3. Full-Screen Camera Viewfinder Opening Slate ---------- */
  const opener = document.getElementById("studioOpener");
  function openCurtains() {
    opener?.classList.add("is-opening");
    document.body.classList.remove("is-loading");
    heroName?.classList.add("is-inview");
    window.setTimeout(() => opener?.remove(), 950);
  }
  if (opener && !prefersReduced) window.setTimeout(openCurtains, 1980);
  else openCurtains();

  /* ---------- 4. Hero Rolling Titles + Dynamic Width Underline ---------- */
  const rollerTrack = document.getElementById("rollerTrack");
  const rollerUnderline = document.getElementById("rollerUnderline");
  const rollerPrefix = document.getElementById("rollerPrefix");
  if (rollerTrack) {
    let roleIdx = 0;
    const syncRoleUnderline = () => {
      const active = rollerTrack.children[roleIdx];
      if (!active) return;
      if (rollerPrefix) {
        const text = (active.textContent || "").trim();
        rollerPrefix.textContent = /^[aeiou]/i.test(text) ? "I am an" : "I am a";
      }
      if (rollerUnderline) {
        const w = active.getBoundingClientRect().width;
        rollerUnderline.style.width = `${Math.ceil(w)}px`;
      }
    };
    syncRoleUnderline();
    document.fonts?.ready?.then(syncRoleUnderline);
    window.addEventListener("resize", syncRoleUnderline, { passive: true });
    if (!prefersReduced) {
      window.setInterval(() => {
        roleIdx = (roleIdx + 1) % rollerTrack.children.length;
        rollerTrack.style.transform = `translateY(-${roleIdx * 1.55}em)`;
        syncRoleUnderline();
      }, 2400);
    }
  }

  /* ---------- 5. AI Motion Graphics Monitor Switcher (Iris Wipe) ----------
     Order: Claude AI -> OTT Play -> Toing -> Atomic Habits (no names!) */
  const motionVideo = document.getElementById("motionMainVideo");
  const motionBtn = document.getElementById("motionScreenBtn");
  const motionWipe = document.getElementById("motionWipe");
  const motionAmbient = document.getElementById("monitorAmbient");
  const motionCounter = document.getElementById("motionCounter");
  const motionSlotLabel = document.getElementById("motionSlotLabel");
  const motionClipBar = document.getElementById("motionClipBar");
  const motionClipTitle = document.getElementById("motionClipTitle");
  const motionClipDesc = document.getElementById("motionClipDesc");
  const motionPrev = document.getElementById("motionPrev");
  const motionNext = document.getElementById("motionNext");
  const stripCells = Array.from(document.querySelectorAll(".acc-cell"));
  let motionIdx = 0;

  function switchMotionClip(next) {
    if (!motionClips.length || !motionVideo) return;
    motionIdx = (next + motionClips.length) % motionClips.length;
    const clip = motionClips[motionIdx];
    const num = String(motionIdx + 1).padStart(2, "0");

    motionWipe?.classList.add("is-flashing");
    motionClipBar?.classList.add("is-swapping");
    window.setTimeout(() => {
      motionVideo.src = clip.videoSrc;
      motionVideo.poster = clip.posterSrc;
      if (motionBtn) motionBtn.dataset.playerId = clip.id;
      if (motionCounter) motionCounter.textContent = `${num} / 0${motionClips.length}`;
      if (motionSlotLabel) motionSlotLabel.textContent = num;
      if (motionClipTitle && clip.title) motionClipTitle.textContent = clip.title;
      if (motionClipDesc && clip.caption) motionClipDesc.textContent = clip.caption;
      if (motionAmbient && clip.glow) {
        motionAmbient.style.background = `radial-gradient(ellipse, ${clip.glow}, transparent 70%)`;
      }
      motionVideo.play().catch(() => {});
      window.setTimeout(() => {
        motionWipe?.classList.remove("is-flashing");
        motionClipBar?.classList.remove("is-swapping");
      }, 90);
    }, 240);

    stripCells.forEach((cell, idx) => {
      const on = idx === motionIdx;
      cell.classList.toggle("is-active", on);
      cell.setAttribute("aria-selected", String(on));
    });
  }

  motionPrev?.addEventListener("click", () => switchMotionClip(motionIdx - 1));
  motionNext?.addEventListener("click", () => switchMotionClip(motionIdx + 1));
  stripCells.forEach((cell) => cell.addEventListener("click", () => switchMotionClip(Number(cell.dataset.motionIdx || 0))));

  /* ---------- 7. Viewfinder Cursor (REC / PLAY) + Spotlight + Tilt + Magnetic ---------- */
  const vfCursor = document.getElementById("vfCursor");
  const spotlight = document.getElementById("cursorSpotlight");

  if (hasFinePointer && !prefersReduced) {
    let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    let vx = tx, vy = ty, sx = tx, sy = ty;
    window.addEventListener("pointermove", (e) => {
      tx = e.clientX; ty = e.clientY;
      vfCursor?.classList.add("is-active");
      if (spotlight) spotlight.style.opacity = "1";
    }, { passive: true });
    document.addEventListener("pointerleave", () => {
      vfCursor?.classList.remove("is-active");
      if (spotlight) spotlight.style.opacity = "0";
    });
    (function loop() {
      vx += (tx - vx) * 0.2; vy += (ty - vy) * 0.2;
      sx += (tx - sx) * 0.08; sy += (ty - sy) * 0.08;
      if (vfCursor) vfCursor.style.transform = `translate3d(${vx}px, ${vy}px, 0)`;
      if (spotlight) spotlight.style.transform = `translate3d(${sx}px, ${sy}px, 0)`;
      requestAnimationFrame(loop);
    })();

    document.querySelectorAll(".cursor-target").forEach((el) => {
      el.addEventListener("pointerenter", () => vfCursor?.classList.add("is-hover"));
      el.addEventListener("pointerleave", () => vfCursor?.classList.remove("is-hover"));
    });
    document.querySelectorAll(".cursor-play").forEach((el) => {
      el.addEventListener("pointerenter", () => vfCursor?.classList.add("is-play"));
      el.addEventListener("pointerleave", () => vfCursor?.classList.remove("is-play"));
    });
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1100px) rotateX(${((0.5 - py) * 5.5).toFixed(2)}deg) rotateY(${((px - 0.5) * 6.5).toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate3d(${((e.clientX - (r.left + r.width / 2)) * 0.22).toFixed(1)}px, ${((e.clientY - (r.top + r.height / 2)) * 0.24).toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
    });
    document.querySelectorAll(".premiere-screen, .screening-frame").forEach((card) => {
      const vid = card.querySelector(".hover-preview-video");
      if (!vid) return;
      card.addEventListener("pointerenter", () => { vid.play().then(() => card.classList.add("is-playing")).catch(() => {}); });
      card.addEventListener("pointerleave", () => { card.classList.remove("is-playing"); vid.pause(); vid.currentTime = 0; });
    });
  }

  /* ---------- 8. Smooth Scroll (Lenis) + GSAP ScrollTrigger Choreography ---------- */
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("scrollProgressBar");
  const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
  const mmDots = Array.from(document.querySelectorAll(".mm-dot"));
  const allSectionIds = ["hero", "premiere", "ai-motion", "ai-films", "ai-ads", "services", "about", "contact"];
  const allSections = allSectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  function updateChrome(scrollY) {
    header?.classList.toggle("is-scrolled", scrollY > 40);
    if (progressBar) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = `${docH > 0 ? Math.min(100, (scrollY / docH) * 100).toFixed(2) : 0}%`;
    }
    const marker = scrollY + window.innerHeight * 0.4;
    let activeId = "hero";
    allSections.forEach((s) => { if (s.offsetTop <= marker) activeId = s.id; });
    navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${activeId}`));
    mmDots.forEach((d) => d.classList.toggle("is-active", d.dataset.section === activeId));
  }
  window.addEventListener("scroll", () => updateChrome(window.scrollY || 0), { passive: true });
  updateChrome(0);

  function initScrollChoreography() {
    if (prefersReduced || !window.gsap || !window.ScrollTrigger) return;
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    // Helper: crisp one-shot slide/pop entrance that releases transform afterward for hover effects
    const revealOnce = (target, fromVars, trigger, start = "top 86%", stagger = 0, duration = 0.8, ease = "power3.out") => {
      const els = gsap.utils.toArray(target);
      if (!els.length) return;
      els.forEach((el) => el.classList.remove("reveal-up", "clip-reveal"));
      gsap.fromTo(
        els,
        fromVars,
        {
          x: 0,
          y: 0,
          scale: 1,
          rotateX: 0,
          rotateY: 0,
          opacity: 1,
          duration,
          stagger,
          ease,
          clearProps: "transform,opacity,clipPath",
          scrollTrigger: { trigger: trigger || els[0], start, once: true },
        }
      );
    };

    // 1. Featured Project (Pujo Elo) — clean slide-up header & soft pop-up film frame
    revealOnce(".premiere-header", { y: 30, opacity: 0 }, "#premiere", "top 84%", 0, 0.78);
    revealOnce(".premiere-screen", { y: 44, scale: 0.94, opacity: 0 }, ".premiere-screen", "top 88%", 0, 0.92);

    // 2. AI Motion Graphics — smooth 3D cinema rise + staggered clip thumbnails
    const monitorShell = document.querySelector(".monitor-shell");
    if (monitorShell) {
      monitorShell.classList.remove("clip-reveal");
      gsap.fromTo(
        monitorShell,
        { scale: 0.9, rotateX: 9, opacity: 0.2, y: 52 },
        {
          scale: 1,
          rotateX: 0,
          opacity: 1,
          y: 0,
          ease: "power3.out",
          scrollTrigger: { trigger: "#ai-motion", start: "top 84%", end: "top 24%", scrub: 0.75 },
        }
      );
    }
    revealOnce(".motion-clip-bar", { y: 24, opacity: 0 }, ".motion-clip-bar", "top 92%", 0, 0.68);
    revealOnce(".filmstrip-accordion .acc-cell", { y: 26, scale: 0.9, opacity: 0 }, ".filmstrip-accordion", "top 92%", 0.08, 0.65);

    // 3. AI Films — alternating slide-in (film frame & copy converge from opposite sides)
    if (isDesktop) {
      revealOnce(".row-left-media .card-left", { x: -58, scale: 0.95, opacity: 0 }, ".row-left-media", "top 84%", 0, 0.88);
      revealOnce(".row-left-media .film-editorial-copy", { x: 46, opacity: 0 }, ".row-left-media", "top 84%", 0, 0.85);
      revealOnce(".row-right-media .film-editorial-copy", { x: -46, opacity: 0 }, ".row-right-media", "top 84%", 0, 0.85);
      revealOnce(".row-right-media .card-right", { x: 58, scale: 0.95, opacity: 0 }, ".row-right-media", "top 84%", 0, 0.88);
    } else {
      revealOnce(".film-media-wrap", { y: 40, scale: 0.94, opacity: 0 }, ".films-editorial-spread", "top 88%", 0.14, 0.82);
      revealOnce(".film-editorial-copy", { y: 28, opacity: 0 }, ".films-editorial-spread", "top 86%", 0.14, 0.78);
    }

    // 4. AI Ads (Denver Perfume Monolith) — dramatic pop-up container + staggered content + right bottle pop
    revealOnce(".ads-monolith-card", { y: 52, scale: 0.94, opacity: 0 }, "#ai-ads", "top 82%", 0, 0.9);
    revealOnce(".ads-monolith-copy > *", { x: -26, opacity: 0 }, ".ads-monolith-card", "top 80%", 0.08, 0.72);
    revealOnce(".ads-monolith-media", { x: 34, scale: 0.92, opacity: 0 }, ".ads-monolith-card", "top 80%", 0, 0.88);

    // 5. What I Direct For Brands — staggered 3D pop-up cards
    revealOnce(".service-card", { y: 42, scale: 0.94, opacity: 0 }, ".services-grid", "top 85%", 0.08, 0.75);

    // 6. About Me — portrait photo slides in & pops, bio slides up, credentials & chips pop in sequence
    revealOnce(".about-portrait-col", { x: isDesktop ? -46 : 0, y: isDesktop ? 16 : 36, scale: 0.92, opacity: 0 }, "#about", "top 82%", 0, 0.92);
    revealOnce(".about-body p", { y: 24, opacity: 0 }, ".about-copy-col", "top 82%", 0.12, 0.75);
    revealOnce(".cred-card", { y: 28, scale: 0.93, opacity: 0 }, ".about-credentials", "top 88%", 0.12, 0.72);
    revealOnce(".about-skills-chips li", { y: 18, scale: 0.86, opacity: 0 }, ".about-skills-chips", "top 92%", 0.06, 0.58, "back.out(1.4)");

    // 7. Contact — card pop-up, channels slide left, orb pops in, form slides right
    revealOnce(".contact-card", { y: 42, scale: 0.96, opacity: 0 }, "#contact", "top 86%", 0, 0.88);
    revealOnce(".magnetic-orb", { scale: 0.62, opacity: 0 }, ".contact-card", "top 82%", 0, 0.78, "back.out(1.5)");
    revealOnce(".channel-block", { x: -28, opacity: 0 }, ".contact-grid", "top 86%", 0.1, 0.72);
    revealOnce(".brief-form", { x: isDesktop ? 28 : 0, y: isDesktop ? 0 : 28, opacity: 0 }, ".contact-grid", "top 86%", 0, 0.78);

    // Lenis smooth inertial scrolling hookup
    if (typeof window.Lenis === "function") {
      const lenis = new window.Lenis({ duration: 1.12, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    ScrollTrigger.refresh();
  }

  // Wait briefly for deferred GSAP/Lenis scripts to register
  if (document.readyState === "complete") {
    initScrollChoreography();
  } else {
    window.addEventListener("load", initScrollChoreography, { once: true });
  }

  /* ---------- 9. Fallback IntersectionObserver for All Text & Reveals ---------- */
  const reveals = document.querySelectorAll(".clip-reveal, .reveal-up, .kinetic-heading, .scrub-title");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const obs = new IntersectionObserver((entries, io) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-inview"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -24px 0px" });
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-inview"));
  }

  /* ---------- 10. Mobile Drawer ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  function setDrawerOpen(open) {
    menuToggle?.classList.toggle("is-open", open);
    menuToggle?.setAttribute("aria-expanded", String(open));
    mobileDrawer?.classList.toggle("is-open", open);
    mobileDrawer?.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("drawer-open", open);
  }
  menuToggle?.addEventListener("click", () => setDrawerOpen(!mobileDrawer.classList.contains("is-open")));
  mobileDrawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawerOpen(false)));

  /* ---------- 11. Screening Room Video Modal ---------- */
  const modal = document.getElementById("playerModal");
  const modalStage = document.getElementById("modalStage");
  const modalTitle = document.getElementById("modalTitle");
  const modalClose = document.getElementById("modalClose");
  const modalPrev = document.getElementById("modalPrev");
  const modalNext = document.getElementById("modalNext");
  let activeIndex = -1, lastTrigger = null;

  function openModal(id, trigger) {
    const idx = allItems.findIndex((i) => i.id === id);
    if (idx === -1 || !modal) return;
    activeIndex = idx; lastTrigger = trigger || null;
    const item = allItems[idx];
    if (modalTitle) modalTitle.textContent = item.title || (item.slot ? `${item.category} — ${item.slot}` : item.category);
    const cls = item.aspect === "9:16" ? "is-9-16" : "is-16-9";
    if (modalStage) modalStage.innerHTML = `<div class="modal-player-box ${cls}"><video controls autoplay playsinline poster="${item.posterSrc || ""}"><source src="${item.videoSrc || ""}" type="video/mp4" /></video></div>`;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalClose?.focus({ preventScroll: true });
  }
  function closeModal() {
    if (!modal?.classList.contains("is-open")) return;
    modal.querySelector("video")?.pause();
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    lastTrigger?.focus?.({ preventScroll: true });
  }
  function stepModal(delta) {
    if (activeIndex === -1) return;
    openModal(allItems[(activeIndex + delta + allItems.length) % allItems.length].id, lastTrigger);
  }
  document.querySelectorAll(".media-trigger").forEach((t) => {
    t.addEventListener("click", () => { if (t.dataset.playerId) openModal(t.dataset.playerId, t); });
  });
  modalClose?.addEventListener("click", closeModal);
  modalPrev?.addEventListener("click", () => stepModal(-1));
  modalNext?.addEventListener("click", () => stepModal(1));
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeModal(); setDrawerOpen(false); }
    else if (modal?.classList.contains("is-open")) {
      if (e.key === "ArrowRight") stepModal(1);
      if (e.key === "ArrowLeft") stepModal(-1);
    }
  });

  /* ---------- 12. Copy Email & Brief Form ---------- */
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyLabel = document.getElementById("copyEmailLabel");
  copyBtn?.addEventListener("click", async () => {
    const email = config.profile?.email || "your.email@domain.com";
    try { await navigator.clipboard.writeText(email); } catch {
      const ta = document.createElement("textarea"); ta.value = email;
      document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    if (copyLabel) { copyLabel.textContent = "Copied"; window.setTimeout(() => { copyLabel.textContent = "Copy Address"; }, 2200); }
  });

  const briefForm = document.getElementById("briefForm");
  const formStatus = document.getElementById("formStatus");
  briefForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(briefForm);
    const name = String(d.get("name") || "").trim();
    const email = String(d.get("email") || "").trim();
    const message = String(d.get("message") || "").trim();
    if (!name || !email || !message) { if (formStatus) formStatus.textContent = "Please fill in your name, email, and project brief."; return; }
    const to = config.profile?.email || "your.email@domain.com";
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(`Film Brief — ${name}`)}&body=${encodeURIComponent(`Hi Rutwik,\n\nName: ${name}\nEmail: ${email}\n\n${message}\n`)}`;
    if (formStatus) formStatus.textContent = config.profile?.emailIsPlaceholder ? "Opening draft (replace placeholder email in config.js before publishing)." : "Opening your email app…";
  });
})();
