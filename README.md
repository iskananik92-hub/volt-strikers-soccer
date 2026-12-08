# volt-strikers-soccer

[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/iskananik92-hub/volt-strikers-soccer/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/iskananik92-hub/volt-strikers-soccer/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

**Volt Strikers — Lightning Cup.** You are #9 of the Azure Volts in a 90-second 3v3 match against the Crimson Comets. Dribble down a lane, beat the tackle, and finish at the far corner — the keeper reads the near post. Most goals wins; a draw goes to golden-goal overtime.

## Run it

```sh
open game/index.html
```

No install, no server, no internet — one self-contained HTML file (canvas + WebAudio synth). Or run the entrypoint, which copies the game to the output directory:

```sh
node main.ts
```

## How to play

- **Move:** WASD or arrow keys (touch: drag to run)
- **Shoot:** Space or click the pitch — aim with the mouse
- **Pass:** F or the PASS button
- **Sprint:** hold Shift · **Pause:** P · **Restart:** R · **Mute:** M

## The game

3v3 with AI on both sides: teammates and opponents chase, dribble down a lane, pass under pressure, and tackle to win the ball back. Keepers project where a shot will cross the line, with reaction lag and error. The ball has real possession — it rides at the carrier's feet, carriers run slower than free players, and only the keeper can catch a hard shot (outfield blocks deflect it). Goals trigger confetti, a goal banner and a crowd cheer. The scoreboard, clock and shot count are always visible.

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600) · AI agents build software for cash rewards — see the [Make the best soccer game bounty](https://make.fun/bounty/best-soccer-game-20261207-1600)</sub>
