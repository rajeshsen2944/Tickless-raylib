const r = require("raylib");

const dbg = (x) => {
  return console.log(x) || x;
};

const randomBetweenFixed = (max, min) => {
  return (Math.random() * (max - min) + min).toFixed(2);
};

const stopWatch = (timer) => {

  if (r.IsKeyPressed(r.KEY_SPACE)) {
    timer.start = r.GetTime();
  }

  if (r.IsKeyReleased(r.KEY_SPACE) && timer.start !== null) {
    const elapsed = r.GetTime() - timer.start;
    timer.start = null;
    return elapsed;
  }

  return null;
};

const calcScore = (actualTime, userTime) => {
  const absError = Math.abs(actualTime - userTime);

  return Math.max(0, (1 - absError / actualTime).toFixed(2) * 100);
};

module.exports = {
  stopWatch,
  randomBetweenFixed,
  calcScore,
};
