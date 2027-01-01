# Integration QA report

Date: 2027-01-01
Branch: `integration/definitive-moth-keeper`

## Changes in this sprint

- Preserved the Claude-derived game source and all existing voice, music, wolf and extra-asset bundles.
- Corrected the initial performance HUD so mobile devices display a 30 FPS target and desktop displays a 60 FPS target from first paint.
- Improved the mobile fallback: when the device is already at its minimum render scale and remains below 29 FPS for two consecutive performance samples, the game enters a reduced-effects mode by disabling real-time shadows and dust. The mode is gated to mobile and is not activated merely because a device briefly dips.
- Added a regression test for the mobile fallback and initial FPS label.

## Automated verification

- `node --check js/part1.js`: passed in GitHub Actions.
- `npm test`: passed in GitHub Actions, including the new low-end mobile fallback assertion.
- Vercel preview deployment: READY for commit `9f302f3caa70d323e22982e8ffea1270d28a058e`.

## Not yet verified

These checks require interactive gameplay on real devices and are not claimed as passed:

- Visual quality and monster readability in motion.
- Actual FPS on the target 4 GB Android phone.
- Controller pairing, navigation and gameplay from start to finish.
- Touch-control ergonomics in portrait and landscape.
- Full chapter progression, boss encounters, audio timing and save/retry behavior.

## Safety of release

The changes are on the integration branch only. The original `main` branch remains at `75ae037dc12cd96f2e0a407f90dc4bfcda926bd2`. No merge or production promotion was performed.
