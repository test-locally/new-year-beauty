const screens = document.querySelectorAll(".screen");
const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
const musicLabel = document.getElementById("music-label");
const confettiLayer = document.getElementById("confetti-layer");

let isPlaying = false;

function showScreen(screenId) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === screenId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function launchHeartBurst(originEl) {
  const rect = originEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const icons = ["❤️", "💖", "✨", "💕", "🌸"];

  for (let i = 0; i < 16; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = icons[Math.floor(Math.random() * icons.length)];
    const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.4;
    const dist = 70 + Math.random() * 90;
    piece.style.left = `${cx}px`;
    piece.style.top = `${cy}px`;
    piece.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    piece.style.setProperty("--dy", `${Math.sin(angle) * dist - 30}px`);
    piece.style.setProperty("--rot", `${(Math.random() - 0.5) * 180}deg`);
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 1350);
  }
}

// Landing buttons
document.getElementById("btn-yes").addEventListener("click", (e) => {
  launchHeartBurst(e.currentTarget);
  musicBtn.classList.remove("hidden");
  bgMusic
    .play()
    .then(() => {
      isPlaying = true;
      musicBtn.classList.add("playing");
      musicLabel.textContent = "Pause Music";
    })
    .catch(() => {
      musicLabel.textContent = "Play Music";
    });
  setTimeout(() => showScreen("screen-hub"), 260);
});

document.getElementById("btn-no").addEventListener("click", () => {
  showScreen("screen-no");
});

document.getElementById("btn-try-again").addEventListener("click", () => {
  showScreen("screen-landing");
});

// Music toggle button
musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.classList.remove("playing");
    musicLabel.textContent = "Play Music";
  } else {
    bgMusic.play().catch(() => {});
    musicBtn.classList.add("playing");
    musicLabel.textContent = "Pause Music";
  }
  isPlaying = !isPlaying;
});

// Navigation for gift boxes and back buttons
document.querySelectorAll("[data-target]").forEach((el) => {
  el.addEventListener("click", () => {
    showScreen(el.dataset.target);
  });
});

// Redeemable coupon buttons
document.querySelectorAll(".btn-redeem").forEach((btn) => {
  btn.addEventListener("click", () => {
    launchHeartBurst(btn);
    btn.classList.add("redeemed");
    btn.textContent = "Redeemed ❤️";
    btn.disabled = true;
  });
});

// Build January 2027 Calendar (Jan 1, 2027 is a Friday -> 5 empty cells)
function buildJanuary2027Calendar() {
  const container = document.getElementById("jan-2027-dates");
  const startDay = 5;
  const totalDays = 31;

  for (let i = 0; i < startDay; i++) {
    container.appendChild(document.createElement("span"));
  }

  for (let day = 1; day <= totalDays; day++) {
    const cell = document.createElement("span");
    cell.className = "cal-date" + (day === 1 ? " highlight" : "");
    cell.textContent = day;
    container.appendChild(cell);
  }
}

// Live Wedding Countdown (April 21, 2027)
function updateCountdown() {
  const target = new Date("2027-04-21T00:00:00+05:30").getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");
}

// Polaroid Lightbox Zoom
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

document.querySelectorAll(".polaroid[data-zoom]").forEach((card) => {
  card.addEventListener("click", () => {
    lightboxImg.src = card.dataset.zoom;
    lightboxCaption.textContent = card.dataset.caption || "";
    lightbox.classList.remove("hidden");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  lightbox.classList.add("hidden");
  lightbox.setAttribute("aria-hidden", "true");
}

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

buildJanuary2027Calendar();
updateCountdown();
setInterval(updateCountdown, 1000);
