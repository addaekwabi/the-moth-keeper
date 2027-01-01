# Integration QA report

Date: 2027-01-01
Branch: `integration/definitive-moth-keeper`
Latest CI-tested gameplay/test commit: `9df0cea4fd8a7e1b70ae4461b7775f6ffcff79a1`

## Implemented in this integration pass

- Preserved the Claude-derived game source and all existing voice, music, wolf and extra-asset bundles. No audio was regenerated.
- Corrected the initial performance HUD so mobile devices display a 30 FPS target and desktop displays a 60 FPS target.
- Tuned adaptive render resolution around each platform target. The game now reduces render scale when measured rendering falls below the target tolerance, and raises it gradually only when there is headroom.
- Kept the low-end mobile fallback conservative: real-time shadows and dust are disabled only after the mobile path reaches minimum render scale and remains below 29 FPS for two consecutive samples.
- Improved gamepad menu focus so collapsed/zero-size buttons are excluded from navigation, and added a visible focus treatment across title, dialogue, settings and cinematic buttons. A/X confirmation remains supported, and pause-menu and cinematic controls remain in the controller focus roots.
- Corrected gameplay interaction to use the standard A/Cross button by default and removed the hard-coded X fallback that previously bypassed a user's remapped interaction button.
- Prevented users from assigning the same physical gamepad button to multiple gameplay actions, which could previously trigger conflicting actions.
- Deferred the ordered Three.js, audio, model-data and gameplay scripts. Classic deferred scripts preserve dependency execution order while allowing HTML parsing to continue.
- Added a CDN preconnect and preloaded the scene's seven small PBR texture files so they can download while scripts are being fetched.
- Corrected all three boss objective descriptions to match their actual mechanics: thread proximity, crouch-and-freeze stealth, and hanging-light proximity.
- Separated chapter-entry scenes from actual boss reveals, so the chapter transition no longer consumes the boss cutscene's seen flag.
- Fixed the Eli mimic reveal cinematic: it now stages and animates the Eli-shaped creature instead of accidentally framing the Pale Mother. Boss reveal keys are versioned so existing saves receive the corrected scenes.
- Added the existing Eli mimic voice line to the reveal cue, reusing the shipped audio bundle without generating or uploading new voice assets.
- Made controller labels and the in-game control legend reflect PlayStation vs Xbox layouts and custom remaps; duplicate remaps are rejected and the legend refreshes immediately.
- Throttled the secondary moth-detail animation to the same 30 FPS mobile / 60 FPS desktop target, and kept the optional FPS counter updating on the title screen.
- Expanded 22 automated regression tests covering FPS thresholds, controller visibility/confirmation/remapping, mobile orientation controls, boss objectives and cinematics, deferred script order, local asset existence and texture preloads.

## Automated verification

- GitHub Actions run: [run 53188715373](https://github.com/addaekwabi/the-moth-keeper/actions/runs/53188715373) — completed successfully; 22 regression tests passed.
- `node --check js/part1.js`: passed.
- `npm test`: passed.
- Vercel preview: [open the integration build](https://the-moth-keeper-upgrade-git-integra-801112-addaekwabis-projects.vercel.app) — deployment state READY; root page returned HTTP 200.
- Static asset smoke: the root page, CSS, gameplay JS, all four existing audio/monster JS bundles and all seven preloaded texture files (14 URLs total) returned HTTP 200 with expected content types. The separate `mom.glb` was also fetched and inspected for metadata.
- This is a deployment/asset-fetch check, not an interactive gameplay test. No browser gameplay, visual fidelity, or FPS result is claimed.

## Manual QA handoff

- A device/controller/gameplay checklist is available in [MANUAL_QA_CHECKLIST.md](MANUAL_QA_CHECKLIST.md). It covers mobile orientation, Xbox/PlayStation labels, full controller navigation, all three boss encounters, the wolf escape, both endings and measured FPS on the target Android phone.

## Not yet verified

These require interactive gameplay on real devices and are not claimed as passed:

- Visual quality and monster readability in motion.
- Actual frame rate on the target 4 GB Android phone.
- Controller pairing and complete navigation/gameplay from title screen through ending.
- Touch-control ergonomics in portrait and landscape.
- Full chapter progression, boss encounters, audio timing and save/retry behaviour.
- The separate `assets/models/mom.glb` was inspected at the GLB metadata level: it is a rigged Vanguard humanoid with Idle/Run/TPose/Walk animations, not the Pale Mother. It is correctly left unused; replacing the custom moth monster with it would be a visual downgrade and a story mismatch.

## Release safety

- The integration branch is separate from production.
- Original `main` remains at `75ae037dc12cd96f2e0a407f90dc4bfcda926bd2` at the last check.
- No merge or production promotion was performed.
