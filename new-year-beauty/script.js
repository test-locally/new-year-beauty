const screens = document.querySelectorAll(".screen");
const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");

let isPlaying = false;

function showScreen(screenId) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === screenId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Landing buttons
document.getElementById("btn-yes").addEventListener("click", () => {
  musicBtn.classList.remove("hidden");
  bgMusic
    .play()
    .then(() => {
      isPlaying = true;
      musicBtn.textContent = "⏸ Pause Music";
    })
    .catch(() => {
      // Audio file might be missing or blocked
      musicBtn.textContent = "🎵 Play Music";
    });
  showScreen("screen-hub");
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
    musicBtn.textContent = "🎵 Play Music";
  } else {
    bgMusic.play();
    musicBtn.textContent = "⏸ Pause Music";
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
    btn.classList.add("redeemed");
    btn.textContent = "Redeemed ❤️";
    btn.disabled = true;
  });
});

// Build January 2027 Calendar (Jan 1, 2027 is a Friday -> 5 empty cells)
function buildJanuary2027Calendar() {
  const container = document.getElementById("jan-2027-dates");
  const startDay = 5; // 0=Sun, 5=Fri
  const totalDays = 31;

  for (let i = 0; i < startDay; i++) {
    const empty = document.createElement("span");
    container.appendChild(empty);
  }

  for (let day = 1; day <= totalDays; day++) {
    const cell = document.createElement("span");
    cell.className = "cal-date" + (day === 1 ? " highlight" : "");
    cell.textContent = day;
    container.appendChild(cell);
  }
}

buildJanuary2027Calendar();
