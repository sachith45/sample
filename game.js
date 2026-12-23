"use strict";

const Game = {
  canvas: null,
  context: null,
  running: false,

  init(canvasId) {
    this.canvas = document.getElementById(canvasId);

    if (!this.canvas) {
      throw new Error(`Canvas element "${canvasId}" was not found.`);
    }

    this.context = this.canvas.getContext("2d");

    if (!this.context) {
      throw new Error("A 2D canvas context is not available.");
    }

    this.resize();
    this.running = true;
  },

  resize() {
    const pixelRatio = window.devicePixelRatio || 1;
    const displaySize = this.canvas.getBoundingClientRect();

    this.canvas.width = Math.round(displaySize.width * pixelRatio);
    this.canvas.height = Math.round(displaySize.height * pixelRatio);
    this.context.setTransform(
      pixelRatio * (displaySize.width / 480),
      0,
      0,
      pixelRatio * (displaySize.height / 720),
      0,
      0
    );
  },

  start() {
    if (!this.running) {
      this.init("gameCanvas");
    }

    this.render();
  },

  render() {
    const { context, canvas } = this;

    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.restore();
  },
};

window.addEventListener("resize", () => {
  if (Game.running) {
    Game.resize();
    Game.render();
  }
});

window.addEventListener("DOMContentLoaded", () => {
  Game.start();
});
