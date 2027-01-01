# Moth Keeper — Manual QA Checklist

Use the preview build, not the production URL. Record each item as PASS, FAIL or NOT TESTED. Do not infer a pass from the automated checks.

Preview: https://the-moth-keeper-upgrade-git-integra-801112-addaekwabis-projects.vercel.app

## Device and startup
- [ ] Open on Android in landscape; confirm the game fills the screen and touch controls stay inside safe areas.
- [ ] Rotate to portrait; confirm the rotate-phone prompt appears. Rotate back and confirm it clears.
- [ ] Confirm title screen loads with moth animation, music and no missing textures or console errors.
- [ ] Open Settings and enable the FPS counter; confirm it updates on the title screen.

## Controller
- [ ] Connect an Xbox-compatible pad; confirm Xbox button names appear in the help legend.
- [ ] Connect a PlayStation DualShock/DualSense pad; confirm PlayStation symbols appear.
- [ ] Navigate title, cards, settings, pause menu and cinematic skip using the pad only.
- [ ] Start, interact, crouch, toggle light, sprint, hold breath, fire flare and pause/resume.
- [ ] Remap an action; confirm the help legend updates immediately.
- [ ] Try assigning a button already used by another action; confirm the conflict is rejected.
- [ ] Disconnect and reconnect the controller; confirm help visibility and labels recover.

## Story and encounters
- [ ] Start a new game; confirm the opening cinematic and chapter objectives.
- [ ] Reach The Nursery; confirm its reveal frames the worm and the three thread markers can be collected by proximity.
- [ ] Reach The Thing Wearing Eli; confirm the reveal frames Eli (not the Pale Mother), the existing voice line plays, and the creature animates during both reveal and gameplay.
- [ ] Test the Eli encounter: crouch and remain still when it listens; confirm moving or standing exposes the player.
- [ ] Reach The Pale Mother; confirm the three hanging light markers can be collected, then the flare damages her.
- [ ] Complete the outdoor escape; confirm the textured wolf appears, pursues and reacts to the player's light/position.
- [ ] Test checkpoint retry and both cocoon choices; confirm the correct ending and progression.

## Performance and mobile controls
- [ ] On the 4 GB Android phone, enable the FPS counter and record the measured range during title, normal movement, each boss and the outdoor escape.
- [ ] Confirm the mobile target reads 30 FPS; record any sustained drops below 30.
- [ ] Confirm the game remains responsive while touch controls and controller inputs are used.
- [ ] Repeat on desktop; confirm the 60 FPS target and check for regressions.

## Results
- Device / browser:
- Controller model:
- Mobile FPS range:
- Desktop FPS range:
- Missing visuals/audio:
- Gameplay blockers:
- Overall result:
