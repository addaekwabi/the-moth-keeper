# Definitive Moth Keeper — integration plan

## Chosen base

- Base repository: `addaekwabi/the-moth-keeper`
- Base ref: `main`
- Base commit at branch creation: `75ae037dc12cd96f2e0a407f90dc4bfcda926bd2`
- Integration branch: `integration/definitive-moth-keeper`
- Comparison source: `addaekwabi/3d-rendering` at `moth-keeper-polish` (`0e46cfa333e6d3d57f1ca9e5f30f83bfb2169b69`)

Neither original branch is modified. This branch is not configured as the live deployment.

## Findings that affect integration

Claude's build already contains much of the earlier work from our build. The core room navigation/path field, chapter progression, controller polling, cinematic camera paths, worm boss reveal and moth boss animation are already present in both codebases. Re-copying these systems would create duplicates rather than improvements.

Claude's current branch additionally contains:
- The dedicated textured wolf asset and its pursuit/attack behaviour.
- Additional survival and story state, including the lamp/ending sequence, battery/closet/hunting state and extended save progression.
- Controller focus handling for the pause menu.
- Damage feedback and more explicit objective/HUD updates.

Our source has some earlier implementations and useful reference material, but the current comparison does not justify wholesale copying of its single-file HTML or embedded data into Claude's modular project.

## Implemented on the integration branch

1. Corrected the FPS HUD so its target matches the scheduler: 30 FPS on the mobile render path and 60 FPS on the desktop render path.
2. Tuned adaptive resolution to react near the actual mobile/desktop frame targets rather than waiting for severe frame-rate collapse.
3. Kept the low-end mobile emergency mode conservative: shadows and dust are disabled only after sustained sub-29 FPS at minimum render scale.
4. Hardened gamepad menu focus by excluding collapsed/zero-size buttons; retained A/X confirmation and controller focus across pause and cinematic UI.
5. Deferred the ordered classic scripts so the browser can parse the document while dependencies download, without changing execution order.
6. Added CDN preconnect and preloads for the seven scene PBR textures.
7. Expanded Node regression tests and CI coverage for these behaviours. The latest code/test commit passed GitHub Actions; Vercel reported deployment completed.
8. Updated the QA report with exact verification and remaining manual QA. The separate `assets/models/mom.glb` is currently not referenced by gameplay, so it is flagged for visual inspection rather than being wired in without evidence.

## Next integration passes

1. Inspect the two versions' room geometry, lighting, material and atmosphere implementations side by side. Port only measurable visual improvements.
2. Compare monster construction and animation details; retain Claude's dedicated wolf and the stronger existing moth/worm implementation, adding only distinct improvements that are absent.
3. Compare touch-control layout, input edge handling, remapping and controller behaviour. Preserve Claude's pause-menu coverage and test all interaction contexts.
4. Compare narrative beats against gameplay triggers and cinematics; ensure dialogue, chapter transitions, boss introductions and endings agree.
5. Profile on a low-memory Android device and desktop. Keep the mobile path at a stable 30 FPS minimum target and do not advertise unmeasured results.
6. Run regression tests and real gameplay QA before creating a pull request for review. Do not merge to `main` or replace the live site until the user approves after evidence is available.

## Asset preservation rules

- Keep `assets/voice.js` and `assets/track.js` intact unless a verified defect requires a targeted change.
- Reuse existing recordings and audio. Do not regenerate voice assets or spend ElevenLabs credits for assets that already exist.
- Keep source repositories and their original branches intact for rollback and comparison.
