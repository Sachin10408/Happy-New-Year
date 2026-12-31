// js/app.js — Command Hub 2027 (Happy-New-Year)

import {
  PLAYERS,
  RIDES,
  VIP_PLAYERS,
  VIP_GUESTS,
  BROTHER_BONUS_WISH,
  CREDITS_DATA,
  STADIUM_REVEAL
} from "./data.js";

const STORAGE_KEY = "command_hub_2027_state_v1";
const TOTAL_STEPS = 12; // 10 core slides + Brother Bonus + End Card

const defaultState = {
  step: 1,
  visitorName: "",
  playerId: PLAYERS[0].id,
  vaultUnlocked: false,
  rideId: RIDES[4].id, // Rolls Royce default
  rideLaunched: false,
  stadiumStage: 0,
  packRipped: false,
  stampIndex: 0, // 0..4 => #5 down to #1, then 5 => album
  songIndex: 0,
  muted: false
};

let state = loadState();
let audioCtx = null;
let musicPlaying = false;

const deckEl = document.getElementById("deck");
const progressEl = document.getElementById("progress-fill");
const btnBack = document.getElementById("btn-back");
const btnSavePng = document.getElementById("btn-save-png");
const btnMusic = document.getElementById("btn-music");
const btnNextSong = document.getElementById("btn-next-song");
const btnMute = document.getElementById("btn-mute");

const SONGS = ["Heartful", "Party Vibes", "DJ"];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted tabs
  }
}

function getPlayer() {
  return PLAYERS.find((p) => p.id === state.playerId) || PLAYERS[0];
}

function getRide() {
  return RIDES.find((r) => r.id === state.rideId) || RIDES[0];
}

function isVipGuest() {
  return VIP_GUESTS.has(state.visitorName.trim().toLowerCase());
}

function isVipPlayer(player) {
  return VIP_PLAYERS.has(player.name);
}

function getVipClass(player) {
  if (isVipGuest()) return "vip-rose";
  if (isVipPlayer(player)) return "vip-gold";
  return "";
}

function setStep(nextStep) {
  state.step = Math.max(1, Math.min(TOTAL_STEPS, nextStep));
  saveState();
  render();
}

function preloadImages(urls = []) {
  urls.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

function attachImageFallback(root) {
  root.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        const list = (img.dataset.fallback || "").split("|").filter(Boolean);
        const next = list.shift();
        if (next) {
          img.dataset.fallback = list.join("|");
          img.src = next;
        } else {
          img.style.display = "none";
        }
      },
      { once: true }
    );
  });
}

function renderLivingBackdrop() {
  const host = document.getElementById("living-backdrop");
  if (!host || host.dataset.ready) return;
  host.dataset.ready = "1";

  const glyphs = ["🌸", "🎈", "✨", "🌼", "🎆"];
  for (let i = 0; i < 14; i++) {
    const el = document.createElement("span");
    el.textContent = glyphs[i % glyphs.length];
    el.style.cssText = `
      position:absolute;
      left:${(i * 7.3) % 100}%;
      top:${(i * 11) % 100}%;
      font-size:${14 + (i % 3) * 6}px;
      opacity:0.22;
      filter:blur(${i % 4 === 0 ? 1 : 0}px);
    `;
    host.appendChild(el);
  }
}

function syncChrome() {
  const pct = (state.step / TOTAL_STEPS) * 100;
  progressEl.style.width = `${pct}%`;
  btnBack.disabled = state.step === 1;
  btnMusic.textContent = musicPlaying ? `Playing: ${SONGS[state.songIndex]}` : "Play Music";
  btnMute.textContent = state.muted ? "🔇" : "🔊";
}

