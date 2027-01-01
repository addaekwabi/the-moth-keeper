# Source comparison findings

Compared the inline gameplay JavaScript from our `3d-rendering` branch (`moth-keeper-polish`) with Claude's modular `js/part1.js` on `the-moth-keeper/main`.

## Static function-surface result

- Our source: 71 named function declarations.
- Claude source: 108 named function declarations.
- All 71 function names in our source are also present in Claude's source.
- Claude has 37 additional named functions that are absent from our source.

This is a source-level finding, not proof that every function body is identical or that the rendered game is visually superior. It does establish that blindly importing our older gameplay functions would mostly duplicate systems Claude already has.

## Notable Claude-only systems

The additional function surface includes:
- Story/ending: `think`, `lampChoice`, `levels`, `detail`, `liveHud`, `objective`.
- Survival/stealth: `senses`, `bossAttack`, `placeClosets`, `toggleHide`, `closetTick`, `kidnap`, `struggle`.
- Character/monster assets: `makeEli`, `eliAnim`, `makeWolf`, `wolfTick`, `scareWolf`, `jagWing`, `jagCloth`.
- Options/input/audio: `applyOpt`, `settings`, `remap`, `voice`, `playTrack`, `loadExtra`.

## Comparison decision

Claude remains the better functional foundation. Our branch does not currently expose a named gameplay function that Claude lacks. The valuable work from our branch should therefore be treated as a reference for implementation quality, geometry, material choices, animation timing, mobile layout and performance—not as a bulk feature transplant.

The one clear defect found and fixed on the integration branch was the FPS HUD claiming a 60 FPS target while the mobile scheduler intentionally capped its render loop at 30 FPS. The HUD now reports the target that the scheduler actually uses.

## Still requires runtime evidence

- Relative appearance of the room environments and monster models.
- Correct story-to-cinematic timing and ending choices.
- Controller operation on real Xbox/PlayStation/Bluetooth devices.
- Portrait and landscape usability on a 4 GB Android phone.
- Actual frame-time stability and thermal behaviour.
