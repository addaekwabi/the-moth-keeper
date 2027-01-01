import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const js = readFileSync(new URL('../js/part1.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../css/game.css', import.meta.url), 'utf8');

test('gameplay script parses without syntax errors', () => {
  assert.doesNotThrow(() => execFileSync(process.execPath, ['--check', 'js/part1.js']));
});

test('HTML loads all local audio and monster assets before gameplay', () => {
  const files = ['assets/voice.js', 'assets/track.js', 'assets/extra.js', 'assets/wolf.js'];
  for (const file of files) assert.ok(html.includes(`src="${file}"`), `missing script: ${file}`);
  const gameplayIndex = html.indexOf('src="js/part1.js"');
  assert.ok(gameplayIndex > -1, 'gameplay entry point is missing');
  for (const file of files) assert.ok(html.indexOf(`src="${file}"`) < gameplayIndex, `${file} must load before gameplay`);
});

test('controller navigation includes pause menu and cinematic UI', () => {
  assert.match(js, /#menu,\.card,#cinematic-overlay,#pausemenu/);
  assert.match(js, /function pollController\(dt\)/);
  assert.match(css, /controller-focused/);
  assert.match(js, /r\.width>0&&r\.height>0/);
  assert.match(js, /if\(edge\(0\)\|\|edge\(2\)\)\{uiFocusedButton\.click\(\)/);
});

test('mobile and desktop FPS targets match the actual frame scheduler', () => {
  assert.match(js, /1000\/\(mobileGPU\?30:60\)/);
  assert.match(js, /target=mobileGPU\?30:60,stable=fps>=target/);
  assert.match(js, /stable\?target\+' FPS TARGET':'BELOW '\+target/);
});

test('story, checkpoint, survival and cinematic systems remain present', () => {
  for (const marker of ['function startCinematic', 'function updateCinematic', 'function checkpoint', 'function retry', 'function bossTick', 'function wolfTick']) {
    assert.ok(js.includes(marker), `missing core system: ${marker}`);
  }
  assert.match(js, /localStorage\.setItem\('moth-level'/);
  assert.match(js, /function setHp\(v\).*dmg/s);
});

test('adaptive resolution reacts near each platform FPS target instead of waiting for severe drops', () => {
  assert.match(js, /target=mobileGPU\?30:60,low=target-\(mobileGPU\?2:5\),high=target\+\(mobileGPU\?4:5\)/);
  assert.match(js, /measuredFPS<low&&ratio>minRatio/);
  assert.match(js, /measuredFPS>high&&ratio<cap/);
});

test('low-end mobile fallback only drops shadows after sustained pressure at minimum render scale', () => {
  assert.match(js, /ratio<=minRatio\+\.001&&measuredFPS<29/);
  assert.match(js, /slowTicks>=2&&!mobileEco/);
  assert.match(js, /r\.shadowMap\.enabled=false;sun\.castShadow=false;dust\.visible=false/);
  assert.match(js, /MEASURING  ·  '\+\(mobileGPU\?30:60\)\+' FPS TARGET/);
});

test('default gamepad help matches the actual Xbox/standard button mapping', () => {
  assert.match(js, /const padBindings=\{interact:2,crouch:1,light:3,pause:9,sprint:4,fire:7,breath:10\}/);
  assert.match(js, /LB RUN  ·  L3 TOGGLE BREATH  ·  RT FLARE  ·  START PAUSE/);
});
