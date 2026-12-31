import {
  CREDITS_DATA,
  PLAYERS_DATA,
  MANIFESTATIONS_DATA,
  RIDES_DATA,
  STADIUM_DATA,
} from "./data.js";

const STORAGE_KEY = "happy_new_year_2027_state_v1";

const deckEl = document.getElementById("deck");
const progressEl = document.getElementById("progress-fill");
const btnBack = document.getElementById("btn-back");
const btnSavePng = document.getElementById("btn-save-png");
const btnMusic = document.getElementById("btn-music");
const btnNextSong = document.getElementById("btn-next-song");

const TRACKS = [
  { title: "New Year Pulse", freq: 261.63 },
  { title: "Stadium Lights", freq: 329.63 },
  { title: "Golden Chase", freq: 392.0 },
];

const slides = buildSlides();

const defaultState = {
  slideIndex: 0,
  selectedPlayerId: PLAYERS_DATA[0]?.id || "",
  selectedRideId: RIDES_DATA[0]?.id || "",
  manifestIndex: 0,
  stadiumIndex: 0,
  songIndex: 0,
  musicPlaying: false,
};

let state = loadState();
let audioCtx = null;
let musicTimer = null;

function buildSlides() {
  return [
    { id: "credits", label: "Credits" },
    { id: "players", label: "Players" },
    { id: "manifestations", label: "Manifestations" },
    { id: "rides", label: "Rides" },
    { id: "stadium", label: "Stadium" },
  ];
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return {
      ...defaultState,
      ...parsed,
      slideIndex: clamp(Number(parsed.slideIndex) || 0, 0, slides.length - 1),
      manifestIndex: Math.max(0, Number(parsed.manifestIndex) || 0),
      stadiumIndex: Math.max(0, Number(parsed.stadiumIndex) || 0),
      songIndex: Math.abs(Number(parsed.songIndex) || 0) % TRACKS.length,
    };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function render() {
  if (!deckEl) return;

  const current = slides[state.slideIndex] || slides[0];
  if (progressEl) {
    const pct = ((state.slideIndex + 1) / slides.length) * 100;
    progressEl.style.width = `${pct}%`;
  }
  if (btnBack) {
    btnBack.disabled = state.slideIndex === 0;
  }

  let html = "";
  if (current.id === "credits") html = renderCredits();
  else if (current.id === "players") html = renderPlayers();
  else if (current.id === "manifestations") html = renderManifestations();
  else if (current.id === "rides") html = renderRides();
  else if (current.id === "stadium") html = renderStadium();

  deckEl.innerHTML = `
    <section class="hny-slide" data-slide="${escapeHtml(current.id)}" style="padding:16px;max-width:960px;margin:0 auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;">
        <h2 style="margin:0;font-size:1.35rem;">${escapeHtml(current.label)} (${state.slideIndex + 1}/${slides.length})</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${slides
            .map(
              (s, idx) =>
                `<button type="button" data-jump="${idx}" style="padding:6px 10px;border-radius:999px;border:1px solid rgba(0,0,0,.15);background:${
                  idx === state.slideIndex ? "#C86D51" : "#fff"
                };color:${idx === state.slideIndex ? "#fff" : "#222"};cursor:pointer;">${escapeHtml(s.label)}</button>`
            )
            .join("")}
        </div>
      </div>
      ${html}
    </section>
  `;

  bindSlideEvents();
  saveState();
}

function renderCredits() {
  return `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;">
      <figure style="margin:0;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 6px 20px rgba(0,0,0,.08);">
        <img src="${escapeHtml(CREDITS_DATA.leadImage)}" alt="Lead credit" style="width:100%;height:260px;object-fit:cover;display:block;" />
        <figcaption style="padding:12px;font-weight:600;">2027 Opening Tribute</figcaption>
      </figure>
      <figure style="margin:0;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 6px 20px rgba(0,0,0,.08);">
        <img src="${escapeHtml(CREDITS_DATA.flowersImage)}" alt="Flowers tribute" style="width:100%;height:260px;object-fit:cover;display:block;" />
        <figcaption style="padding:12px;font-weight:600;">Fresh Beginnings</figcaption>
      </figure>
    </div>
  `;
}

function renderPlayers() {
  return `
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;">
      ${PLAYERS_DATA.map((player) => {
        const active = player.id === state.selectedPlayerId;
        return `
          <button
            type="button"
            data-player-id="${escapeHtml(player.id)}"
            style="text-align:left;padding:0;border-radius:14px;overflow:hidden;border:2px solid ${
              active ? "#C86D51" : "transparent"
            };background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.07);cursor:pointer;"
          >
            <img src="${escapeHtml(player.image)}" alt="${escapeHtml(player.name)}" style="width:100%;height:150px;object-fit:cover;display:block;" />
            <div style="padding:10px;">
              <div style="font-weight:700;font-size:.95rem;">${escapeHtml(player.name)}</div>
              <div style="font-size:.78rem;opacity:.75;">${player.isVip ? "VIP Manifestation" : "Squad Wish"}</div>
            </div>
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function renderManifestations() {
  const list = MANIFESTATIONS_DATA;
  if (!list.length) {
    return `<p>No manifestations available.</p>`;
  }

  const idx = clamp(state.manifestIndex, 0, list.length - 1);
  const item = list[idx];
  const hasImages = Array.isArray(item.images) && item.images.length > 0;

  return `
    <div style="background:#fff;border-radius:16px;padding:18px;box-shadow:0 8px 24px rgba(0,0,0,.08);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
        <div>
          <h3 style="margin:0;">${escapeHtml(item.title)}</h3>
          <p style="margin:6px 0 0;opacity:.85;">${escapeHtml(item.text)}</p>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" id="manifest-prev" style="padding:8px 12px;border-radius:10px;border:1px solid #ccc;background:#fff;cursor:pointer;">Prev</button>
          <button type="button" id="manifest-next" style="padding:8px 12px;border-radius:10px;border:none;background:#C86D51;color:#fff;cursor:pointer;">Next (${idx + 1}/${list.length})</button>
        </div>
      </div>

      ${
        hasImages
          ? `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
              ${item.images
                .map(
                  (src) =>
                    `<img src="${escapeHtml(src)}" alt="${escapeHtml(item.title)}" style="width:100%;height:260px;object-fit:cover;border-radius:12px;display:block;" />`
                )
                .join("")}
            </div>`
          : `<div style="padding:24px;border-radius:12px;background:#faf4f0;text-align:center;font-weight:600;">
              Text-Only 2027 Manifestation
            </div>`
      }
    </div>
  `;
}

function renderRides() {
  return `
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;">
      ${RIDES_DATA.map((ride) => {
        const active = ride.id === state.selectedRideId;
        return `
          <button
            type="button"
            data-ride-id="${escapeHtml(ride.id)}"
            style="text-align:left;padding:0;border-radius:14px;overflow:hidden;border:2px solid ${
              active ? "#C86D51" : "transparent"
            };background:#fff;box-shadow:0 6px 18px rgba(0,0,0,.08);cursor:pointer;"
          >
            <img src="${escapeHtml(ride.image)}" alt="${escapeHtml(ride.label)}" style="width:100%;height:150px;object-fit:cover;display:block;" />
            <div style="padding:12px;font-weight:700;">${escapeHtml(ride.label)}</div>
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function renderStadium() {
  const clouds = STADIUM_DATA.clouds || [];
  const views = STADIUM_DATA.views || [];
  const activeView = views[state.stadiumIndex % Math.max(1, views.length)];

  return `
    <div style="display:grid;gap:16px;">
      <div style="background:#fff;border-radius:16px;padding:16px;box-shadow:0 8px 24px rgba(0,0,0,.08);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;">
          <h3 style="margin:0;">Stadium Reveal</h3>
          <button type="button" id="stadium-cycle" style="padding:8px 14px;border-radius:10px;border:none;background:#C86D51;color:#fff;cursor:pointer;">
            Next View (${(state.stadiumIndex % Math.max(1, views.length)) + 1}/${Math.max(1, views.length)})
          </button>
        </div>
        ${
          activeView
            ? `<img src="${escapeHtml(activeView)}" alt="Stadium view" style="width:100%;max-height:360px;object-fit:cover;border-radius:12px;display:block;" />`
            : ""
        }
      </div>

      ${
        clouds.length
          ? `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
              ${clouds
                .map(
                  (src, i) =>
                    `<img src="${escapeHtml(src)}" alt="Clouds ${i + 1}" style="width:100%;height:180px;object-fit:cover;border-radius:12px;display:block;" />`
                )
                .join("")}
            </div>`
          : ""
      }
    </div>
  `;
}

function bindSlideEvents() {
  deckEl.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.slideIndex = clamp(Number(btn.dataset.jump) || 0, 0, slides.length - 1);
      render();
    });
  });

  deckEl.querySelectorAll("[data-player-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedPlayerId = btn.dataset.playerId || "";
      const foundIdx = MANIFESTATIONS_DATA.findIndex((m) => m.playerId === state.selectedPlayerId);
      if (foundIdx >= 0) state.manifestIndex = foundIdx;
      render();
    });
  });

  deckEl.querySelectorAll("[data-ride-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedRideId = btn.dataset.rideId || "";
      render();
    });
  });

  const manifestPrev = document.getElementById("manifest-prev");
  const manifestNext = document.getElementById("manifest-next");
  if (manifestPrev) {
    manifestPrev.addEventListener("click", () => {
      state.manifestIndex = (state.manifestIndex - 1 + MANIFESTATIONS_DATA.length) % MANIFESTATIONS_DATA.length;
      render();
    });
  }
  if (manifestNext) {
    manifestNext.addEventListener("click", () => {
      state.manifestIndex = (state.manifestIndex + 1) % MANIFESTATIONS_DATA.length;
      render();
    });
  }

  const stadiumCycle = document.getElementById("stadium-cycle");
  if (stadiumCycle && STADIUM_DATA.views?.length) {
    stadiumCycle.addEventListener("click", () => {
      state.stadiumIndex = (state.stadiumIndex + 1) % STADIUM_DATA.views.length;
      render();
    });
  }
}

function playTone(freq) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    gain.gain.value = 0.04;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.18);
  } catch {
    // Ignore audio errors
  }
}

function toggleMusic() {
  state.musicPlaying = !state.musicPlaying;
  clearInterval(musicTimer);
  musicTimer = null;

  if (state.musicPlaying) {
    const track = TRACKS[state.songIndex] || TRACKS[0];
    playTone(track.freq);
    musicTimer = setInterval(() => {
      const currentTrack = TRACKS[state.songIndex] || TRACKS[0];
      playTone(currentTrack.freq);
    }, 1400);
  }

  if (btnMusic) {
    btnMusic.textContent = state.musicPlaying ? "Pause Music" : "Play Music";
  }
  saveState();
}

function nextSong() {
  state.songIndex = (state.songIndex + 1) % TRACKS.length;
  if (state.musicPlaying) {
    playTone(TRACKS[state.songIndex].freq);
  }
  saveState();
}

function saveSlideSnapshot() {
  try {
    const activeSlide = deckEl?.querySelector(".hny-slide");
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 720;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#f7efe9";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#222";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText("Happy New Year 2027", 60, 100);
    ctx.font = "24px sans-serif";
    ctx.fillText(`Section: ${slides[state.slideIndex]?.label || "Slide"}`, 60, 160);
    ctx.fillText(`Player: ${state.selectedPlayerId || "None"}`, 60, 210);
    ctx.fillText(`Ride: ${state.selectedRideId || "None"}`, 60, 260);
    if (activeSlide) {
      ctx.fillText("Creator: Sachin Karthik", 60, 660);
    }

    const link = document.createElement("a");
    link.download = `happy-new-year-2027-${slides[state.slideIndex]?.id || "slide"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  } catch {
    // Ignore export issues on restricted mobile browsers
  }
}

btnBack?.addEventListener("click", () => {
  state.slideIndex = clamp(state.slideIndex - 1, 0, slides.length - 1);
  render();
});

btnNextSong?.addEventListener("click", () => {
  const isSlideAdvance = !state.musicPlaying && state.slideIndex < slides.length - 1;
  if (isSlideAdvance) {
    state.slideIndex += 1;
    render();
  } else {
    nextSong();
  }
});

btnMusic?.addEventListener("click", toggleMusic);
btnSavePng?.addEventListener("click", saveSlideSnapshot);

if (btnMusic) {
  btnMusic.textContent = state.musicPlaying ? "Pause Music" : "Play Music";
}

render();
