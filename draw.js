const r = require("raylib");

const drawButton = (screen, button, state, color = r.RED) => {
  let b = { ...button };
  if (state) {
    color = { r: 250, g: 80, b: 10, a: 255 };
    b = {
      width: b.width + 20,
      height: b.height + 20,
    };
  }
  b.x = screen.width / 2 - b.width / 2;
  b.y = screen.height / 2 - b.height / 2;
  r.DrawRectangleRounded(b, 0.5, 8, color);
};

const drawBoard = (state, screen) => {
  r.DrawText(
    `Target: ${state.targetTime.toFixed(2)} s`,
    (screen.width * 1) / 7,
    (screen.height * 1) / 7,
    (screen.width * 1) / 10,
    r.BLACK,
  );

  if (state.result) {
    const { elapsed, difference, score } = state.result;

    const timing =
      difference < 0 ? "early" : difference > 0 ? "late" : "perfact !!!";

    r.DrawText(
      `Your time: ${elapsed.toFixed(2)} s`,
      (screen.width * 1) / 7,
      (screen.height * 11) / 14,
      (screen.width * 1) / 20,
      r.BLACK,
    );
    r.DrawText(
      `${Math.abs(difference).toFixed(2)} s ${timing}`,
      (screen.width * 1) / 7,
      (screen.height * 12) / 14,
      (screen.width * 1) / 20,
      r.BLACK,
    );
    r.DrawText(
      `Score: ${score}%`,
      (screen.width * 1) / 7,
      (screen.height * 13) / 14,
      (screen.width * 1) / 20,
      r.BLACK,
    );
  }
};

module.exports = {
  drawBoard,
  drawButton,
};
