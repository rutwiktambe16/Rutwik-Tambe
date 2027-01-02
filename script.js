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

  /* ---------- 2. Split Text Helpers (Chars & Words with Explicit Word Gaps) ---------- */
  function makeSpace() {
    const sp = document.createElement("span");
    sp.className = "split-space";
    sp.setAttribute("aria-hidden", "true");
    sp.textContent = " ";
    return sp;
  }

  function trimEdgeSpaces(el) {
    while (el.firstChild && el.firstChild.classList?.contains("split-space")) el.firstChild.remove();
    while (el.lastChild && el.lastChild.classList?.contains("split-space")) el.lastChild.remove();
  }

  function splitAnyChars(container) {
    let idx = 0;
    const walk = (node) => {
      const frag = document.createDocumentFragment();
      node.childNodes.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          child.textContent.split(/(\s+)/).forEach((chunk) => {
            if (!chunk) return;
            if (/^\s+$/.test(chunk)) {
              frag.appendChild(makeSpace());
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
          trimEdgeSpaces(clone);
          frag.appendChild(clone);
        }
      });
      return frag;
    };
    const out = walk(container);
    container.innerHTML = "";
    container.appendChild(out);
    trimEdgeSpaces(container);
  }

  function splitWords(el) {
    const walk = (node) => {
      const frag = document.createDocumentFragment();
      node.childNodes.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          child.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) frag.appendChild(makeSpace());
            else {
              const w = document.createElement("span"); w.className = "word-wrap";
              const i = document.createElement("span"); i.className = "word-inner"; i.textContent = p;
              w.appendChild(i); frag.appendChild(w);
            }
          });
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          const clone = child.cloneNode(false); clone.appendChild(walk(child)); trimEdgeSpaces(clone); frag.appendChild(clone);
        }
      });
      return frag;
    };
    const out = walk(el); el.innerHTML = ""; el.appendChild(out);
    trimEdgeSpaces(el);
    el.querySelectorAll(".word-inner").forEach((w, idx) => { w.style.transitionDelay = `${idx * 55}ms`; });
  }

  const heroName = document.getElementById("heroName");
  if (!prefersReduced) {
    document.querySelectorAll('[data-split="chars"]').forEach(splitAnyChars);
    document.querySelectorAll('[data-split="words"]').forEach(splitWords);
  }

  let startRoleRoller = () => {};

  /* ---------- 3. Full-Screen Camera Viewfinder Opening Slate ---------- */
  const opener = document.getElementById("studioOpener");
  function openCurtains() {
    opener?.classList.add("is-opening");
    document.body.classList.remove("is-loading");
    heroName?.classList.add("is-inview");
    window.setTimeout(() => opener?.remove(), 950);
    // Start rolling smoothly once the opener lifts and "AI Artist" has a brief readable beat
    startRoleRoller();
  }
  if (opener && !prefersReduced) window.setTimeout(openCurtains, 1980);
  else openCurtains();

  /* ---------- 4. Hero Rolling Titles + Dynamic Width Underline ---------- */
  const rollerTrack = document.getElementById("rollerTrack");
  const rollerUnderline = document.getElementById("rollerUnderline");
  const rollerPrefix = document.getElementById("rollerPrefix");
  if (rollerTrack && rollerTrack.children.length > 0) {
    const baseCount = rollerTrack.children.length;
    if (!prefersReduced && baseCount > 1) {
      const cloneFirst = rollerTrack.children[0].cloneNode(true);
      cloneFirst.setAttribute("aria-hidden", "true");
      rollerTrack.appendChild(cloneFirst);
    }

    let roleIdx = 0;
    let isResetting = false;
    const syncRoleUnderline = () => {
      const active = rollerTrack.children[roleIdx % rollerTrack.children.length];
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

    const snapBackToStart = () => {
      if (!isResetting) return;
      isResetting = false;
      rollerTrack.style.transition = "none";
      roleIdx = 0;
      rollerTrack.style.transform = "translateY(0)";
      void rollerTrack.offsetHeight;
      rollerTrack.style.transition = "";
    };

    syncRoleUnderline();
    document.fonts?.ready?.then(syncRoleUnderline);
    window.addEventListener("resize", syncRoleUnderline, { passive: true });
    if (!prefersReduced && baseCount > 1) {
      let rollerTimer = null;
      const stepRole = () => {
        if (document.hidden) return;
        if (isResetting) snapBackToStart();
        roleIdx += 1;
        rollerTrack.style.transform = `translateY(-${roleIdx * 1.55}em)`;
        syncRoleUnderline();
        if (roleIdx === baseCount) {
          isResetting = true;
          window.setTimeout(snapBackToStart, 820);
        }
      };
      rollerTrack.addEventListener("transitionend", (e) => {
        if (e.propertyName === "transform" && roleIdx === baseCount) snapBackToStart();
      });
      startRoleRoller = () => {
        if (rollerTimer) return;
        // Initial 1.25s beat after reveal begins, then steady 2s rhythm
        rollerTimer = window.setTimeout(() => {
          stepRole();
          rollerTimer = window.setInterval(stepRole, 2000);
        }, 1250);
      };
      // If opener already ran before this block initialized, start now
      if (!document.body.classList.contains("is-loading")) {
        startRoleRoller();
      }
    }
  }

  /* ---------- 5. AI Motion Graphics Monitor Switcher (Instant Zero-Flash Preloaded Layers) ---------- */
  const motionLayers = Array.from(document.querySelectorAll(".motion-layer"));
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
    if (!motionClips.length || !motionLayers.length) return;
    const prevIdx = motionIdx;
    motionIdx = (next + motionClips.length) % motionClips.length;
    if (prevIdx === motionIdx) return;

    const clip = motionClips[motionIdx];
    const num = String(motionIdx + 1).padStart(2, "0");
    const prevVid = motionLayers[prevIdx];
    const nextVid = motionLayers[motionIdx];

    if (nextVid) {
      nextVid.currentTime = 0;
      nextVid.classList.add("is-active");
      nextVid.play().catch(() => {});
    }
    if (prevVid) {
      prevVid.classList.remove("is-active");
      prevVid.pause();
    }

    if (motionBtn) motionBtn.dataset.playerId = clip.id;
    if (motionCounter) motionCounter.textContent = `${num} / 0${motionClips.length}`;
    if (motionSlotLabel) motionSlotLabel.textContent = num;
    if (motionClipTitle && clip.title) motionClipTitle.textContent = clip.title;
    if (motionClipDesc && clip.caption) motionClipDesc.textContent = clip.caption;
    if (motionAmbient && clip.glow) {
      motionAmbient.style.background = `radial-gradient(ellipse, ${clip.glow}, transparent 70%)`;
    }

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
  }

  /* ---------- 7b. Card Hover & Mobile Scroll/Touch Preview (Pujo Elo, AI Films, Denver Ad) ---------- */
  const previewCards = [];
  const playCardPreview = (card, vid) => {
    if (!vid || card.dataset.previewActive === "1") return;
    card.dataset.previewActive = "1";
    vid.muted = true;
    vid.play()
      .then(() => {
        if (card.dataset.previewActive === "1") card.classList.add("is-playing");
      })
      .catch(() => {
        card.dataset.previewActive = "0";
      });
  };
  const stopCardPreview = (card, vid) => {
    if (!vid) return;
    card.dataset.previewActive = "0";
    card.classList.remove("is-playing");
    vid.pause();
    try { vid.currentTime = 0; } catch {}
  };
  const stopAllCardPreviews = () => {
    previewCards.forEach(({ card, vid }) => stopCardPreview(card, vid));
  };

  if (!prefersReduced) {
    document.querySelectorAll(".premiere-screen, .screening-frame").forEach((card) => {
      const vid = card.querySelector(".hover-preview-video");
      if (!vid) return;
      previewCards.push({ card, vid });

      if (hasFinePointer) {
        // Desktop: exact hover-to-preview from 0:00 (muted), reset to thumbnail on leave
        card.addEventListener("pointerenter", () => playCardPreview(card, vid));
        card.addEventListener("pointerleave", () => stopCardPreview(card, vid));
      } else {
        // Touch / mobile: also trigger immediately if thumb lands directly on the card
        card.addEventListener("touchstart", () => playCardPreview(card, vid), { passive: true });
      }
    });

    // Touch / mobile: auto-preview whichever film/ad card is scrolled into focus
    if (!hasFinePointer && "IntersectionObserver" in window && previewCards.length) {
      const cardMap = new Map(previewCards.map((entry) => [entry.card, entry.vid]));
      const previewObserver = new IntersectionObserver(
        (entries) => {
          if (modal?.classList.contains("is-open")) return;
          entries.forEach((entry) => {
            const card = entry.target;
            const vid = cardMap.get(card);
            if (!vid) return;
            if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
              playCardPreview(card, vid);
            } else {
              stopCardPreview(card, vid);
            }
          });
        },
        { threshold: [0, 0.4, 0.65], rootMargin: "-12% 0px -12% 0px" }
      );
      previewCards.forEach(({ card }) => previewObserver.observe(card));
    }
  }

  /* ---------- 8. Smooth Scroll (Lenis) + GSAP ScrollTrigger Choreography ---------- */
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("scrollProgressBar");
  const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
  const mmDots = Array.from(document.querySelectorAll(".mm-dot"));
  const allSectionIds = ["hero", "premiere", "ai-motion", "ai-films", "ai-ads", "services", "about", "contact"];
  const allSections = allSectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  let sectionMetrics = [];
  let maxScroll = 1;
  function measureSections() {
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    sectionMetrics = allSections.map((s) => ({ id: s.id, top: s.offsetTop }));
  }
  window.addEventListener("resize", () => { measuredScrolledHeaderH = 0; measureSections(); }, { passive: true });
  window.addEventListener("load", measureSections, { once: true });
  measureSections();

  let measuredScrolledHeaderH = 0;
  let scrollTicking = false;
  function updateChrome(scrollY) {
    const isScrolled = scrollY > 40;
    header?.classList.toggle("is-scrolled", isScrolled);
    if (isScrolled && header) {
      const h = Math.ceil(header.getBoundingClientRect().height);
      if (h > 40) measuredScrolledHeaderH = h;
    }
    if (progressBar) {
      progressBar.style.width = `${Math.min(100, (scrollY / maxScroll) * 100).toFixed(2)}%`;
    }
    const marker = scrollY + window.innerHeight * 0.4;
    let activeId = "hero";
    for (let i = 0; i < sectionMetrics.length; i++) {
      if (sectionMetrics[i].top <= marker) activeId = sectionMetrics[i].id;
    }
    if (maxScroll > 100 && scrollY >= maxScroll - 4) activeId = "contact";
    navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${activeId}`));
    mmDots.forEach((d) => d.classList.toggle("is-active", d.dataset.section === activeId));
  }
  const onScrollChrome = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      updateChrome(window.scrollY || 0);
      scrollTicking = false;
    });
  };
  window.addEventListener("scroll", onScrollChrome, { passive: true });
  updateChrome(0);

  let lenisInstance = null;
  let pendingReveals = Array.from(document.querySelectorAll(".clip-reveal, .reveal-up, .kinetic-heading, .scrub-title"));

  function revealSectionNow(targetEl) {
    if (!targetEl) return;
    targetEl.classList.add("is-inview");
    targetEl.querySelectorAll(".clip-reveal, .reveal-up, .kinetic-heading, .scrub-title").forEach((el) => {
      el.classList.add("is-inview");
    });
    pendingReveals = pendingReveals.filter((el) => !el.classList.contains("is-inview"));
    if (window.gsap) {
      const innerEls = targetEl.querySelectorAll(
        ".premiere-header, .premiere-screen, .monitor-shell, .motion-clip-bar, .filmstrip-accordion .acc-cell, .film-media-wrap, .film-editorial-copy, .ads-monolith-card, .ads-monolith-copy > *, .ads-monolith-media, .service-card, .about-portrait-col, .about-body p, .cred-card, .about-skills-chips li, .contact-card, .magnetic-orb, .channel-block, .brief-form, .char-inner, .word-inner"
      );
      window.gsap.killTweensOf(innerEls);
      window.gsap.set(innerEls, { opacity: 1, x: 0, y: 0, scale: 1, rotateX: 0, rotateY: 0, clearProps: "transform,clipPath" });
    }
  }

  function flushVisibleReveals() {
    if (!pendingReveals.length) return;
    const vh = window.innerHeight || 900;
    const keep = [];
    for (let i = 0; i < pendingReveals.length; i++) {
      const el = pendingReveals[i];
      if (el.classList.contains("is-inview")) continue;
      if (el.getBoundingClientRect().top < vh * 0.96) el.classList.add("is-inview");
      else keep.push(el);
    }
    pendingReveals = keep;
  }
  window.addEventListener("scroll", () => { if (pendingReveals.length) requestAnimationFrame(flushVisibleReveals); }, { passive: true });

  // Auto-pause off-screen looping videos to keep GPU scrolling silky smooth on desktop & mobile
  if ("IntersectionObserver" in window) {
    const bgTargets = document.querySelectorAll(".hero-video-bg video, #motionScreenBtn");
    const vidObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        const vid = el.id === "motionScreenBtn" ? motionLayers[motionIdx] : el;
        if (!vid) return;
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      });
    }, { threshold: 0.05, rootMargin: "120px 0px" });
    bgTargets.forEach((v) => vidObserver.observe(v));
  }
  function getScrolledHeaderHeight() {
    if (measuredScrolledHeaderH > 40) return measuredScrolledHeaderH;
    if (!header) return 64;
    const h = header.getBoundingClientRect().height;
    if (header.classList.contains("is-scrolled")) return Math.ceil(h);
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    return Math.max(56, Math.round(h - 0.66 * rem));
  }

  function getAnchorContentEl(target) {
    return (
      target.querySelector(
        ".premiere-header, .motion-top-stack, .cat-header, .compact-head, .about-layout, .contact-card"
      ) || target
    );
  }

  function getLayoutDocTop(el) {
    let top = 0;
    let node = el;
    while (node) {
      top += node.offsetTop || 0;
      node = node.offsetParent;
    }
    return top;
  }

  function getAnchorScrollY(target) {
    if (!target || target.id === "hero") return 0;
    const contentEl = getAnchorContentEl(target);
    // Use offsetTop chain so transient CSS/GSAP reveal transforms never skew landing position
    const docTop = getLayoutDocTop(contentEl);
    const headerH = getScrolledHeaderHeight();
    const gap = window.innerWidth <= 640 ? 28 : 40;
    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    return Math.min(maxY, Math.max(0, Math.round(docTop - headerH - gap)));
  }

  function scrollToAnchor(target, instant = false) {
    if (!target) return;
    revealSectionNow(target);
    measureSections();
    const top = getAnchorScrollY(target);
    if (lenisInstance) {
      lenisInstance.scrollTo(top, instant ? { immediate: true } : { duration: 0.85 });
    } else {
      window.scrollTo({ top, behavior: instant ? "auto" : "smooth" });
    }
    window.setTimeout(() => { revealSectionNow(target); flushVisibleReveals(); updateChrome(window.scrollY || 0); }, instant ? 60 : 420);
    window.setTimeout(() => { revealSectionNow(target); flushVisibleReveals(); updateChrome(window.scrollY || 0); }, instant ? 240 : 920);
  }

  window.addEventListener("hashchange", () => {
    const id = window.location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (target) window.setTimeout(() => scrollToAnchor(target, true), 40);
  });

  // Smooth uniform anchor navigation for header, mobile drawer, minimap, and CTA links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      scrollToAnchor(target, false);
      history.replaceState(null, "", href);
    });
  });

  function initScrollChoreography() {
    if (prefersReduced || !window.gsap || !window.ScrollTrigger) return;
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    // Helper: crisp one-shot slide/pop entrance that releases transform afterward for hover effects
    const revealOnce = (target, fromVars, trigger, start = "top 95%", stagger = 0, duration = 0.78, ease = "power3.out") => {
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
    revealOnce(".premiere-header", { y: 30, opacity: 0 }, "#premiere", "top 92%", 0, 0.75);
    revealOnce(".premiere-screen", { y: 40, scale: 0.94, opacity: 0 }, ".premiere-screen", "top 95%", 0, 0.88);

    // 2. AI Motion Graphics — smooth lightweight rise + staggered clip thumbnails (no heavy scrub on live video)
    revealOnce(".monitor-shell", { y: 40, scale: 0.95, opacity: 0 }, "#ai-motion", "top 92%", 0, 0.85);
    revealOnce(".motion-clip-bar", { y: 22, opacity: 0 }, ".motion-clip-bar", "top 96%", 0, 0.65);
    revealOnce(".filmstrip-accordion .acc-cell", { y: 24, scale: 0.9, opacity: 0 }, ".filmstrip-accordion", "top 96%", 0.08, 0.62);

    // 3. AI Films — alternating slide-in (film frame & copy converge from opposite sides)
    if (isDesktop) {
      revealOnce(".row-left-media .card-left", { x: -56, scale: 0.95, opacity: 0 }, ".row-left-media", "top 92%", 0, 0.84);
      revealOnce(".row-left-media .film-editorial-copy", { x: 44, opacity: 0 }, ".row-left-media", "top 92%", 0, 0.8);
      revealOnce(".row-right-media .film-editorial-copy", { x: -44, opacity: 0 }, ".row-right-media", "top 92%", 0, 0.8);
      revealOnce(".row-right-media .card-right", { x: 56, scale: 0.95, opacity: 0 }, ".row-right-media", "top 92%", 0, 0.84);
    } else {
      revealOnce(".film-media-wrap", { y: 38, scale: 0.94, opacity: 0 }, ".films-editorial-spread", "top 94%", 0.14, 0.8);
      revealOnce(".film-editorial-copy", { y: 26, opacity: 0 }, ".films-editorial-spread", "top 92%", 0.14, 0.75);
    }

    // 4. AI Ads (Denver Perfume Monolith) — dramatic pop-up container + staggered content + right bottle pop
    revealOnce(".ads-monolith-card", { y: 48, scale: 0.95, opacity: 0 }, "#ai-ads", "top 92%", 0, 0.86);
    revealOnce(".ads-monolith-copy > *", { x: -24, opacity: 0 }, ".ads-monolith-card", "top 90%", 0.08, 0.7);
    revealOnce(".ads-monolith-media", { x: 32, scale: 0.92, opacity: 0 }, ".ads-monolith-card", "top 90%", 0, 0.84);

    // 5. What I Direct For Brands — staggered 3D pop-up cards
    revealOnce(".service-card", { y: 38, scale: 0.94, opacity: 0 }, ".services-grid", "top 94%", 0.08, 0.72);

    // 6. About Me — portrait photo slides in & pops, bio slides up, credentials & chips pop in sequence
    revealOnce(".about-portrait-col", { x: isDesktop ? -42 : 0, y: isDesktop ? 14 : 34, scale: 0.93, opacity: 0 }, "#about", "top 94%", 0, 0.85);
    revealOnce(".about-body p", { y: 22, opacity: 0 }, ".about-copy-col", "top 95%", 0.1, 0.7);
    revealOnce(".cred-card", { y: 26, scale: 0.94, opacity: 0 }, ".about-credentials", "top 96%", 0.1, 0.68);
    revealOnce(".about-skills-chips li", { y: 16, scale: 0.88, opacity: 0 }, ".about-skills-chips", "top 98%", 0.05, 0.54, "back.out(1.4)");

    // 7. Contact — card pop-up, channels slide left, orb pops in, form slides right
    revealOnce(".contact-card", { y: 40, scale: 0.96, opacity: 0 }, "#contact", "top 94%", 0, 0.84);
    revealOnce(".magnetic-orb", { scale: 0.65, opacity: 0 }, ".contact-card", "top 92%", 0, 0.74, "back.out(1.5)");
    revealOnce(".channel-block", { x: -24, opacity: 0 }, ".contact-grid", "top 94%", 0.08, 0.68);
    revealOnce(".brief-form", { x: isDesktop ? 24 : 0, y: isDesktop ? 0 : 24, opacity: 0 }, ".contact-grid", "top 94%", 0, 0.74);

    // Lenis smooth inertial scrolling hookup (silky desktop wheel with zero double-easing)
    if (typeof window.Lenis === "function") {
      lenisInstance = new window.Lenis({ duration: 0.95, lerp: 0.1, smoothWheel: true });
      lenisInstance.on("scroll", () => { ScrollTrigger.update(); if (pendingReveals.length) flushVisibleReveals(); });
      gsap.ticker.add((time) => lenisInstance.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    measureSections();
    ScrollTrigger.refresh();
    // If opened directly with a #hash (e.g. /#about), reveal and align it cleanly below the header
    if (window.location.hash) {
      const hashTarget = document.getElementById(window.location.hash.slice(1));
      if (hashTarget) {
        scrollToAnchor(hashTarget, true);
      }
    }
    flushVisibleReveals();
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
    }, { threshold: 0.02, rootMargin: "0px 0px -8px 0px" });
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

  /* ---------- 11. Floating Blurred-Backdrop Cinema Screening Room ---------- */
  const modal = document.getElementById("playerModal");
  const modalStage = document.getElementById("modalStage");
  const modalTitle = document.getElementById("modalTitle");
  const modalKicker = document.getElementById("modalKicker");
  const modalDesc = document.getElementById("modalDesc");
  const modalClose = document.getElementById("modalClose");
  const modalPrev = document.getElementById("modalPrev");
  const modalNext = document.getElementById("modalNext");
  let activeIndex = -1, lastTrigger = null;

  const ICON_PLAY = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10-6.5-10-6.5z"/></svg>';
  const ICON_PAUSE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h3.5v14H7zm6.5 0H17v14h-3.5z"/></svg>';
  const ICON_VOL = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
  const ICON_MUTE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
  const ICON_FS = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>';

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function wireCustomPlayer(box, video) {
    const playBtn = box.querySelector("[data-cp='play']");
    const muteBtn = box.querySelector("[data-cp='mute']");
    const fsBtn = box.querySelector("[data-cp='fs']");
    const prog = box.querySelector("[data-cp='progress']");
    const fill = box.querySelector("[data-cp='fill']");
    const timeEl = box.querySelector("[data-cp='time']");
    let hideTimer = null;

    const syncPlay = () => {
      const paused = video.paused;
      box.classList.toggle("is-paused", paused);
      if (playBtn) playBtn.innerHTML = paused ? ICON_PLAY : ICON_PAUSE;
    };
    const syncMute = () => {
      if (muteBtn) muteBtn.innerHTML = video.muted ? ICON_MUTE : ICON_VOL;
    };
    const syncTime = () => {
      const dur = video.duration || 0;
      const pct = dur > 0 ? Math.min(100, (video.currentTime / dur) * 100) : 0;
      if (fill) fill.style.width = `${pct.toFixed(2)}%`;
      if (timeEl) timeEl.textContent = `${fmtTime(video.currentTime)} / ${fmtTime(dur)}`;
    };
    const bumpUI = () => {
      box.classList.add("show-ui");
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => box.classList.remove("show-ui"), 2200);
    };

    const togglePlay = () => {
      if (video.paused) video.play().catch(() => {});
      else video.pause();
      bumpUI();
    };
    video._cpAbort?.abort();
    const ac = new AbortController();
    video._cpAbort = ac;
    const sig = { signal: ac.signal };

    playBtn?.addEventListener("click", (e) => { e.stopPropagation(); togglePlay(); });
    video.addEventListener("click", togglePlay, sig);
    muteBtn?.addEventListener("click", (e) => { e.stopPropagation(); video.muted = !video.muted; syncMute(); bumpUI(); });
    fsBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (document.fullscreenElement) document.exitFullscreen?.();
      else (box.requestFullscreen?.() || video.webkitEnterFullscreen?.());
    });
    prog?.addEventListener("click", (e) => {
      e.stopPropagation();
      const r = prog.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      if (video.duration) video.currentTime = ratio * video.duration;
      bumpUI();
    });
    box.addEventListener("pointermove", bumpUI, { passive: true });
    video.addEventListener("play", syncPlay, sig);
    video.addEventListener("pause", syncPlay, sig);
    video.addEventListener("timeupdate", syncTime, sig);
    video.addEventListener("loadedmetadata", syncTime, sig);
    video.addEventListener("volumechange", syncMute, sig);
    syncPlay();
    syncMute();
    bumpUI();
  }

  const modalVideoPool = new Map();
  let activeModalVid = null;

  function getPooledVideo(item) {
    if (!item?.videoSrc) return null;
    if (modalVideoPool.has(item.id)) return modalVideoPool.get(item.id);
    const v = document.createElement("video");
    v.src = item.videoSrc;
    v.playsInline = true;
    v.preload = "auto";
    v.controls = false;
    modalVideoPool.set(item.id, v);
    return v;
  }

  function prewarmAdjacent(idx) {
    if (!allItems.length) return;
    const prev = allItems[(idx - 1 + allItems.length) % allItems.length];
    const next = allItems[(idx + 1) % allItems.length];
    [prev, next].forEach((it) => {
      const v = getPooledVideo(it);
      if (v && v.readyState === 0) v.load();
    });
  }

  function openModal(id, trigger) {
    const idx = allItems.findIndex((i) => i.id === id);
    if (idx === -1 || !modal) return;
    stopAllCardPreviews();
    if (activeModalVid) {
      activeModalVid._cpAbort?.abort();
      activeModalVid.pause();
      activeModalVid = null;
    }
    activeIndex = idx; lastTrigger = trigger || null;
    const item = allItems[idx];
    if (modalKicker) modalKicker.textContent = item.category || "";
    if (modalTitle) modalTitle.textContent = item.title || item.category || "";
    if (modalDesc) {
      const desc = item.description || item.caption || "";
      modalDesc.textContent = desc;
      modalDesc.style.display = desc ? "" : "none";
    }
    const cls = item.aspect === "9:16" ? "is-9-16" : "is-16-9";
    if (modalStage) {
      modalStage.innerHTML = `
        <div class="modal-player-box ${cls}">
          <div class="cp-controls">
            <div class="cp-progress" data-cp="progress" role="slider" aria-label="Seek video">
              <div class="cp-track"><div class="cp-fill" data-cp="fill"></div></div>
            </div>
            <div class="cp-row">
              <div class="cp-left">
                <button type="button" class="cp-btn" data-cp="play" aria-label="Play or pause">${ICON_PAUSE}</button>
                <span class="cp-time" data-cp="time">0:00 / 0:00</span>
              </div>
              <div class="cp-right">
                <button type="button" class="cp-btn" data-cp="mute" aria-label="Mute or unmute">${ICON_VOL}</button>
                <button type="button" class="cp-btn" data-cp="fs" aria-label="Fullscreen">${ICON_FS}</button>
              </div>
            </div>
          </div>
        </div>`;
      const box = modalStage.querySelector(".modal-player-box");
      const vid = getPooledVideo(item);
      if (box && vid) {
        vid.currentTime = 0;
        vid.muted = false;
        box.prepend(vid);
        activeModalVid = vid;
        wireCustomPlayer(box, vid);
        vid.play().catch(() => {});
      }
    }
    prewarmAdjacent(idx);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalClose?.focus({ preventScroll: true });
  }
  function closeModal() {
    if (!modal?.classList.contains("is-open")) return;
    if (activeModalVid) {
      activeModalVid._cpAbort?.abort();
      activeModalVid.pause();
      activeModalVid = null;
    }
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
  modal?.addEventListener("click", (e) => {
    if (e.target === modal || e.target === modalStage || e.target.classList?.contains("cinema-shell")) closeModal();
  });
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
    const email = config.profile?.email || "rutwiktambe16@gmail.com";
    try { await navigator.clipboard.writeText(email); } catch {
      const ta = document.createElement("textarea"); ta.value = email;
      document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    if (copyLabel) { copyLabel.textContent = "COPIED"; window.setTimeout(() => { copyLabel.textContent = "COPY EMAIL"; }, 2000); }
  });

  const briefForm = document.getElementById("briefForm");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = briefForm?.querySelector('button[type="submit"]');
  const submitLabel = submitBtn?.querySelector("span");
  const setFormStatus = (text, state = "") => {
    if (!formStatus) return;
    formStatus.textContent = text;
    formStatus.classList.remove("is-success", "is-error");
    if (state) formStatus.classList.add(`is-${state}`);
  };

  briefForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = new FormData(briefForm);
    const name = String(d.get("name") || "").trim();
    const email = String(d.get("email") || "").trim();
    const message = String(d.get("message") || "").trim();
    const honey = String(d.get("_honey") || "").trim();
    if (honey) return;

    if (!name || !email || !message) {
      setFormStatus("Please fill in your name, work email, and project brief.", "error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormStatus("Please enter a valid work email address.", "error");
      return;
    }

    const to = config.profile?.email || "rutwiktambe16@gmail.com";
    const endpoint = `https://formsubmit.co/ajax/${to}`;
    if (submitBtn) submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = "Sending...";
    setFormStatus("Sending your brief...");

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `New Project Brief from ${name}`,
          _replyto: email,
          _template: "table",
          _captcha: "false",
          _honey: honey,
        }),
      });
      const data = await res.json().catch(() => ({}));
      const ok = res.ok && (data.success === true || data.success === "true");
      if (!ok) {
        const msg = String(data.message || "");
        if (/confirm|activat/i.test(msg)) {
          setFormStatus("Form needs one-time email activation. Please check rutwiktambe16@gmail.com and try again.", "error");
        } else {
          setFormStatus(`Could not send your brief right now. Please try again or email ${to} directly.`, "error");
        }
        return;
      }
      briefForm.reset();
      setFormStatus("Brief sent. Thank you. I will reply soon.", "success");
    } catch {
      setFormStatus(`Could not send your brief right now. Please check your connection and try again, or email ${to} directly.`, "error");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = "Send Brief";
    }
  });
})();
