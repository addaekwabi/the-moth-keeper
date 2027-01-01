import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const js = readFileSync(new URL('../js/part1.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../css/game.css', import.meta.url), 'utf8');

test('critical scene textures are preloaded and the CDN connection is warmed', () => {
  assert.match(html, /rel="preconnect" href="https:\/\/cdn\.jsdelivr\.net" crossorigin/);
  for (const asset of ['wall_c.jpg', 'wall_n.jpg', 'wood_c.jpg', 'wood_n.jpg', 'marble_c.jpg', 'tile_c.jpg', 'tile_n.jpg']) {
    assert.ok(html.includes(`<link rel="preload" as="image" href="assets/tex/${asset}">`), `missing texture preload: ${asset}`);
  }
});

test('all preloaded textures and local gameplay bundles exist in the deployable tree', () => {
  const files = [
    'assets/voice.js', 'assets/track.js', 'assets/extra.js', 'assets/wolf.js', 'js/part1.js', 'css/game.css',
    'assets/tex/wall_c.jpg', 'assets/tex/wall_n.jpg', 'assets/tex/wood_c.jpg', 'assets/tex/wood_n.jpg',
    'assets/tex/marble_c.jpg', 'assets/tex/tile_c.jpg', 'assets/tex/tile_n.jpg'
  ];
  for (const file of files) assert.ok(existsSync(new URL('../' + file, import.meta.url)), `missing deploy asset: ${file}`);
});

test('gameplay script parses without syntax errors', () => {
  assert.doesNotThrow(() => execFileSync(process.execPath, ['--check', 'js/part1.js']));
});

test('HTML defers scripts in dependency order without blocking document parsing', () => {
  const files = ['assets/voice.js', 'assets/track.js', 'assets/extra.js', 'assets/wolf.js'];
  const ordered = [
    'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js',
    'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/utils/BufferGeometryUtils.js',
    'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/objects/Reflector.js',
    ...files,
    'js/part1.js'
  ];
  let previous = -1;
  for (const file of ordered) {
    const tag = `<script defer src="${file}"></script>`;
    const index = html.indexOf(tag);
    assert.ok(index > previous, `missing or out-of-order deferred script: ${file}`);
    previous = index;
  }
});

test('controller navigation includes pause menu and cinematic UI', () => {
  assert.match(js, /#menu,\.card,#cinematic-overlay,#pausemenu/);
  assert.match(js, /function pollController\(dt\)/);
  assert.match(css, /controller-focused/);
  assert.match(css, /button\.controller-focused\{outline:3px solid/);
  assert.match(js, /r\.width>0&&r\.height>0/);
  assert.match(js, /if\(edge\(0\)\|\|edge\(2\)\)\{uiFocusedButton\.click\(\)/);
});

test('mobile layout provides a landscape prompt and compact landscape action controls', () => {
  assert.match(css, /@media\s*\(orientation:\s*portrait\)\s*and\s*\(pointer:\s*coarse\)\s*\{#turn\{display:flex\}/);
  assert.match(css, /@media\s*\(orientation:\s*landscape\)\s*and\s*\(max-height:\s*520px\)/);
  for (const id of ['#x136', '#x194', '#x252', '#x310', '#x366']) assert.ok(css.includes(id), `missing mobile action control style: ${id}`);
});

test('optional FPS HUD continues updating on the animated title screen', () => {
  assert.match(js, /function titleScene\(\)[\s\S]*?fpsTick\(\);r\.render\(scene,cam\)/);
});

test('mobile and desktop FPS targets match the actual frame scheduler', () => {
  assert.match(js, /1000\/\(mobileGPU\?30:60\)/);
  assert.match(js, /target=mobileGPU\?30:60,stable=fps>=target/);
  assert.match(js, /stable\?target\+' FPS TARGET':'BELOW '\+target/);
});

test('Eli mimic boss instructions match the crouch-and-freeze attack check', () => {
  assert.match(js, /name:'The Thing Wearing Eli',tip:'Crouch and freeze when it listens\. Reach the 3 lights he left behind\.'/);
  assert.match(js, /4:\['He is listening! CROUCH and FREEZE',m=>m\|\|!crouch\]/);
});

test('Nursery boss instructions match proximity-based thread collection', () => {
  assert.match(js, /name:'The Nursery',tip:'Get close to all 3 glowing threads without being caught\.'/);
  assert.match(js, /Math\.hypot\(P\.x-n\.position\.x,P\.z-n\.position\.z\)<1\.4/);
});

test('Pale Mother boss instructions describe the actual collectible light markers', () => {
  assert.match(js, /name:'The Pale Mother',tip:'Find the 3 hanging lights around the hall, then fire your last flare\.'/);
  assert.match(js, /if\(Math\.hypot\(P\.x-n\.position\.x,P\.z-n\.position\.z\)<1\.4\)\{n\.visible=false/);
});

test('chapter-entry cinematics do not consume the later boss-reveal cutscene key', () => {
  assert.match(js, /function chapter\(n\)[\s\S]*?if\(n>0\)startCinematic\('chapter'\)/);
  assert.doesNotMatch(js, /startCinematic\(n>=4\?'boss':'chapter'\)/);
  assert.match(js, /moth-cutscene-boss-v2-'\+ch/);
  assert.match(js, /function startBoss\(\)[\s\S]*?\['Fight',\(\)=>startCinematic\('boss'\)\]/);
});

test('Eli reveal voice cue points to the existing bundled recording segment', () => {
  assert.match(js, /e:\[\[0,4\.5\]/);
  assert.match(js, /e:\['It\\u2019s me\. Turn your light off\. Please\. It hurts\.'/);
  assert.match(js, /\['Crouch and freeze','e0'\]/);
});

test('Eli mimic boss cinematic frames and animates Eli rather than the Pale Mother', () => {
  assert.match(js, /if\(kind==='boss'&&ch===4\)eliAnim\(\)/);
  assert.match(js, /kind==='boss'&&ch===4&&eliBody&&eliBody\.visible/);
  assert.match(js, /q\.kind==='boss'&&ch===4&&eliBody&&eliBody\.visible/);
  assert.match(js, /eliBody\.head\.rotation\.z=/);
  assert.match(js, /if\(b===4&&eliBody\)\{const stalk=Math\.sin\(T0\*5\.5\)/);
  assert.match(js, /eliBody\.limbs\.forEach\(\(l,i\)=>/);
  assert.match(js, /\['Crouch and freeze','e0'\]/);
  assert.match(js, /if\(kind==='boss'&&ch===4\)hush\(\)/);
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

test('secondary moth detail animation is throttled to the same mobile/desktop target', () => {
  assert.match(js, /var last=performance\.now\(\),T0=0,step=1000\/\(mobileGPU\?30:60\)/);
  assert.match(js, /if\(elapsed>=step\)\{T0\+=elapsed\*\.001;last=now/);
});

test('low-end mobile fallback only drops shadows after sustained pressure at minimum render scale', () => {
  assert.match(js, /ratio<=minRatio\+\.001&&measuredFPS<29/);
  assert.match(js, /slowTicks>=2&&!mobileEco/);
  assert.match(js, /r\.shadowMap\.enabled=false;sun\.castShadow=false;dust\.visible=false/);
  assert.match(js, /MEASURING  ·  '\+\(mobileGPU\?30:60\)\+' FPS TARGET/);
});

test('in-game controller help reflects the connected pad and custom button bindings', () => {
  assert.match(js, /const updatePadHelp=\(\)=>\{if\(padHelp\)padHelp\.textContent=/);
  for (const action of ['interact','crouch','light','sprint','breath','fire','pause']) assert.match(js, new RegExp('padName\\(padBindings\\.' + action + '\\)'));
  assert.match(js, /padLastId=p\.id;padButtons=\[\];updatePadHelp\(\)/);
  assert.match(js, /padHelp=el2\('div','padhelp'\);updatePadHelp\(\)/);
  assert.match(js, /padBindings\[k\]=i;updatePadHelp\(\)/);
});

test('gamepad prompts use PlayStation labels for Sony controllers and Xbox labels otherwise', () => {
  assert.match(js, /playstation\|dualshock\|dualsense\|054c/);
  assert.match(js, /\['✕','○','□','△','L1','R1','L2','R2','Share','Options'/);
  assert.match(js, /\['A','B','X','Y','LB','RB','LT','RT','View','Menu'/);
});

test('gamepad remapping rejects duplicate button assignments', () => {
  assert.match(js, /Object\.keys\(padBindings\)\.find\(q=>q!==k&&padBindings\[q\]===i\)/);
  assert.match(js, /Button already assigned to '\+conflict/);
});

test('default gamepad actions match the on-screen Xbox/PlayStation help and respect remapping', () => {
  assert.match(js, /const padBindings=\{interact:0,crouch:1,light:3,pause:9,sprint:4,fire:7,breath:10\}/);
  assert.match(js, /if\(edge\(padBindings\.interact\)\)\{interactDoor\(\)/);
  assert.match(js, /padName\(padBindings\.interact\)\+' INTERACT/);
  assert.match(js, /padName\(padBindings\.fire\)\+' FLARE/);
});