function render() {
  renderLivingBackdrop();
  syncChrome();

  const player = getPlayer();
  const ride = getRide();
  const vipClass = getVipClass(player);
  const guestVip = isVipGuest();
  const playerVip = isVipPlayer(player);

  preloadImages([...player.portraits, ...player.manifestations, ...ride.images]);

  let html = "";

  switch (state.step) {
    case 1:
      html = `
        <section class="slide-card ${vipClass}">
          <div>
            <div class="eyebrow">Command Hub 2027 · Keepsake Edition</div>
            <h1 class="slide-title">Step Into 2027</h1>
            <p class="slide-sub">
              ${guestVip ? `VIP Guest Pass active for <strong>${escapeHtml(state.visitorName)}</strong>.` : "An editorial, player-first New Year keepsake built for unhurried moments."}
            </p>
          </div>
          <div>
            <label for="visitor-input" class="eyebrow" style="display:block;margin-bottom:8px;">Your Name</label>
            <input id="visitor-input" class="text-input" type="text" placeholder="Enter your name (e.g., Nidhi, Madhuri, or your name)" value="${escapeHtml(state.visitorName)}" />
          </div>
          <div class="btn-row">
            <button id="btn-start" class="btn-primary" type="button">Unbox 2027 →</button>
          </div>
        </section>
      `;
      break;

    case 2:
      html = `
        <section class="slide-card ${vipClass}">
          <div>
            <div class="eyebrow">Identity & VIP Check</div>
            <h2 class="slide-title">Welcome, ${escapeHtml(state.visitorName || "Friend")}</h2>
            <p class="slide-sub">
              ${guestVip
                ? "Rose-gold Guest VIP tier unlocked across your vault, stamps, and keepsake cards."
                : "Your seeded 2027 deck is ready. Next up: choose one of the 17 players."}
            </p>
          </div>
          <div class="btn-row">
            <button class="btn-primary" data-next="3">Choose Player →</button>
          </div>
        </section>
      `;
      break;

    case 3:
      html = `
        <section class="slide-card ${vipClass}">
          <div>
            <div class="eyebrow">Slide 3 · 17-Player Roster</div>
            <h2 class="slide-title">Pick Your Player</h2>
            <p class="slide-sub">Select a portrait to unlock their vault, note, manifestation visual, and 5 unique stamps.</p>
          </div>
          <div class="player-grid">
            ${PLAYERS.map((p) => {
              const firstPortrait = p.portraits[0] || "";
              const fallbacks = p.portraits.slice(1).join("|");
              const active = p.id === state.playerId ? "selected" : "";
              return `
                <button type="button" class="player-tile ${active}" data-pick-player="${p.id}">
                  <img src="${firstPortrait}" data-fallback="${fallbacks}" alt="${escapeHtml(p.name)}" loading="lazy" />
                  <span class="player-tile-name">${escapeHtml(p.name)}</span>
                </button>
              `;
            }).join("")}
          </div>
          <div class="btn-row">
            <button class="btn-primary" data-next="4">Open Heart Vault →</button>
          </div>
        </section>
      `;
      break;

    case 4:
      html = `
        <section class="slide-card vault-theme ${vipClass}">
          <div>
            <div class="eyebrow">Slide 4 · Heart Keepsake Vault ${playerVip ? "· Inner Circle" : ""}</div>
            <h2 class="slide-title">${escapeHtml(player.name)}</h2>
          </div>
          ${
            !state.vaultUnlocked
              ? `
                <div style="text-align:center;padding:24px 0;">
                  <p class="slide-sub" style="margin-bottom:18px;">Latch sealed. Tap to unlatch, lift the lid, and reveal the keepsake letter.</p>
                  <button id="btn-unlock-vault" class="btn-primary" type="button">🔓 Unlock Vault</button>
                </div>
              `
              : `
                <div style="display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center;">
                  <img class="vault-hero-img" src="${player.portraits[0]}" data-fallback="${player.portraits.slice(1).join("|")}" alt="${escapeHtml(player.name)}" />
                  <p class="slide-sub">${escapeHtml(player.vaultLetter)}</p>
                </div>
              `
          }
          <div class="btn-row">
            <button class="btn-primary" data-next="5">Read Fan Note →</button>
          </div>
        </section>
      `;
      break;

    case 5:
      html = `
        <section class="slide-card ${vipClass}">
          <div>
            <div class="eyebrow">Slide 5 · Fan Note</div>
            <h2 class="slide-title">${escapeHtml(player.name)}</h2>
            <p class="slide-sub" style="margin-top:12px;font-size:1.06rem;">${escapeHtml(player.fanNote)}</p>
          </div>
          <div class="btn-row">
            <button class="btn-primary" data-next="6">Choose Your Ride →</button>
          </div>
        </section>
      `;
      break;

    case 6:
      html = `
        <section class="slide-card ${ride.themeClass} ${vipClass}">
          <div>
            <div class="eyebrow">Slide 6 · Ride Dispatch</div>
            <h2 class="slide-title">${escapeHtml(ride.name)}</h2>
            <p class="slide-sub">${escapeHtml(ride.tagline)}</p>
          </div>
          <div class="btn-row">
            ${RIDES.map(
              (r) => `<button type="button" class="pill-btn ${r.id === ride.id ? "pill-accent" : ""}" data-pick-ride="${r.id}">${escapeHtml(r.name)}</button>`
            ).join("")}
          </div>
          <div class="ride-hero">
            <img src="${ride.images[0]}" data-fallback="${ride.images.slice(1).join("|")}" alt="${escapeHtml(ride.name)}" />
          </div>
          <div class="btn-row">
            <button id="btn-launch-ride" class="btn-primary" type="button">
              ${state.rideLaunched ? "Launched into 2027 ✓" : "Launch Ride →"}
            </button>
            <button class="btn-secondary" data-next="7">Stadium Reveal →</button>
          </div>
        </section>
      `;
      break;

    case 7:
      html = `
        <section class="slide-card ${vipClass}">
          <div>
            <div class="eyebrow">Slide 7 · Manifesting Moment</div>
            <h2 class="slide-title">${escapeHtml(player.manifestTitle)}</h2>
            <p class="slide-sub">${escapeHtml(player.manifestCaption)}</p>
          </div>
          <div class="manifest-frame">
            <img src="${player.manifestations[0]}" data-fallback="${player.manifestations.slice(1).join("|")}|${STADIUM_REVEAL.pavilion}" alt="${escapeHtml(player.name)} manifesting moment" />
          </div>
          <div class="btn-row">
            <button class="btn-primary" data-next="8">2027 Fortunes →</button>
          </div>
        </section>
      `;
      break;

    case 8:
      html = `
        <section class="slide-card ${vipClass}">
          <div>
            <div class="eyebrow">Slide 8 · 2027 Fortune</div>
            <h2 class="slide-title">Calm Chase, Big Finish</h2>
            <p class="slide-sub">
              ${escapeHtml(state.visitorName || "You")}, your 2027 fortune favors quiet preparation over loud promises—especially when paired with ${escapeHtml(player.name)}.
            </p>
          </div>
          <div class="btn-row">
            <button class="btn-primary" data-next="9">Crowd Poll →</button>
          </div>
        </section>
      `;
      break;

    case 9:
      html = `
        <section class="slide-card ${vipClass}">
          <div>
            <div class="eyebrow">Slide 9 · Keepsake Check</div>
            <h2 class="slide-title">Ready for the Foil Pack?</h2>
            <p class="slide-sub">Next up: rip open ${escapeHtml(player.name)}’s holographic stamp pack and reveal all 5 unique stamps one by one.</p>
          </div>
          <div class="btn-row">
            <button class="btn-primary" data-next="10">Open Stamp Pack →</button>
          </div>
        </section>
      `;
      break;

    case 10:
      html = renderStampSlide(player, vipClass);
      break;

    case 11:
      html = `
        <section class="slide-card ${vipClass}">
          <div>
            <div class="eyebrow">${escapeHtml(BROTHER_BONUS_WISH.badge)}</div>
            <h2 class="slide-title">${escapeHtml(BROTHER_BONUS_WISH.title)}</h2>
            <p class="slide-sub" style="margin-top:14px;font-size:1.05rem;">${escapeHtml(BROTHER_BONUS_WISH.message)}</p>
          </div>
          <div class="eyebrow">— ${escapeHtml(BROTHER_BONUS_WISH.from)}</div>
          <div class="btn-row">
            <button class="btn-primary" data-next="12">Final Credits →</button>
          </div>
        </section>
      `;
      break;

    case 12:
    default:
      html = `
        <section class="slide-card end-card-daisy ${vipClass}">
          <div>
            <div class="eyebrow">${escapeHtml(CREDITS_DATA.watermark)}</div>
            <h2 class="slide-title">${escapeHtml(CREDITS_DATA.headline)}</h2>
            <p class="slide-sub">${escapeHtml(CREDITS_DATA.thanks)}</p>
          </div>
          <div style="display:flex;justify-content:center;">
            <img class="credits-portrait" src="${CREDITS_DATA.heroPortrait}" alt="KL Rahul keepsake portrait" />
          </div>
          <div class="btn-row">
            <button class="btn-primary" data-next="1">Start Over</button>
            <button class="btn-secondary" data-next="10">View Stamp Album</button>
          </div>
        </section>
      `;
      break;
  }

  deckEl.innerHTML = html;
  attachImageFallback(deckEl);
  bindSlideEvents();
}

