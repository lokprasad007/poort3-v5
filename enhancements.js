/* ==========================================================================
   CREATIVE ENHANCEMENTS FOR M. LOKPRASAD (poort3.vercel.app)
   Keeps exact original design, portrait.jpg, glitch effect & pixel divider.
   ========================================================================== */

(function () {
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  function showToast(msg) {
    let t = document.getElementById("lp-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "lp-toast";
      document.body.appendChild(t);
    }
    t.textContent = `>>> ${msg}`;
    t.classList.add("is-shown");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("is-shown"), 2200);
  }

  ready(() => {
    /* 1. Brutalist Scroll Progress Bar */
    const bar = document.createElement("div");
    bar.id = "scroll-progress-bar";
    document.body.appendChild(bar);

    const updateProgress = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = h > 0 ? `${Math.min(100, (window.scrollY / h) * 100)}%` : "0%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    /* 2. Live Pulse Dot + Mysuru IST Clock inside Hero Badge */
    const heroBadge = document.querySelector(".hero-badge");
    if (heroBadge) {
      const firstLine = heroBadge.firstElementChild;
      if (firstLine && firstLine.textContent.includes("ALL SYSTEMS GO")) {
        firstLine.innerHTML = `<span class="live-pulse-dot"></span>ALL SYSTEMS GO`;
      }
      const clockDiv = document.createElement("div");
      clockDiv.id = "live-ist-clock";
      clockDiv.style.color = "#121212";
      clockDiv.style.fontWeight = "800";
      heroBadge.appendChild(clockDiv);
      const tick = () => {
        try {
          const str = new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour12: false });
          clockDiv.textContent = `IST: ${str}`;
        } catch (_) {}
      };
      tick();
      setInterval(tick, 1000);
    }

    /* 3. Magnetic Tilt & Specular Sheen on Hero Portrait Card + Click-to-Replay Glitch */
    const heroCard = document.querySelector(".hero-card-container");
    const heroBg = document.querySelector(".hero-card-bg");
    if (heroCard && !REDUCED) {
      heroCard.addEventListener("mousemove", (e) => {
        const r = heroCard.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        heroCard.style.setProperty("--mx", `${x * 100}%`);
        heroCard.style.setProperty("--my", `${y * 100}%`);
        const rx = (0.5 - y) * 9;
        const ry = (x - 0.5) * 11;
        heroCard.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      heroCard.addEventListener("mouseleave", () => {
        heroCard.style.transform = "";
      });
    }
    if (heroCard && heroBg) {
      heroCard.addEventListener("click", () => {
        heroBg.classList.remove("glitching");
        void heroBg.offsetWidth; // reflow to restart CSS keyframe
        heroBg.classList.add("glitching");
        showToast("SIGNAL RE-SYNCED // PORTRAIT ACTIVE");
      });
    }

    /* 4. Subtle 3D Tilt Hover on Focus Cards & Deployment Cards */
    if (!REDUCED) {
      document.querySelectorAll(".focus-card, .deploy-card").forEach((card) => {
        card.addEventListener("mousemove", (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(800px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-3px)`;
        });
        card.addEventListener("mouseleave", () => {
          card.style.transform = "";
        });
      });
    }

    /* 5. Hacker-Terminal Character Scramble on // Section Tags */
    const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-";
    function scrambleText(el) {
      if (REDUCED || el.dataset.scrambled) return;
      el.dataset.scrambled = "1";
      const target = el.textContent;
      let frame = 0;
      const total = 18;
      const id = setInterval(() => {
        frame++;
        const resolved = Math.floor((frame / total) * target.length);
        let out = "";
        for (let i = 0; i < target.length; i++) {
          const ch = target[i];
          if (i < resolved || ch === " " || ch === "/") out += ch;
          else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        el.textContent = out;
        if (frame >= total) {
          el.textContent = target;
          clearInterval(id);
        }
      }, 28);
    }

    const tagObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          scrambleText(en.target);
          tagObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.4 });
    document.querySelectorAll(".hero-tag, .section-tag").forEach((el) => tagObserver.observe(el));

    /* 6. Interactive Project Case Study Modal for Deploy Cards */
    const PROJECT_INFO = [
      {
        tag: "// KUDOS.CO",
        title: "Kudos Platform",
        img: "assets/kudos_platform.png",
        desc: "A high-density dark-mode SaaS analytics dashboard engineered for clear visual scanning across revenue ($48,290.50), active users (14,102), conversion velocity, acquisition channels, and real-time activity logs.",
        tags: ["SAAS", "WEB DESIGN", "DATA ARCHITECTURE", "DASHBOARD UI"],
        href: "https://github.com/lokprasad007"
      },
      {
        tag: "// AEROSOUND.DEV",
        title: "Aerosound App",
        img: "assets/aerosound_app.png",
        desc: "A minimal mobile audio experience built around fluid topographic renders that visualize acoustic depth and spatial motion with zero visual clutter.",
        tags: ["MOBILE UX", "AUDIO DESIGN", "TOPOGRAPHY RENDER", "CREATIVE DEV"],
        href: "https://github.com/lokprasad007"
      }
    ];

    const backdrop = document.createElement("div");
    backdrop.className = "lp-modal-backdrop";
    backdrop.id = "lp-project-modal";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.innerHTML = `
      <div class="lp-modal-box">
        <div class="lp-modal-header">
          <div>
            <div class="lp-modal-tag" id="lp-m-tag"></div>
            <h3 class="lp-modal-title" id="lp-m-title"></h3>
          </div>
          <button type="button" class="lp-modal-close" id="lp-m-close">CLOSE [ESC]</button>
        </div>
        <div class="lp-modal-img-wrap">
          <img id="lp-m-img" src="" alt="">
        </div>
        <div class="lp-modal-body">
          <p class="lp-modal-desc" id="lp-m-desc"></p>
          <div class="lp-modal-tags" id="lp-m-tags"></div>
          <div class="lp-modal-actions">
            <a class="lp-modal-btn" id="lp-m-link" href="https://github.com/lokprasad007" target="_blank" rel="noopener">View on GitHub ↗</a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const closeModal = () => backdrop.classList.remove("is-open");
    backdrop.querySelector("#lp-m-close").addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    document.querySelectorAll(".deploy-card").forEach((card, idx) => {
      const info = PROJECT_INFO[idx];
      if (!info) return;
      card.addEventListener("click", () => {
        backdrop.querySelector("#lp-m-tag").textContent = info.tag;
        backdrop.querySelector("#lp-m-title").textContent = info.title;
        const img = backdrop.querySelector("#lp-m-img");
        img.src = info.img;
        img.alt = info.title;
        backdrop.querySelector("#lp-m-desc").textContent = info.desc;
        backdrop.querySelector("#lp-m-link").href = info.href;
        backdrop.querySelector("#lp-m-tags").innerHTML = info.tags
          .map((t) => `<span class="lp-modal-chip">${t}</span>`)
          .join("");
        backdrop.classList.add("is-open");
      });
    });

    /* 7. Scroll-Spy Highlight for Nav Links */
    const navLinks = Array.from(document.querySelectorAll("header nav a[href^='#']"));
    const sections = navLinks
      .map((a) => ({ a, sec: document.querySelector(a.getAttribute("href")) }))
      .filter((x) => x.sec);

    if (sections.length) {
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove("is-active"));
            const hit = sections.find((x) => x.sec === en.target);
            if (hit) hit.a.classList.add("is-active");
          }
        });
      }, { threshold: 0.35 });
      sections.forEach((x) => spy.observe(x.sec));
    }

    /* 8. One-click Copy Email Feedback on mailto link in directory tree */
    document.querySelectorAll('a[href="mailto:loke25529@gmail.com"]').forEach((link) => {
      if (link.textContent.trim().includes("@")) {
        link.addEventListener("click", async (e) => {
          try {
            await navigator.clipboard.writeText("loke25529@gmail.com");
            showToast("COPIED: loke25529@gmail.com");
          } catch (_) {}
        });
      }
    });

    /* 9. Fix #blog nav click to show terminal toast cleanly */
    const blogLink = document.querySelector('header nav a[href="#blog"]');
    if (blogLink) {
      blogLink.addEventListener("click", (e) => {
        e.preventDefault();
        const nl = document.getElementById("contact");
        if (nl) nl.scrollIntoView({ behavior: "smooth" });
        showToast("TRANSMISSION LOG COMING SOON — SIGN UP BELOW");
      });
    }

    /* 10. Interactive Footer Stickers */
    const stickerMsgs = [
      "BUILT WITH PASSION // VVCE MYSURU",
      "DATA ENGINEER IN TRAINING",
      "CLEAN CODE & SYSTEMS THINKING",
      "ALWAYS SHIPPING // V2.0.26"
    ];
    document.querySelectorAll(".sticker-card").forEach((st, i) => {
      st.addEventListener("click", () => {
        showToast(stickerMsgs[i % stickerMsgs.length]);
      });
    });

    /* 11. Floating Scroll Percentage Telemetry Pill (Click to scroll to top) */
    const pill = document.createElement("button");
    pill.type = "button";
    pill.id = "lp-scroll-pill";
    pill.title = "Back to top";
    pill.textContent = "SYS 00% ↑";
    document.body.appendChild(pill);
    pill.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    const syncPill = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) : 0;
      pill.textContent = `SYS ${String(pct).padStart(2, "0")}% ↑`;
      pill.classList.toggle("is-visible", window.scrollY > 180);
    };
    window.addEventListener("scroll", syncPill, { passive: true });
    syncPill();

    /* 12. Magnetic Pull on Primary / Nav / Form Buttons */
    if (!REDUCED) {
      document.querySelectorAll(".btn-primary, .btn-secondary, .btn-nav, .footer-submit-btn").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.2;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.25;
          btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        });
        btn.addEventListener("mouseleave", () => {
          btn.style.transform = "";
        });
      });
    }

    /* 13. Trailing Brutalist Cursor Reticle (Desktop Pointer Only) */
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!REDUCED && isFinePointer) {
      const cursor = document.createElement("div");
      cursor.id = "lp-cursor";
      document.body.appendChild(cursor);
      let cx = 0, cy = 0, tx = 0, ty = 0;

      document.addEventListener("mousemove", (e) => {
        tx = e.clientX;
        ty = e.clientY;
        cursor.classList.add("is-active");
      }, { passive: true });
      document.addEventListener("mouseleave", () => cursor.classList.remove("is-active"));

      document.addEventListener("mouseover", (e) => {
        if (e.target.closest("a, button, .deploy-card, .focus-card, .hero-card-container, .sticker-card")) {
          cursor.classList.add("is-hovering");
        } else {
          cursor.classList.remove("is-hovering");
        }
      });

      const loop = () => {
        cx += (tx - cx) * 0.22;
        cy += (ty - cy) * 0.22;
        cursor.style.left = `${cx}px`;
        cursor.style.top = `${cy}px`;
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }

    /* 14. Click Shockwave Square Burst */
    if (!REDUCED) {
      document.addEventListener("click", (e) => {
        const ring = document.createElement("div");
        ring.className = "lp-burst-ring";
        ring.style.left = `${e.clientX}px`;
        ring.style.top = `${e.clientY}px`;
        document.body.appendChild(ring);
        setTimeout(() => ring.remove(), 450);
      });
    }

    /* 15. Interactive Floating Pixel Sparkles on Footer Pixel Divider Hover */
    const divider = document.querySelector(".pixel-divider");
    if (divider && !REDUCED) {
      let lastSpawn = 0;
      divider.addEventListener("mousemove", (e) => {
        const now = performance.now();
        if (now - lastSpawn < 55) return;
        lastSpawn = now;
        const px = document.createElement("div");
        px.className = "lp-spark-pixel";
        px.style.left = `${e.clientX + (Math.random() - 0.5) * 20}px`;
        px.style.top = `${e.clientY}px`;
        px.style.setProperty("--dx", `${Math.round((Math.random() - 0.5) * 44)}px`);
        px.style.setProperty("--dy", `${Math.round(-36 - Math.random() * 44)}px`);
        document.body.appendChild(px);
        setTimeout(() => px.remove(), 780);
      });
    }

    /* 16. Super Mario-Inspired '?' Mystery Block, Coin Counter & 8-Bit SFX */
    let coins = 0;
    let score = 0;
    let sfxEnabled = false;
    let audioCtx = null;

    function playTone(type) {
      if (!sfxEnabled) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "square";
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        gain.gain.setValueAtTime(0.06, now);

        if (type === "coin") {
          osc.frequency.setValueAtTime(987.77, now);
          osc.frequency.setValueAtTime(1318.51, now + 0.075);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
          osc.start(now);
          osc.stop(now + 0.29);
        } else if (type === "jump") {
          osc.frequency.setValueAtTime(280, now);
          osc.frequency.exponentialRampToValueAtTime(640, now + 0.14);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
          osc.start(now);
          osc.stop(now + 0.19);
        } else if (type === "1up") {
          const notes = [659, 784, 1319, 1047, 1175, 1568];
          notes.forEach((f, idx) => osc.frequency.setValueAtTime(f, now + idx * 0.06));
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
          osc.start(now);
          osc.stop(now + 0.48);
        }
      } catch (_) {}
    }

    function spawnCoinAt(x, y, label) {
      const coin = document.createElement("div");
      coin.className = "lp-coin-pop";
      coin.style.left = `${x}px`;
      coin.style.top = `${y}px`;
      document.body.appendChild(coin);
      setTimeout(() => coin.remove(), 700);

      const floatTxt = document.createElement("div");
      floatTxt.className = "lp-score-float";
      floatTxt.textContent = label || "+100";
      floatTxt.style.left = `${x}px`;
      floatTxt.style.top = `${y - 16}px`;
      document.body.appendChild(floatTxt);
      setTimeout(() => floatTxt.remove(), 800);
    }

    const hud = document.createElement("div");
    hud.id = "lp-mario-hud";
    hud.innerHTML = `
      <button type="button" id="lp-q-block" title="Hit the '?' block!" aria-label="Hit mystery block for coin">?</button>
      <span id="lp-coin-count">×00</span>
      <span id="lp-score-count">0000</span>
      <button type="button" id="lp-sfx-btn" title="Toggle retro 8-bit sound">SFX</button>
    `;
    document.body.appendChild(hud);

    const qBlock = hud.querySelector("#lp-q-block");
    const coinEl = hud.querySelector("#lp-coin-count");
    const scoreEl = hud.querySelector("#lp-score-count");
    const sfxBtn = hud.querySelector("#lp-sfx-btn");

    const POWER_UPS = [
      "COIN COLLECTED // +100",
      "POWER-UP: PYTHON EFFICIENCY +10",
      "STAR MODE: DATA PIPELINE BOOST",
      "1-UP: READY FOR NEXT BUILD!",
      "SUPER MUSHROOM: FOCUS MAXED"
    ];

    function hitBlock(customX, customY) {
      coins++;
      const bonus = coins % 5 === 0 ? 500 : 100;
      score += bonus;
      coinEl.textContent = `×${String(coins).padStart(2, "0")}`;
      scoreEl.textContent = String(score).padStart(4, "0");

      qBlock.classList.remove("is-bumping");
      void qBlock.offsetWidth;
      qBlock.classList.add("is-bumping");

      const r = qBlock.getBoundingClientRect();
      spawnCoinAt(customX ?? r.left + r.width / 2, customY ?? r.top, coins % 5 === 0 ? "1-UP!" : `+${bonus}`);
      playTone(coins % 5 === 0 ? "1up" : "coin");
      showToast(POWER_UPS[(coins - 1) % POWER_UPS.length]);
    }

    qBlock.addEventListener("click", (e) => {
      e.stopPropagation();
      hitBlock();
    });

    sfxBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      sfxEnabled = !sfxEnabled;
      sfxBtn.classList.toggle("is-on", sfxEnabled);
      sfxBtn.textContent = sfxEnabled ? "SFX ON" : "SFX";
      if (sfxEnabled) playTone("coin");
      showToast(sfxEnabled ? "8-BIT AUDIO: ENABLED" : "8-BIT AUDIO: MUTED");
    });

    /* 17. Upgraded Super Mario Stage on the Footer Pixel Divider */
    if (divider && !REDUCED) {
      // Drifting Pixel Clouds
      [
        { cls: "lp-pixel-cloud", top: "6px" },
        { cls: "lp-pixel-cloud cloud-b", top: "34px" }
      ].forEach((c) => {
        const cloud = document.createElement("div");
        cloud.className = c.cls;
        cloud.style.top = c.top;
        cloud.innerHTML = `
          <svg viewBox="0 0 18 8" width="64" height="28" shape-rendering="crispEdges">
            <rect x="4" y="1" width="8" height="2" fill="#FFFFFF" stroke="#121212" stroke-width="0.6"/>
            <rect x="1" y="3" width="15" height="4" fill="#FFFFFF" stroke="#121212" stroke-width="0.6"/>
            <rect x="2" y="4" width="13" height="2" fill="#FFFFFF"/>
          </svg>
        `;
        divider.appendChild(cloud);
      });

      // Floating Stage '?' Block
      const stageBlock = document.createElement("button");
      stageBlock.type = "button";
      stageBlock.id = "lp-stage-block";
      stageBlock.title = "Jump & bump!";
      stageBlock.textContent = "?";
      divider.appendChild(stageBlock);

      const bumpStageBlock = () => {
        stageBlock.classList.remove("is-bumping");
        void stageBlock.offsetWidth;
        stageBlock.classList.add("is-bumping");
        const br = stageBlock.getBoundingClientRect();
        hitBlock(br.left + br.width / 2, br.top);
      };
      stageBlock.addEventListener("click", (e) => {
        e.stopPropagation();
        bumpStageBlock();
      });

      // Classic Pixel Warp Pipe (Yellow/Charcoal twist)
      const pipe = document.createElement("div");
      pipe.id = "lp-stage-pipe";
      pipe.title = "Warp to top!";
      pipe.innerHTML = `
        <svg viewBox="0 0 12 14" width="44" height="52" shape-rendering="crispEdges">
          <rect x="0" y="0" width="12" height="4" fill="#FFDE00" stroke="#121212" stroke-width="0.8"/>
          <rect x="2" y="1" width="2" height="2" fill="#FFF3A1"/>
          <rect x="1.5" y="4" width="9" height="10" fill="#121212"/>
          <rect x="2.5" y="4" width="7" height="10" fill="#FFDE00"/>
          <rect x="3.5" y="4" width="1.6" height="10" fill="#FFF3A1"/>
        </svg>
      `;
      pipe.addEventListener("click", (e) => {
        e.stopPropagation();
        playTone("1up");
        showToast("WARP PIPE -> BACK TO TOP!");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      divider.appendChild(pipe);

      // Pixel Hero Runner with Upright Speech Bubble ("HELLO!")
      const runner = document.createElement("div");
      runner.id = "lp-runner";
      runner.title = "Click Mario to jump!";
      runner.innerHTML = `
        <div id="lp-mario-bubble">HELLO! 👋</div>
        <div id="lp-runner-sprite">
          <svg viewBox="0 0 12 14" width="32" height="36" shape-rendering="crispEdges">
            <rect x="3" y="0" width="6" height="2" fill="#FFDE00"/>
            <rect x="2" y="2" width="9" height="1" fill="#FFDE00"/>
            <rect x="3" y="3" width="6" height="3" fill="#F5D0B0"/>
            <rect x="7" y="4" width="1" height="1" fill="#121212"/>
            <rect x="2" y="3" width="1" height="2" fill="#121212"/>
            <rect x="6" y="5" width="3" height="1" fill="#121212"/>
            <rect x="2" y="6" width="8" height="4" fill="#121212"/>
            <rect x="4" y="6" width="4" height="3" fill="#FFDE00"/>
            <rect x="1" y="7" width="1" height="2" fill="#F5D0B0"/>
            <rect x="10" y="7" width="1" height="2" fill="#F5D0B0"/>
            <rect x="2" y="10" width="3" height="2" fill="#FFDE00"/>
            <rect x="7" y="10" width="3" height="2" fill="#FFDE00"/>
            <rect x="1" y="12" width="4" height="2" fill="#121212"/>
            <rect x="7" y="12" width="4" height="2" fill="#121212"/>
          </svg>
        </div>
      `;
      divider.appendChild(runner);

      const sprite = runner.querySelector("#lp-runner-sprite");
      const bubble = runner.querySelector("#lp-mario-bubble");
      const GREETINGS = ["HELLO! 👋", "IT'S-A ME!", "LET'S BUILD!", "CLICK ME!", "VVCE MYSURU!"];
      let gIdx = 0;
      setInterval(() => {
        gIdx = (gIdx + 1) % GREETINGS.length;
        bubble.textContent = GREETINGS[gIdx];
      }, 2800);

      let rx = 24;
      let dir = 1;
      let lastAutoBump = 0;

      const triggerJump = (silent) => {
        runner.classList.remove("is-jumping");
        void runner.offsetWidth;
        runner.classList.add("is-jumping");
        if (!silent) {
          playTone("jump");
          const rr = runner.getBoundingClientRect();
          hitBlock(rr.left + rr.width / 2, rr.top);
        }
      };

      const runLoop = (now) => {
        const divW = divider.clientWidth || window.innerWidth;
        const maxX = Math.max(100, divW - 108);
        rx += dir * 1.45;
        if (rx >= maxX) { rx = maxX; dir = -1; }
        if (rx <= 14) { rx = 14; dir = 1; }
        runner.style.left = `${rx.toFixed(1)}px`;
        sprite.style.transform = dir === -1 ? "scaleX(-1)" : "scaleX(1)";

        // Auto-hop cleanly beneath the floating '?' block every few seconds
        const midX = divW / 2 - 16;
        if (Math.abs(rx - midX) < 3 && now - lastAutoBump > 3500) {
          lastAutoBump = now;
          triggerJump(true);
          setTimeout(() => {
            stageBlock.classList.remove("is-bumping");
            void stageBlock.offsetWidth;
            stageBlock.classList.add("is-bumping");
          }, 160);
        }

        requestAnimationFrame(runLoop);
      };
      requestAnimationFrame(runLoop);

      runner.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerJump(false);
        bubble.textContent = "WOOHOO! ★";
      });

      // Fun shortcut when not typing in inputs
      document.addEventListener("keydown", (e) => {
        const tag = (e.target && e.target.tagName) || "";
        if (e.code === "KeyC" && tag !== "INPUT" && tag !== "TEXTAREA") {
          hitBlock();
        }
      });
    }

    /* 19. Contact Me Modal -> Delivers directly to loke25529@gmail.com */
    const TARGET_EMAIL = "loke25529@gmail.com";
    const contactBackdrop = document.createElement("div");
    contactBackdrop.className = "lp-modal-backdrop";
    contactBackdrop.id = "lp-contact-modal";
    contactBackdrop.setAttribute("role", "dialog");
    contactBackdrop.setAttribute("aria-modal", "true");
    contactBackdrop.innerHTML = `
      <div class="lp-modal-box">
        <div class="lp-modal-header">
          <div>
            <div class="lp-modal-tag">// DIRECT TRANSMISSION → GMAIL</div>
            <h3 class="lp-modal-title">Contact M. Lokprasad</h3>
          </div>
          <button type="button" class="lp-modal-close" id="lp-c-close">CLOSE [ESC]</button>
        </div>
        <div class="lp-modal-body">
          <p class="lp-modal-desc">Send a message directly to <strong>${TARGET_EMAIL}</strong>. I’ll get back to you as soon as possible.</p>
          <form class="lp-contact-form" id="lp-contact-form" novalidate>
            <div class="lp-field">
              <label for="lp-c-name">Your Name</label>
              <input class="lp-input" id="lp-c-name" name="name" type="text" placeholder="e.g. Rohan Sharma" required>
            </div>
            <div class="lp-field">
              <label for="lp-c-email">Your Email</label>
              <input class="lp-input" id="lp-c-email" name="email" type="email" placeholder="you@gmail.com" required>
            </div>
            <div class="lp-field">
              <label for="lp-c-msg">Message</label>
              <textarea class="lp-input lp-textarea" id="lp-c-msg" name="message" placeholder="Write your message, project idea, or collaboration request..." required></textarea>
            </div>
            <div class="lp-contact-status" id="lp-c-status"></div>
            <div class="lp-modal-actions" style="justify-content: space-between; align-items: center;">
              <a class="lp-modal-btn-secondary" id="lp-c-mailto" href="mailto:${TARGET_EMAIL}?subject=Hello%20Lokprasad">Open in Gmail ↗</a>
              <button type="submit" class="lp-modal-btn" id="lp-c-send" style="cursor:pointer;">Send Message →</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(contactBackdrop);

    const openContact = () => contactBackdrop.classList.add("is-open");
    const closeContact = () => contactBackdrop.classList.remove("is-open");

    const openContactBtn = document.getElementById("open-contact-modal");
    if (openContactBtn) {
      openContactBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openContact();
      });
    }

    contactBackdrop.querySelector("#lp-c-close").addEventListener("click", closeContact);
    contactBackdrop.addEventListener("click", (e) => {
      if (e.target === contactBackdrop) closeContact();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeContact();
    });

    const cForm = contactBackdrop.querySelector("#lp-contact-form");
    const cName = contactBackdrop.querySelector("#lp-c-name");
    const cEmail = contactBackdrop.querySelector("#lp-c-email");
    const cMsg = contactBackdrop.querySelector("#lp-c-msg");
    const cStatus = contactBackdrop.querySelector("#lp-c-status");
    const cSend = contactBackdrop.querySelector("#lp-c-send");
    const cMailto = contactBackdrop.querySelector("#lp-c-mailto");

    const updateMailto = () => {
      const subj = encodeURIComponent(`Portfolio Message from ${cName.value.trim() || "Visitor"}`);
      const body = encodeURIComponent(`Name: ${cName.value.trim()}\nEmail: ${cEmail.value.trim()}\n\n${cMsg.value.trim()}`);
      cMailto.href = `mailto:${TARGET_EMAIL}?subject=${subj}&body=${body}`;
    };
    [cName, cEmail, cMsg].forEach((el) => el.addEventListener("input", updateMailto));

    cForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = cName.value.trim();
      const email = cEmail.value.trim();
      const message = cMsg.value.trim();

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
        cStatus.className = "lp-contact-status is-err";
        cStatus.textContent = ">>> Please enter your name, a valid email, and a message.";
        return;
      }

      cSend.disabled = true;
      cSend.textContent = "Sending...";
      cStatus.className = "lp-contact-status";
      cStatus.textContent = ">>> TRANSMITTING TO GMAIL...";

      try {
        const res = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _replyto: email,
            _subject: `New Portfolio Message from ${name}`,
            _captcha: "false",
            _honey: "",
            _template: "table"
          })
        });
        const data = await res.json().catch(() => ({}));
        const srvMsg = String(data.message || "");
        if (srvMsg.toLowerCase().includes("activation") || srvMsg.toLowerCase().includes("confirm")) {
          cStatus.className = "lp-contact-status is-ok";
          cStatus.textContent = ">>> Almost ready! FormSubmit sent a 1-time activation link to loke25529@gmail.com — click it once to receive all messages.";
          showToast("CHECK GMAIL TO ACTIVATE FORM");
        } else if (res.ok && (data.success === "true" || data.success === true)) {
          cStatus.className = "lp-contact-status is-ok";
          cStatus.textContent = ">>> MESSAGE SENT! Delivered to loke25529@gmail.com.";
          showToast("MESSAGE SENT TO GMAIL!");
          playTone("coin");
          cForm.reset();
          updateMailto();
        } else {
          throw new Error(srvMsg || "Delivery failed");
        }
      } catch (err) {
        cStatus.className = "lp-contact-status is-err";
        cStatus.textContent = ">>> Couldn’t send automatically — click 'Open in Gmail ↗' to send directly.";
      } finally {
        cSend.disabled = false;
        cSend.textContent = "Send Message →";
      }
    });

    /* 20. Full-Screen Box-Free Indian-Language Welcome Intro + Hero Greeting */
    const INDIAN_GREETINGS = [
      { word: "ನಮಸ್ಕಾರ", lang: "KANNADA" },
      { word: "Hello", lang: "ENGLISH" },
      { word: "नमस्ते", lang: "HINDI" },
      { word: "வணக்கம்", lang: "TAMIL" },
      { word: "నమస్కారం", lang: "TELUGU" },
      { word: "നമസ്കാരം", lang: "MALAYALAM" },
      { word: "নমস্কার", lang: "BENGALI" },
      { word: "નમસ્તે", lang: "GUJARATI" },
      { word: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", lang: "PUNJABI" },
      { word: "नमस्कार", lang: "MARATHI" }
    ];

    if (!REDUCED) {
      const splash = document.createElement("div");
      splash.id = "lp-intro-splash";
      splash.innerHTML = `
        <div id="lp-intro-word">ನಮಸ್ಕಾರ</div>
        <div id="lp-intro-lang">KANNADA</div>
        <div id="lp-intro-skip">[ Click or press any key to skip ]</div>
      `;
      document.body.appendChild(splash);

      const sWord = splash.querySelector("#lp-intro-word");
      const sLang = splash.querySelector("#lp-intro-lang");
      let sIdx = 0;
      let closed = false;

      const dismissSplash = () => {
        if (closed) return;
        closed = true;
        clearInterval(sTimer);
        splash.classList.add("is-leaving");
        setTimeout(() => splash.remove(), 700);
      };

      const sTimer = setInterval(() => {
        sIdx++;
        if (sIdx >= 6) {
          dismissSplash();
          return;
        }
        sWord.classList.add("is-swapping");
        setTimeout(() => {
          sWord.textContent = INDIAN_GREETINGS[sIdx].word;
          sLang.textContent = INDIAN_GREETINGS[sIdx].lang;
          sWord.classList.remove("is-swapping");
        }, 160);
      }, 480);

      splash.addEventListener("click", dismissSplash);
      document.addEventListener("keydown", dismissSplash, { once: true });
    }

    // Subtle Box-Free Rotating Indian-Language Greeting beside // VERSION 2.0.24
    const heroTag = document.querySelector(".hero-tag");
    if (heroTag) {
      const hiBadge = document.createElement("span");
      hiBadge.id = "lp-hi-badge";
      hiBadge.innerHTML = `<span class="lp-hi-word">ನಮಸ್ಕಾರ</span><span class="lp-hi-lang">KANNADA</span>`;
      heroTag.insertAdjacentElement("afterend", hiBadge);

      const hiWord = hiBadge.querySelector(".lp-hi-word");
      const hiLang = hiBadge.querySelector(".lp-hi-lang");
      let hiIdx = 0;

      if (!REDUCED) {
        setInterval(() => {
          hiBadge.classList.add("is-fading");
          setTimeout(() => {
            hiIdx = (hiIdx + 1) % INDIAN_GREETINGS.length;
            hiWord.textContent = INDIAN_GREETINGS[hiIdx].word;
            hiLang.textContent = INDIAN_GREETINGS[hiIdx].lang;
            hiBadge.classList.remove("is-fading");
          }, 320);
        }, 2200);
      }
    }

    /* 21. Save Portfolio PDF button */
    const printBtn = document.getElementById("lp-print-resume");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        showToast("OPENING PRINT / SAVE AS PDF...");
        setTimeout(() => window.print(), 250);
      });
    }

    /* 22. Tilt hover on Skills & Certification cards + Click Toast */
    document.querySelectorAll(".lp-info-card, .lp-cert-card").forEach((card) => {
      if (!REDUCED) {
        card.addEventListener("mousemove", (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(800px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-3px)`;
        });
        card.addEventListener("mouseleave", () => {
          card.style.transform = "";
        });
      }
    });

    document.querySelectorAll(".lp-cert-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const title = card.querySelector("h3")?.textContent || "Credential";
        showToast(`OPENING ${title.toUpperCase()}...`);
        const link = card.querySelector("a.lp-cert-link");
        if (link) window.open(link.href, "_blank", "noopener");
      });
    });

    /* 23. Choreographed Companion using all 9 real extracted video frames */
    const FRAMES = {
      hi1: "assets/chibi/hi_1.png?v=5.0",
      hi2: "assets/chibi/hi_2.png?v=5.0",
      walk1: "assets/chibi/walk_1.png?v=5.0",
      walk2: "assets/chibi/walk_2.png?v=5.0",
      walk3: "assets/chibi/walk_3.png?v=5.0",
      walk4: "assets/chibi/walk_4.png?v=5.0",
      end1: "assets/chibi/end_1.png?v=5.0",
      end2: "assets/chibi/end_2.png?v=5.0",
      end3: "assets/chibi/end_3.png?v=5.0"
    };
    const WALK_CYCLE = ["walk1", "walk2", "walk3", "walk4"];

    // Preload all frames so transitions are instant and flicker-free
    Object.values(FRAMES).forEach((src) => {
      const pre = new Image();
      pre.src = src;
    });

    const comp = document.createElement("div");
    comp.id = "lp-companion";
    comp.innerHTML = `
      <div id="lp-bot-bubble" class="is-hidden" role="status" aria-live="polite">Hi!</div>
      <div id="lp-bot-sprite" title="LP-Buddy: Click to jump!">
        <div id="lp-bot-shadow"></div>
        <img id="lp-bot-img" src="${FRAMES.hi2}" alt="LP-Buddy desktop companion" draggable="false" />
      </div>
    `;
    document.body.appendChild(comp);

    const botBubble = comp.querySelector("#lp-bot-bubble");
    const botSprite = comp.querySelector("#lp-bot-sprite");
    const botImg = comp.querySelector("#lp-bot-img");

    const setFrame = (key) => {
      if (FRAMES[key] && botImg.getAttribute("src") !== FRAMES[key]) {
        botImg.setAttribute("src", FRAMES[key]);
      }
    };
    const setFacing = (dir) => botSprite.style.setProperty("--face", String(dir));
    const jumpHappy = () => {
      botSprite.classList.remove("is-happy");
      void botSprite.offsetWidth;
      botSprite.classList.add("is-happy");
      setTimeout(() => botSprite.classList.remove("is-happy"), 560);
    };

    let walkActive = false;
    let footerWalkPlayed = false;
    let walkRaf = null;
    let frameTimer = null;
    let seqTimers = [];

    const clearSeqTimers = () => {
      seqTimers.forEach((t) => clearTimeout(t));
      seqTimers = [];
    };
    const later = (fn, ms) => {
      const id = setTimeout(fn, ms);
      seqTimers.push(id);
      return id;
    };

    botSprite.addEventListener("click", () => {
      jumpHappy();
      playTone("jump");
      if (!walkActive && footerWalkPlayed) {
        setFrame("end3");
        setTimeout(() => {
          if (!walkActive && footerWalkPlayed) setFrame("end2");
        }, 700);
      }
    });

    // Scene 1: Enter website -> pop out waving "Hi!" (built-in bubble), then smoothly vanish
    const runIntroPopOut = () => {
      if (walkActive) return;
      clearInterval(frameTimer);
      clearSeqTimers();
      botBubble.classList.add("is-hidden");
      comp.classList.remove("is-right-edge", "is-vanishing");
      comp.style.transition = "opacity 420ms ease, transform 520ms cubic-bezier(0.22, 1, 0.36, 1)";
      comp.style.left = "20px";
      setFacing(1);
      botSprite.classList.remove("is-walking");
      setFrame("hi1");

      requestAnimationFrame(() => {
        comp.classList.add("is-visible");
        jumpHappy();
      });

      // Switch to crisp front wave with built-in "Hi!" speech bubble
      later(() => {
        if (walkActive) return;
        setFrame("hi2");
      }, 340);

      // Hold "Hi!" so the visitor sees it clearly, then disappear cleanly
      later(() => {
        if (walkActive) return;
        comp.classList.remove("is-visible");
        comp.classList.add("is-vanishing");
      }, 3200);
    };

    later(runIntroPopOut, REDUCED ? 400 : 3400);

    // Scene 2: End-of-page scroll walk (left-down corner -> right-down corner) + Scene 3: "The End!" finale
    const startFooterWalk = () => {
      if (walkActive) return;
      walkActive = true;
      cancelAnimationFrame(walkRaf);
      clearInterval(frameTimer);
      clearSeqTimers();

      const startX = -150;
      const endX = Math.max(12, window.innerWidth - 178);
      let x = startX;
      let lastT = performance.now();
      let walkIdx = 0;

      botBubble.classList.add("is-hidden");
      comp.classList.remove("is-vanishing", "is-right-edge");
      comp.style.transition = "opacity 300ms ease, transform 360ms ease";
      comp.style.left = `${x}px`;
      setFacing(1);
      setFrame(WALK_CYCLE[0]);
      comp.classList.add("is-visible");
      botSprite.classList.add("is-walking");

      // Smooth real 4-frame stride cycle from the uploaded video
      frameTimer = setInterval(() => {
        walkIdx = (walkIdx + 1) % WALK_CYCLE.length;
        setFrame(WALK_CYCLE[walkIdx]);
      }, 145);

      const step = (now) => {
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        const speed = Math.max(150, (endX - startX) / 4.8);
        x += speed * dt;

        comp.classList.toggle("is-right-edge", x > window.innerWidth - 260);

        if (x >= endX) {
          clearInterval(frameTimer);
          comp.style.left = `${endX}px`;
          botSprite.classList.remove("is-walking");
          setFrame("end1");
          jumpHappy();
          walkActive = false;

          // Pose sequence: peace sign -> "The End!" bubble -> playful wink -> settle on "The End!"
          later(() => {
            if (!walkActive && footerWalkPlayed) setFrame("end2");
          }, 420);
          later(() => {
            if (!walkActive && footerWalkPlayed) setFrame("end3");
          }, 3000);
          later(() => {
            if (!walkActive && footerWalkPlayed) setFrame("end2");
          }, 3750);
          return;
        }

        comp.style.left = `${x.toFixed(1)}px`;
        walkRaf = requestAnimationFrame(step);
      };

      walkRaf = requestAnimationFrame(step);
    };

    const footerEl = document.querySelector("footer#contact");
    if (footerEl) {
      const footerIO = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting && !footerWalkPlayed) {
            footerWalkPlayed = true;
            startFooterWalk();
          } else if (!en.isIntersecting && footerWalkPlayed && window.scrollY < document.documentElement.scrollHeight * 0.45) {
            footerWalkPlayed = false;
            if (!walkActive) {
              clearInterval(frameTimer);
              clearSeqTimers();
              comp.classList.remove("is-visible");
              comp.classList.add("is-vanishing");
              botBubble.classList.add("is-hidden");
            }
          }
        });
      }, { threshold: 0.2 });
      footerIO.observe(footerEl);
    }
  });
})();
