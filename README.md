# Lantern Light — Pip and the Last Lighthouse

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/bortonsz/lantern-light-point-and-click/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/bortonsz/lantern-light-point-and-click/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A point and click adventure painted on a canvas at dusk. The lighthouse lamp has gone out, the mail boat is coming in, and Pip — keeper, yellow coat, red cap — has one evening to put the light back. His only ally is Bram, a gull with a long memory and an empty stomach, and Bram drives a hard bargain: a sardine for a secret.

Everything follows from the story. The sardine is for the gull, the gull's brass key is for the sea chest, the oil in the chest is for the lamp, and the flint is for the spark. Wrong guesses are answered in character, never with silence, and Bram remembers what you did — feed him and his lines change for the rest of the game.

## Play it

```sh
node serve.ts
# then open http://localhost:8080
```

The game is plain static files under `game/` — no build step, no network calls. Click the ground or a hotspot and Pip walks there before he acts. Click an inventory item to choose it, then click where it belongs. `P` pauses, `M` mutes the synthesised sound. Adding `?shot=start`, `?shot=play` or `?shot=end` to the address poses the scene the screenshots were taken from.

## The six moves

1. Take the sardine from the fish bucket.
2. Choose the sardine and give it to Bram — he hands over the brass key.
3. Choose the key and open the sea chest — take the oil can.
4. Choose the oil can and pour it into the great lamp.
5. Choose the flint and strike the lamp alight.
6. Enter the lighthouse door and climb.

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