function renderStampSlide(player, vipClass) {
  const stamps = player.stamps || [];
  const remaining = stamps.length - state.stampIndex;

  if (!state.packRipped) {
    return `
      <section class="slide-card stamp-pack-shell ${vipClass}">
        <div>
          <div class="eyebrow">Slide 10 · Holographic Stamp Pack</div>
          <h2 class="slide-title">${escapeHtml(player.name)} Edition</h2>
          <p class="slide-sub">Tap the foil pack to rip the top seal.</p>
        </div>
        <div class="foil-pack" id="foil-pack" style="background:${player.foilGradient};">
          <div class="foil-tear-strip"></div>
          <div class="eyebrow" style="color:#111;">5 Unique Stamps</div>
          <div style="font-size:1.5rem;font-weight:900;margin-top:6px;">${escapeHtml(player.name)}</div>
          <p style="font-size:0.85rem;margin-top:8px;">Tap to Rip Seal</p>
        </div>
      </section>
    `;
  }

  if (state.stampIndex < stamps.length) {
    const stamp = stamps[state.stampIndex];
    return `
      <section class="slide-card stamp-pack-shell ${vipClass}">
        <div>
          <div class="eyebrow">Stamp ${state.stampIndex + 1} of ${stamps.length} · ${remaining} left</div>
          <h2 class="slide-title">${escapeHtml(stamp.title)}</h2>
          <p class="slide-sub">Tap the stamp to advance.</p>
        </div>
        <div class="stamp-card" id="active-stamp" style="background:${stamp.bg};">
          <div class="eyebrow" style="color:#fde68a;">${escapeHtml(stamp.code)} · ${escapeHtml(stamp.theme)}</div>
          <div style="font-size:1.35rem;font-weight:800;">${escapeHtml(stamp.title)}</div>
          <p style="font-size:0.95rem;line-height:1.5;">${escapeHtml(stamp.msg)}</p>
        </div>
      </section>
    `;
  }

  return `
    <section class="slide-card stamp-pack-shell ${vipClass}">
      <div>
        <div class="eyebrow">Complete Album · ${escapeHtml(player.name)}</div>
        <h2 class="slide-title">5 Holographic Stamps</h2>
        <p class="slide-sub">Every stamp is unique to ${escapeHtml(player.name)}.</p>
      </div>
      <div class="stamp-album-grid">
        ${stamps
          .map(
            (s) => `
          <div class="stamp-mini" style="background:${s.bg};">
            <strong>${escapeHtml(s.code)}</strong>
            <span>${escapeHtml(s.title)}</span>
            <small style="opacity:0.8;">${escapeHtml(s.theme)}</small>
          </div>
        `
          )
          .join("")}
      </div>
      <div class="btn-row">
        <button id="btn-replay-pack" class="btn-secondary" type="button">Replay Pack</button>
        <button class="btn-primary" data-next="11">Brother’s Wishes →</button>
      </div>
    </section>
  `;
}

