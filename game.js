"use strict";

const Game = {
  canvas: null,
  context: null,
  animationFrame: null,
  roadOffset: 0,
  paused: false,
  activeLevel: "rookie",
  levels: {
    rookie: { name: "City Rush", speed: 3 },
    pro: { name: "Night Sprint", speed: 5 },
    expert: { name: "Overdrive", speed: 7 },
  },

  init() {
    this.canvas = document.getElementById("gameCanvas");
    this.context = this.canvas.getContext("2d");
    this.resize();
    this.bindUI();
    this.animate();
  },

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    this.canvas.width = Math.round(rect.width * ratio);
    this.canvas.height = Math.round(rect.height * ratio);
    this.context.setTransform(
      (rect.width * ratio) / 480,
      0,
      0,
      (rect.height * ratio) / 720,
      0,
      0
    );
  },

  bindUI() {
    const showScreen = (screenId) => {
      document.querySelectorAll("[data-screen]").forEach((screen) => {
        screen.classList.toggle("active", screen.id === screenId);
      });
    };
    const showInstructions = (open) => {
      const modal = document.getElementById("instructionsModal");
      modal.classList.toggle("open", open);
      modal.setAttribute("aria-hidden", String(!open));
    };

    document.getElementById("startMenuButton").addEventListener("click", () => showScreen("levelsScreen"));
    document.getElementById("levelsBackButton").addEventListener("click", () => showScreen("menuScreen"));
    document.getElementById("instructionsButton").addEventListener("click", () => showInstructions(true));
    document.getElementById("closeInstructionsButton").addEventListener("click", () => showInstructions(false));
    document.getElementById("instructionsDoneButton").addEventListener("click", () => showInstructions(false));
    document.querySelector("[data-close-instructions]").addEventListener("click", () => showInstructions(false));

    document.querySelectorAll(".level-card").forEach((card) => {
      card.addEventListener("click", () => {
        document.querySelectorAll(".level-card").forEach((item) => {
          const selected = item === card;
          item.classList.toggle("selected", selected);
          item.setAttribute("aria-checked", String(selected));
        });
        this.activeLevel = card.dataset.level;
      });
    });

    document.getElementById("launchButton").addEventListener("click", () => {
      this.startRace();
      showScreen("gameScreen");
    });
    document.getElementById("pauseButton").addEventListener("click", () => this.togglePause());
    document.getElementById("resumeButton").addEventListener("click", () => this.togglePause(false));
    document.getElementById("restartButton").addEventListener("click", () => this.startRace());
    document.getElementById("pauseRestartButton").addEventListener("click", () => {
      this.startRace();
      showScreen("gameScreen");
    });
    document.getElementById("pauseMenuButton").addEventListener("click", () => {
      this.paused = false;
      document.getElementById("pauseScreen").classList.remove("active");
      showScreen("menuScreen");
    });

    window.addEventListener("resize", () => this.resize());
  },

  startRace() {
    this.paused = false;
    document.getElementById("pauseScreen").classList.remove("active");
    document.getElementById("routeName").textContent = this.levels[this.activeLevel].name;
    this.roadOffset = 0;
  },

  togglePause(force) {
    this.paused = typeof force === "boolean" ? force : !this.paused;
    document.getElementById("pauseScreen").classList.toggle("active", this.paused);
  },

  animate() {
    if (!this.paused) {
      this.roadOffset += this.levels[this.activeLevel].speed;
    }
    this.draw();
    this.animationFrame = requestAnimationFrame(() => this.animate());
  },

  draw() {
    const ctx = this.context;
    ctx.clearRect(0, 0, 480, 720);

    const sky = ctx.createLinearGradient(0, 0, 0, 720);
    sky.addColorStop(0, "#18294a");
    sky.addColorStop(0.42, "#9a5a69");
    sky.addColorStop(0.43, "#202b38");
    sky.addColorStop(1, "#090b12");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 480, 720);

    ctx.fillStyle = "#111720";
    ctx.beginPath();
    ctx.moveTo(0, 310);
    ctx.lineTo(480, 250);
    ctx.lineTo(480, 720);
    ctx.lineTo(0, 720);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#29313c";
    ctx.beginPath();
    ctx.moveTo(85, 720);
    ctx.lineTo(395, 720);
    ctx.lineTo(278, 285);
    ctx.lineTo(202, 285);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#f8c51c";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(202, 285);
    ctx.lineTo(85, 720);
    ctx.moveTo(278, 285);
    ctx.lineTo(395, 720);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255,255,255,.82)";
    ctx.lineWidth = 5;
    ctx.setLineDash([34, 38]);
    ctx.lineDashOffset = -this.roadOffset;
    [160, 320].forEach((x) => {
      ctx.beginPath();
      ctx.moveTo(x, 285);
      ctx.lineTo(x, 720);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    ctx.fillStyle = "rgba(255,255,255,.75)";
    for (let y = 330; y < 720; y += 72) {
      const laneY = (y + this.roadOffset) % 720;
      ctx.fillRect(235, laneY, 10, 32);
    }

    ctx.fillStyle = "#e52d38";
    ctx.beginPath();
    ctx.moveTo(220, 624);
    ctx.lineTo(260, 624);
    ctx.lineTo(250, 675);
    ctx.lineTo(230, 675);
    ctx.closePath();
    ctx.fill();
  },
};

window.addEventListener("DOMContentLoaded", () => Game.init());
