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

## Targeted implementation diff

A follow-up comparison of the actual function bodies confirms:
- The cinematic camera sequence (`startCinematic`) is byte-for-byte identical between the two versions. Our earlier cinematic work is already present in Claude's base; no duplicate cinematic port is needed.
- Claude adds the detailed Pale Mother pass (`detail`): instanced fur, compound eyes, feathered antennae and claw details. This is absent from our earlier source.
- Claude adds a dedicated textured wolf mesh and its pursuit/flee behaviour (`makeWolf`, `wolfTick`, `scareWolf`), also absent from our earlier source.
- Claude's `bossTick` additionally updates the live HUD and objective marker; its retry path resets extra stealth/battery/closet state that the earlier retry path did not reset.
- The `mom.glb` file in Claude's asset folder is a separate rigged Vanguard humanoid (Idle/Run/TPose/Walk), not the Pale Mother. It is not referenced by the gameplay code and should remain unused.

## Comparison decision

Claude remains the better functional foundation. Our branch does not currently expose a named gameplay function that Claude lacks. The valuable work from our branch should therefore be treated as a reference for implementation quality, geometry, material choices, animation timing, mobile layout and performance—not as a bulk feature transplant.

The one clear defect found and fixed on the integration branch was the FPS HUD claiming a 60 FPS target while the mobile scheduler intentionally capped its render loop at 30 FPS. The HUD now reports the target that the scheduler actually uses.

## Still requires runtime evidence

- Relative appearance of the room environments and monster models.
- Correct story-to-cinematic timing and ending choices.
- Controller operation on real Xbox/PlayStation/Bluetooth devices.
- Portrait and landscape usability on a 4 GB Android phone.
- Actual frame-time stability and thermal behaviour.
