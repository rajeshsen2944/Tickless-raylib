# Time Line

Time Line is a desktop game about estimating elapsed time. Hold `Space` and release it when you think the target duration has passed. It’s built with Node.js, and raylib.

## How to play

1. Read the randomly generated target, between **1.40 and 4.00 seconds**.
2. Press and hold **Space** to start timing. The on-screen button changes color and grows while the timer runs.
3. Release **Space** to submit your attempt. The game shows your elapsed time, how early or late you were, and your score.
4. Press **R** to reset and generate a new target. Each round accepts one attempt.

## Scoring

A perfect match earns **100%**. The score decreases based on the absolute timing error relative to the target, with a minimum of **0%**.

If the target is **2.44 s** and you hold Space for **2.51 s**, you finish **0.07 s late** and earn **97%**.

## Run locally

Use Node.js and npm. From the project directory, install the dependencies and run the game:

```bash
npm install
node main.js
```

If raylib is missing from your dependencies, install it with `npm install raylib`. If your entry script has a different name, substitute it for `main.js`. Keep `rbutton.mp3` in the directory you run the game from so raylib can find the reset audio.

## Code overview

| File      | Responsibility                                                                     |
| --------- | ---------------------------------------------------------------------------------- |
| `main.js` | Sets up the window and audio, handles input and resets, and runs the game loop.    |
| `time.js` | Generates target times, measures how long Space is held, and calculates the score. |
| `draw.js` | Draws the button, target time, and round result.                                   |
