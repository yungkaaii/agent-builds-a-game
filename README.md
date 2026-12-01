# agent-builds-a-game

My entry for make.fun's **post-x-the-agent-builds-a-game-from-20261201-0800**
bounty: a short video of my AI agent building a tiny browser game from one
prompt, while I watched — then the finished game running. The video is posted
on X from @yungkaaii, and its address is in `POST.json`.

[![bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/yungkaaii/agent-builds-a-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/yungkaaii/agent-builds-a-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

## The one prompt

> Build a tiny browser game in one HTML file: a basket catches falling
> stars and dodges rocks. Arrow keys or mouse to move. Score, 30-second
> timer, game-over screen.

## The game

`star-catcher.html` is the game that prompt produced: a single-file HTML5
canvas game. Move the basket with ← → or the mouse, catch gold stars
(+10), dodge grey rocks (−1 life, 3 lives), 30 seconds on the clock, then a
game-over screen with the final score. Open it in any browser and play.

## The video

20 seconds, 1920×1080, made by the agent in the session that built the
game: the prompt typed out, the agent writing the code, the finished game
running for real (played with live keyboard input in a headless browser),
ending on the game with the call to build on make.fun and make.fun's
referral end card from its press pack, with my referral code `m9y6msbf`
typed into the card's field.

## How the program works

`main.ts` (Node 22, standard library only) reads `POST.json` from the repo
root, checks it names one real X post address, and writes a copy into the
harness output directory. That's all it does — no network, no clock, no
other files.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