function bindSlideEvents() {
  const nameInput = document.getElementById("visitor-input");
  const startBtn = document.getElementById("btn-start");
  if (nameInput && startBtn) {
    startBtn.addEventListener("click", () => {
      state.visitorName = nameInput.value.trim();
      saveState();
      setStep(2);
    });
  }

  deckEl.querySelectorAll("[data-next]").forEach((btn) => {
    btn.addEventListener("click", () => setStep(Number(btn.dataset.next)));
  });

  deckEl.querySelectorAll("[data-pick-player]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.playerId = btn.dataset.pickPlayer;
      state.vaultUnlocked = false;
      state.packRipped = false;
      state.stampIndex = 0;
      saveState();
      render();
    });
  });

  const unlockBtn = document.getElementById("btn-unlock-vault");
  if (unlockBtn) {
    unlockBtn.addEventListener("click", () => {
      state.vaultUnlocked = true;
      saveState();
      render();
    });
  }

  deckEl.querySelectorAll("[data-pick-ride]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.rideId = btn.dataset.pickRide;
      state.rideLaunched = false;
      saveState();
      render();
    });
  });

  const launchBtn = document.getElementById("btn-launch-ride");
  if (launchBtn) {
    launchBtn.addEventListener("click", () => {
      state.rideLaunched = true;
      saveState();
      render();
    });
  }

  const foilPack = document.getElementById("foil-pack");
  if (foilPack) {
    foilPack.addEventListener("click", () => {
      foilPack.classList.add("ripped");
      setTimeout(() => {
        state.packRipped = true;
        state.stampIndex = 0;
        saveState();
        render();
      }, 360);
    });
  }

  const activeStamp = document.getElementById("active-stamp");
  if (activeStamp) {
    activeStamp.addEventListener("click", () => {
      state.stampIndex += 1;
      saveState();
      render();
    });
  }

  const replayPack = document.getElementById("btn-replay-pack");
  if (replayPack) {
    replayPack.addEventListener("click", () => {
      state.packRipped = false;
      state.stampIndex = 0;
      saveState();
      render();
    });
  }
}

function toggleMusic() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  musicPlaying = !musicPlaying;
  syncChrome();
}

function saveCardPng() {
  const player = getPlayer();
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
  grad.addColorStop(0, "#191326");
  grad.addColorStop(1, "#c86d51");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 56px system-ui, sans-serif";
  ctx.fillText("Command Hub 2027", 72, 140);

  ctx.font = "600 36px system-ui, sans-serif";
  ctx.fillText(`Player: ${player.name}`, 72, 230);
  ctx.fillText(`Slide: ${state.step} / ${TOTAL_STEPS}`, 72, 290);

  ctx.font = "500 28px system-ui, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.fillText(CREDITS_DATA.watermark, 72, canvas.height - 72);

  const link = document.createElement("a");
  link.download = `command-hub-2027-${player.id}-slide-${state.step}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

btnBack.addEventListener("click", () => setStep(state.step - 1));
btnSavePng.addEventListener("click", saveCardPng);
btnMusic.addEventListener("click", toggleMusic);
btnNextSong.addEventListener("click", () => {
    state.songIndex = (state.songIndex + 1) % SONGS.length;
  saveState();
  syncChrome();
});
btnMute.addEventListener("click", () => {
  state.muted = !state.muted;
  saveState();
  syncChrome();
});

render();
