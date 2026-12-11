const r = require("raylib");
const { stopWatch, randomBetweenFixed, calcScore } = require("./time");
const { drawBoard, drawButton } = require("./draw");

const initScreen = () => {
  const screen = { width: 600, height: 600 };
  const fps = 50;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Tickless");
  r.SetTargetFPS(fps);
  return {
    screen,
    fps,
  };
};

const setup = () => {
  const { screen } = initScreen();
  r.InitAudioDevice();
  const resetM = r.LoadSound("./rbutton.mp3");
  const bgm = r.LoadMusicStream("./bgm.mp3");
  r.PlayMusicStream(bgm);
  return {
    m: resetM,
    bgm,
    screen,
    state: {
      targetTime: Number(randomBetweenFixed(4, 1.4)),
      result: null,
    },
    timer: {
      start: null,
    },
    button: {
      width: 200,
      height: 200,
    },
  };
};

const reset = (world) => {
  const { state, timer } = world;

  state.targetTime = Number(randomBetweenFixed(4, 1.4));
  state.result = null;
  timer.start = null;
  return { ...world };
};

const update = (world) => {
  const { timer, state, bgm } = world;

  r.UpdateMusicStream(bgm);

  if (r.IsKeyPressed(r.KEY_R)) {
    world = reset(world);
  }
  if (r.IsKeyPressed(r.KEY_SPACE) && state.result !== null) {
    return;
  }

  const elapsed = stopWatch(timer);
  if (elapsed === null) {
    return;
  }

  r.PlaySound(world.m);
  state.result = {
    elapsed,
    difference: elapsed.toFixed(2) - state.targetTime,
    score: calcScore(state.targetTime, elapsed),
  };
};

const draw = (world) => {
  const { button, screen, timer, state } = world;
  r.BeginDrawing();
  r.ClearBackground({ r: 255, g: 255, b: 240, a: 255 });

  drawButton(screen, button, timer.start !== null);
  drawBoard(state, screen);

  r.EndDrawing();
};

const loop = (world) => {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
  }
  r.UnloadSound(world.m);
  r.CloseAudioDevice();
};

const main = () => {
  const world = setup();
  loop(world);
};

main();
