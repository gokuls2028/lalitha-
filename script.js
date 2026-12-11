(() => {
  // =========================================================
  // 0. VISIT & MILESTONE TIMELINE TRACKER (Static-Host Friendly)
  // =========================================================
  // To track visits from OTHER people's phones/devices on GitHub Pages / Netlify / Vercel:
  // Option A (Free, zero signup): Set a secret topic name below, e.g. "lalitha-bday-gokul-9482"
  //   Then view live remote opens inside timeline.html (or https://ntfy.sh/<topic>).
  // Option B (Formspree / Google Apps Script / Discord webhook): Set webhookUrl below.
  const TRACKING_CONFIG = {
    ntfyTopic: "123",
    webhookUrl: "",
    localStorageKey: "bday_visit_timeline_v1",
  };

  function getSessionId() {
    try {
      let sid = sessionStorage.getItem("bday_session_id");
      if (!sid) {
        sid = `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
        sessionStorage.setItem("bday_session_id", sid);
      }
      return sid;
    } catch {
      return `s_${Date.now().toString(36)}`;
    }
  }

  function getDeviceLabel() {
    const mobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || "");
    return `${window.innerWidth}x${window.innerHeight} (${mobile ? "Mobile" : "Desktop"})`;
  }

  function trackVisitEvent(eventName, label, details = "") {
    const now = new Date();
    const payload = {
      sessionId: getSessionId(),
      event: eventName,
      label,
      details,
      isoTime: now.toISOString(),
      localTime: now.toLocaleString(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Local",
      device: getDeviceLabel(),
      page: window.location.pathname || "/",
    };

    try {
      const existing = JSON.parse(localStorage.getItem(TRACKING_CONFIG.localStorageKey) || "[]");
      existing.push(payload);
      if (existing.length > 250) {
        existing.splice(0, existing.length - 250);
      }
      localStorage.setItem(TRACKING_CONFIG.localStorageKey, JSON.stringify(existing));
    } catch {
      // Ignore storage errors in private mode
    }

    if (TRACKING_CONFIG.ntfyTopic) {
      try {
        fetch(`https://ntfy.sh/${encodeURIComponent(TRACKING_CONFIG.ntfyTopic)}`, {
          method: "POST",
          headers: {
            Title: label,
            Tags: "tada",
          },
          body: JSON.stringify(payload),
          keepalive: true,
        }).catch(() => {});
      } catch {
        // Ignore network errors silently
      }
    }

    if (TRACKING_CONFIG.webhookUrl) {
      try {
        fetch(TRACKING_CONFIG.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          keepalive: true,
          mode: "no-cors",
        }).catch(() => {});
      } catch {
        // Ignore network errors silently
      }
    }
  }

  // Record initial website open timestamp
  trackVisitEvent("page_opened", "Opened Website", "Landed on welcome page (1st.png)");

  // =========================================================
  // 1. HARRY POTTER FLOATING CANDLES & MAGIC SPARKLES
  // =========================================================
  const floatingCandlesContainer = document.getElementById("floatingCandles");
  if (floatingCandlesContainer) {
    const positions = [
      { left: "6%", top: "14%", dur: "4.6s" },
      { left: "14%", top: "28%", dur: "5.4s" },
      { left: "22%", top: "10%", dur: "4.2s" },
      { left: "78%", top: "12%", dur: "5.1s" },
      { left: "86%", top: "26%", dur: "4.8s" },
      { left: "92%", top: "16%", dur: "5.7s" },
      { left: "10%", top: "58%", dur: "6.0s" },
      { left: "88%", top: "54%", dur: "5.2s" },
    ];
    positions.forEach((pos, idx) => {
      const candle = document.createElement("div");
      candle.className = "bg-candle";
      candle.style.left = pos.left;
      candle.style.top = pos.top;
      candle.style.setProperty("--dur", pos.dur);
      candle.style.animationDelay = `${idx * 0.35}s`;
      floatingCandlesContainer.appendChild(candle);
    });
  }

  function initParticles(canvasId, options) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const particles = [];

    function resize() {
      const prevWidth = width;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      if (prevWidth === 0 && width > 0 && particles.length > 0) {
        for (const p of particles) {
          p.x = Math.random() * width;
          p.y = Math.random() * height;
        }
      }
    }

    function createParticle() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * options.maxRadius + 0.7,
        vx: (Math.random() - 0.5) * options.speedX,
        vy: options.speedY * (0.4 + Math.random() * 0.8),
        alpha: Math.random() * 0.65 + 0.25,
        color: options.colors[Math.floor(Math.random() * options.colors.length)],
      };
    }

    resize();
    for (let i = 0; i < options.count; i += 1) {
      particles.push(createParticle());
    }

    window.addEventListener("resize", resize);

    function tick() {
      if (width > 0 && height > 0) {
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.y > height + 10) {
            p.y = -10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(tick);
    }

    tick();
  }

  initParticles("entrySparkles", {
    count: 42,
    maxRadius: 2.1,
    speedX: 0.22,
    speedY: -0.32,
    colors: ["#f7df94", "#ffe8a3", "#ffffff"],
  });

  initParticles("hpSparkles", {
    count: 48,
    maxRadius: 2.1,
    speedX: 0.25,
    speedY: -0.35,
    colors: ["#f7df94", "#ffe8a3", "#ffffff"],
  });

  // =========================================================
  // 1B. TOP PAGE GATE (2 CHECKBOXES + 1st.png -> CAKE PAGE)
  // =========================================================
  const entryCover = document.getElementById("entryCover");
  const entryImageBtn = document.getElementById("entryImageBtn");
  const entryChecklist = document.getElementById("entryChecklist");
  const chkVolume = document.getElementById("chkVolume");
  const chkTwoMin = document.getElementById("chkTwoMin");
  const entryCheckError = document.getElementById("entryCheckError");
  const birthdayMain = document.getElementById("birthdayMain");
  let gateUnlocked = false;

  function areChecksComplete() {
    return Boolean(chkVolume && chkVolume.checked && chkTwoMin && chkTwoMin.checked);
  }

  function syncChecklistState() {
    if (!entryImageBtn) return;
    const ready = areChecksComplete();
    entryImageBtn.classList.toggle("is-locked", !ready);
    if (ready && entryCheckError) {
      entryCheckError.hidden = true;
    }
  }

  if (chkVolume) chkVolume.addEventListener("change", syncChecklistState);
  if (chkTwoMin) chkTwoMin.addEventListener("change", syncChecklistState);

  if (entryCover && entryImageBtn && birthdayMain) {
    entryImageBtn.addEventListener("click", () => {
      if (gateUnlocked) return;

      if (!areChecksComplete()) {
        if (entryCheckError) entryCheckError.hidden = false;
        if (entryChecklist) {
          entryChecklist.classList.remove("shake");
          void entryChecklist.offsetWidth;
          entryChecklist.classList.add("shake");
        }
        return;
      }

      gateUnlocked = true;
      trackVisitEvent(
        "entered_cake_page",
        "Clicked 1st.png (Entered Cake Page)",
        "Ticked both checkboxes and unlocked celebration"
      );
      playMagicTone("unlock");
      entryCover.classList.add("is-leaving");

      setTimeout(() => {
        entryCover.hidden = true;
        birthdayMain.hidden = false;
        birthdayMain.classList.add("is-entering");
        window.scrollTo({ top: 0, behavior: "instant" });
        window.dispatchEvent(new Event("resize"));
      }, 380);
    });
  }

  // =========================================================
  // 2. INTERACTIVE CAKE CUTTING, BIRTHDAY MELODY & 2-SIDE POP
  // =========================================================
  const cakeButton = document.getElementById("cakeButton");
  const stepTag = document.getElementById("stepTag");
  const instructionText = document.getElementById("instructionText");
  const wandSlash = document.getElementById("wandSlash");
  const cakeBurst = document.getElementById("cakeBurst");
  const sidePopperLeft = document.getElementById("sidePopperLeft");
  const sidePopperRight = document.getElementById("sidePopperRight");
  const sliceCelebration = document.getElementById("sliceCelebration");
  const scrollDownCue = document.getElementById("scrollDownCue");
  const replayCakeBtn = document.getElementById("replayCakeBtn");
  const videoSection = document.getElementById("video-wish");
  const wishVideoPlayer = document.getElementById("wishVideoPlayer");

  let sharedAudioCtx = null;
  let activeSongNodes = [];
  let cakeCutDone = false;
  let videoAutoStarted = false;

  function getAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === "suspended") {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  }

  function playMagicTone(type) {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes =
        type === "blow"
          ? [523.25, 659.25, 783.99]
          : [523.25, 659.25, 783.99, 1046.5];

      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type === "blow" ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.09, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.55);
      });
    } catch {
      // Audio is purely optional enhancement
    }
  }

  function stopBirthdaySong() {
    activeSongNodes.forEach(({ osc, gain }) => {
      try {
        gain.gain.cancelScheduledValues(0);
        gain.gain.setValueAtTime(0.0001, 0);
        osc.stop();
      } catch {
        // Ignore already stopped oscillators
      }
    });
    activeSongNodes = [];
  }

  function playHappyBirthdaySong() {
    try {
      stopBirthdaySong();
      const ctx = getAudioContext();
      if (!ctx) return;

      // Classic "Happy Birthday to You" melody in C major (frequencies in Hz, duration in beats)
      const melody = [
        [392.0, 0.75], [392.0, 0.25], [440.0, 1.0], [392.0, 1.0], [523.25, 1.0], [493.88, 2.0],
        [392.0, 0.75], [392.0, 0.25], [440.0, 1.0], [392.0, 1.0], [587.33, 1.0], [523.25, 2.0],
        [392.0, 0.75], [392.0, 0.25], [783.99, 1.0], [659.25, 1.0], [523.25, 1.0], [493.88, 1.0], [440.0, 1.5],
        [698.46, 0.75], [698.46, 0.25], [659.25, 1.0], [523.25, 1.0], [587.33, 1.0], [523.25, 2.5],
      ];

      const beatSec = 0.42;
      let cursor = ctx.currentTime + 0.08;

      melody.forEach(([freq, beats]) => {
        const noteDur = beats * beatSec;

        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, cursor);

        overtone.type = "sine";
        overtone.frequency.setValueAtTime(freq * 2, cursor);

        const overtoneGain = ctx.createGain();
        overtoneGain.gain.setValueAtTime(0.035, cursor);

        gain.gain.setValueAtTime(0.001, cursor);
        gain.gain.linearRampToValueAtTime(0.16, cursor + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.002, cursor + noteDur * 0.94);

        osc.connect(gain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(gain);
        gain.connect(ctx.destination);

        osc.start(cursor);
        overtone.start(cursor);
        osc.stop(cursor + noteDur);
        overtone.stop(cursor + noteDur);

        activeSongNodes.push({ osc, gain });
        activeSongNodes.push({ osc: overtone, gain: overtoneGain });
        cursor += noteDur;
      });
    } catch {
      // Ignore audio errors
    }
  }

  function spawnCakeBurst() {
    if (!cakeBurst) return;
    cakeBurst.innerHTML = "";
    const colors = ["#f7df94", "#e5be53", "#ff4d6d", "#ffffff", "#b51724"];
    for (let i = 0; i < 34; i += 1) {
      const spark = document.createElement("span");
      spark.className = "burst-spark";
      const angle = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.3;
      const dist = 70 + Math.random() * 130;
      spark.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      spark.style.setProperty("--ty", `${Math.sin(angle) * dist - 25}px`);
      spark.style.setProperty("--rot", `${Math.round(Math.random() * 360)}deg`);
      spark.style.backgroundColor = colors[i % colors.length];
      cakeBurst.appendChild(spark);
    }
  }

  function spawnSidePopper(container, direction) {
    if (!container) return;
    container.innerHTML = "";
    const colors = ["#f7df94", "#ff2a3c", "#22f58a", "#38bdf8", "#ffffff", "#e5be53"];
    for (let i = 0; i < 42; i += 1) {
      const piece = document.createElement("span");
      piece.className = "popper-confetti";
      const horizontal = (140 + Math.random() * 380) * direction;
      const vertical = -(170 + Math.random() * 320);
      piece.style.setProperty("--tx", `${Math.round(horizontal)}px`);
      piece.style.setProperty("--ty", `${Math.round(vertical)}px`);
      piece.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 720)}deg`);
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = `${(Math.random() * 0.16).toFixed(2)}s`;
      container.appendChild(piece);
    }
  }

  function spawnTwoSidePoppers() {
    spawnSidePopper(sidePopperLeft, 1);
    spawnSidePopper(sidePopperRight, -1);
  }

  function setCakeState(nextState) {
    if (!cakeButton) return;
    cakeButton.dataset.state = nextState;

    if (nextState === "lit") {
      stepTag.textContent = "Step 1 of 2";
      instructionText.textContent =
        "Make a wish & click the cake to blow out the glowing candles";
      cakeButton.setAttribute(
        "aria-label",
        "Birthday cake with glowing candles. Click to blow out the candles."
      );
      if (sliceCelebration) sliceCelebration.hidden = true;
      if (scrollDownCue) scrollDownCue.hidden = true;
      if (videoSection) videoSection.hidden = true;
      if (wandSlash) wandSlash.classList.remove("active");
      if (cakeBurst) cakeBurst.innerHTML = "";
      if (sidePopperLeft) sidePopperLeft.innerHTML = "";
      if (sidePopperRight) sidePopperRight.innerHTML = "";
      cakeCutDone = false;
      videoAutoStarted = false;
      if (wishVideoPlayer) {
        wishVideoPlayer.pause();
        wishVideoPlayer.currentTime = 0;
      }
      stopBirthdaySong();
    } else if (nextState === "blown") {
      stepTag.textContent = "Step 2 of 2";
      instructionText.textContent =
        "Candles are out! Wish locked in — click the cake again to cut & reveal your slice!";
      cakeButton.setAttribute(
        "aria-label",
        "Candles are out. Click the cake again to cut a birthday slice."
      );
      playMagicTone("blow");
    } else if (nextState === "cut") {
      cakeCutDone = true;
      stepTag.textContent = "Celebration!";
      instructionText.textContent =
        "Your enchanted cake is cut and your birthday slice is served!";
      cakeButton.setAttribute(
        "aria-label",
        "Birthday cake cut with a slice served on a golden plate."
      );
      if (wandSlash) {
        wandSlash.classList.remove("active");
        void wandSlash.offsetWidth;
        wandSlash.classList.add("active");
      }
      spawnCakeBurst();
      spawnTwoSidePoppers();
      playHappyBirthdaySong();
      if (sliceCelebration) sliceCelebration.hidden = false;
      if (scrollDownCue) scrollDownCue.hidden = false;
      if (videoSection) videoSection.hidden = false;
    }
  }

  if (cakeButton) {
    cakeButton.addEventListener("click", () => {
      const current = cakeButton.dataset.state || "lit";
      if (current === "lit") {
        setCakeState("blown");
      } else if (current === "blown") {
        setCakeState("cut");
      }
    });
  }

  if (replayCakeBtn) {
    replayCakeBtn.addEventListener("click", () => {
      setCakeState("lit");
    });
  }

  // =========================================================
  // 3. GREEN & BLACK VIDEO AUTOPLAY & DIAGONAL OWL -> Lette.png
  // =========================================================
  const unmuteBtn = document.getElementById("unmuteBtn");
  const owlFlyer = document.getElementById("owlFlyer");
  const letterModal = document.getElementById("letterModal");
  const letterBackdrop = document.getElementById("letterBackdrop");
  const closeLetterBtn = document.getElementById("closeLetterBtn");

  let owlDeliveredLetter = false;
  let videoPlayLogged = false;

  function openLetterModal(source = "manual") {
    if (!letterModal) return;
    if (!owlDeliveredLetter) {
      const reason =
        source === "owl_click"
          ? "Clicked flying owl mid-flight"
          : source === "owl_auto"
          ? "Opened automatically when owl reached bottom-right"
          : "Opened letter modal";
      trackVisitEvent("letter_opened", "Opened Birthday Letter (Lette.png)", reason);
    }
    owlDeliveredLetter = true;
    if (owlFlyer) {
      owlFlyer.classList.remove("flying");
      owlFlyer.hidden = true;
    }
    letterModal.hidden = false;
  }

  function closeLetterModal() {
    if (!letterModal) return;
    letterModal.hidden = true;
  }

  function attemptAutoPlay() {
    if (!wishVideoPlayer || !cakeCutDone) return;
    stopBirthdaySong();
    const playPromise = wishVideoPlayer.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Fall back to muted autoplay so the video always starts automatically
        wishVideoPlayer.muted = true;
        if (unmuteBtn) unmuteBtn.hidden = false;
        wishVideoPlayer.play().catch(() => {});
      });
    }
  }

  function launchOwlFlight() {
    if (!owlFlyer) return;
    owlDeliveredLetter = false;
    owlFlyer.hidden = false;
    owlFlyer.classList.remove("flying");
    void owlFlyer.offsetWidth;
    owlFlyer.classList.add("flying");
    playMagicTone("blow");
  }

  if (owlFlyer) {
    owlFlyer.addEventListener("click", () => {
      if (!owlDeliveredLetter) {
        openLetterModal("owl_click");
      }
    });

    owlFlyer.addEventListener("animationend", (event) => {
      if (event.animationName === "owlDiagonalFlight" && !owlDeliveredLetter) {
        openLetterModal("owl_auto");
      }
    });
  }

  if (closeLetterBtn) closeLetterBtn.addEventListener("click", closeLetterModal);
  if (letterBackdrop) letterBackdrop.addEventListener("click", closeLetterModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && letterModal && !letterModal.hidden) {
      closeLetterModal();
    }
  });

  if (wishVideoPlayer) {
    if (unmuteBtn) {
      unmuteBtn.addEventListener("click", () => {
        wishVideoPlayer.muted = false;
        unmuteBtn.hidden = true;
        wishVideoPlayer.play().catch(() => {});
      });
    }

    wishVideoPlayer.addEventListener("play", () => {
      stopBirthdaySong();
      if (!videoPlayLogged) {
        videoPlayLogged = true;
        trackVisitEvent("video_started", "Video Started Playing", "video1.mp4 began playback");
      }
    });

    wishVideoPlayer.addEventListener("volumechange", () => {
      if (!wishVideoPlayer.muted && unmuteBtn) {
        unmuteBtn.hidden = true;
      }
    });

    wishVideoPlayer.addEventListener("ended", () => {
      trackVisitEvent("video_ended", "Video Finished Playing", "video1.mp4 ended; owl launched");
      launchOwlFlight();
    });

    if (scrollDownCue) {
      scrollDownCue.addEventListener("click", () => {
        if (!cakeCutDone) return;
        videoAutoStarted = true;
        attemptAutoPlay();
      });
    }

    if (videoSection && "IntersectionObserver" in window) {
      const videoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (
              cakeCutDone &&
              entry.isIntersecting &&
              !videoAutoStarted &&
              wishVideoPlayer.paused
            ) {
              videoAutoStarted = true;
              attemptAutoPlay();
            }
          });
        },
        { threshold: 0.35 }
      );
      videoObserver.observe(videoSection);
    }
  }

  // =========================================================
  // 4. PHOTO SIDEBOARD NEXT TO VIDEO
  // =========================================================
  const sideboardSlides = Array.from(document.querySelectorAll("#sideboardSlides .sideboard-slide"));
  const sideboardDots = Array.from(document.querySelectorAll("#sideboardDots .sideboard-dot"));
  const sideboardPrev = document.getElementById("sideboardPrev");
  const sideboardNext = document.getElementById("sideboardNext");
  let activeSlideIndex = 0;

  function showSideboardSlide(index) {
    if (sideboardSlides.length === 0) return;
    activeSlideIndex = (index + sideboardSlides.length) % sideboardSlides.length;
    sideboardSlides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === activeSlideIndex);
    });
    sideboardDots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === activeSlideIndex);
    });
  }

  if (sideboardPrev) {
    sideboardPrev.addEventListener("click", () => {
      showSideboardSlide(activeSlideIndex - 1);
    });
  }

  if (sideboardNext) {
    sideboardNext.addEventListener("click", () => {
      showSideboardSlide(activeSlideIndex + 1);
    });
  }

  sideboardDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.index || 0);
      showSideboardSlide(idx);
    });
  });

  if (sideboardSlides.length > 1) {
    setInterval(() => {
      if (cakeCutDone) {
        showSideboardSlide(activeSlideIndex + 1);
      }
    }, 1000);
  }
})();
