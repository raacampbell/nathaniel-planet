/* Christmas on Nathaniel Planet. Live from the 14th of December to the 3rd of January (both days included, by the
   clock of whatever device it is running on). Outside those dates nothing in this file is built or drawn.
   Testing: add ?christmas=on to the address to see it at any time of year, or ?christmas=off to hide it.
   ?christmas=fireworks shows it with the New Year fireworks.

   What it adds:
   - Santa's sleigh and nine reindeer flying round the planet, dropping presents by parachute (tap one to open it).
   - The North Pole workshop, a lit-up tree and a ring of fairy lights at every town, decorated trees, patches of snow,
     and Santa hats on the volcanoes, the cacti and the ice age snowmen.
   - Fireworks over the towns, and night-time to see them by, on New Year's Eve and New Year's Day.
   - Over the screen: big snowflakes, snowdrifts that pile up in the bottom corners (tap them!), fairy lights and a robin.
   - A countdown under the title, a cracker button (jokes) and a bell button (plays Jingle Bells).

   Layout of this file:
   - isSeason() / countdownText(): the dates.
   - the words: Santa's lines, silly gifts and cracker jokes.
   - card pictures: the little animated drawings shown on the info cards.
   - makeMusicBox(): Jingle Bells, made with Web Audio.
   - makeScreenSnow(): the flat canvas in front of the planet (flakes, drifts, lights, robin, cracker).
   - makeWorld(): everything 3D. `ctx` is handed over by index.html.
   - setup(ctx): switches it all on and off at the right dates. */
(function (root) {
  'use strict';

  /* ------------------------------------------------------------------------------------------------ the dates */
  const forced = typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('christmas');   // 'on', 'off', 'fireworks' or null

  // Is it Christmas time on this date? 14 December to 3 January, both included. (Months count from 0.)
  function isSeason(date) {
    const month = date.getMonth(), day = date.getDate();
    return (month === 11 && day >= 14) || (month === 0 && day <= 3);
  }
  // Are there fireworks on this date? New Year's Eve and New Year's Day.
  function isFireworksDay(date) {
    const month = date.getMonth(), day = date.getDate();
    return (month === 11 && day === 31) || (month === 0 && day === 1);
  }
  const isLive = () => forced === 'on' || forced === 'fireworks' || (forced !== 'off' && isSeason(new Date()));

  // The line under the title: how many sleeps are left until Christmas, and then until New Year.
  function countdownText(date) {
    const month = date.getMonth(), day = date.getDate();
    const sleeps = (count, event) => count === 1 ? `🎄 1 sleep until ${event}!` : `🎄 ${count} sleeps until ${event}!`;
    if (month === 0 && day <= 3) return '🎆 Happy New Year!';
    if (month === 11 && day === 25) return '🎅 Merry Christmas!';
    if (month === 11 && day > 25) return sleeps(32 - day, 'New Year');
    if (month === 11) return sleeps(25 - day, 'Christmas');
    return '🎄 Merry Christmas!';           // only seen when testing at another time of year
  }

  /* ------------------------------------------------------------------------------------------------ the words */
  const SANTA_LINES = [
    ['Ho ho ho! Santa is doing a few practice laps. Nathaniel Planet is small, but it has a LOT of chimneys, and one of them is a volcano.', 'Watch out below! Some presents just fell out of the back. Tap one when it lands to see what is inside.'],
    ['The reindeer are called Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, Blitzen and Rudolph.', 'Rudolph goes at the front because of his bright red nose. Nobody wants to go directly behind Blitzen, because Blitzen eats a lot of sprouts.'],
    ['Santa has eaten 412 mince pies today. The sleigh is flying a little lower than it was this morning.', 'He says it is the wind. The reindeer say it is definitely wind.'],
    ['Santa waves! He has checked his list twice, and then a third time, because the penguin at Mount Sundae asked for "one million goat-proof fences".'],
  ];
  const WORKSHOP_LINES = [
    "This is Santa's Workshop, right next to the North Pole. It would be exactly ON the North Pole, but somebody had already put a pole there.",
    'The elves have been working since January. They have made 6,000 teddies, 9,000 trains and one extremely large sock. Nobody has owned up to ordering the sock.',
  ];
  // What is inside a dropped present: [picture, what it is].
  const GIFTS = [
    ['🧦', 'One left sock. The right sock has been delivered to Quonkle, where it is being shared by 4,000 frogs.'],
    ['🥦', 'A sprout. Just one. It has a little bow on it. Somebody went to a lot of trouble.'],
    ['🧸', 'A teddy bear who is better at chess than you. He is very nice about it.'],
    ['🎺', 'A trumpet! Not the musical kind. The other kind. Open a window.'],
    ['🦆', 'A rubber duck. It is the captain now.'],
    ['🧻', 'A golden toilet roll, for the fanciest of bottoms.'],
    ['🪀', 'A yo-yo that only goes yo. The elves are looking into it.'],
    ['🍮', 'A Christmas pudding that wobbles whenever somebody tells a fib.'],
    ['🎩', 'A hat for a snowman. He is already wearing two.'],
    ['🐧', 'A penguin! It has a note saying "Do not post me back. I have only just warmed up."'],
    ['🥁', 'A very loud drum. Grown-ups everywhere have gone pale.'],
    ['🧀', 'Cheese. It is wrapped beautifully. It has been in there since July.'],
    ['🦖', 'A dinosaur that roars "MERRY CHRISTMAS" and then gets a bit shy.'],
    ['📦', 'An empty box. The cat next door says it is the best present ever made.'],
  ];
  // Cracker jokes: [question, answer].
  const JOKES = [
    ['What goes "Oh, oh, oh"?', 'Santa walking backwards!'],
    ['Why was the snowman looking through a bag of carrots?', 'He was picking his nose!'],
    ['What do elves learn at school?', 'The elf-abet!'],
    ['What do snowmen eat for breakfast?', 'Snowflakes!'],
    ['Who brings presents to baby sharks?', 'Santa Jaws!'],
    ['What do you get if you eat the Christmas decorations?', 'Tinsillitis!'],
    ['What do reindeer hang on their Christmas trees?', 'Horn-aments!'],
    ['What creeps round the kitchen on Christmas Eve?', 'Mince spies!'],
    ['Why did everybody open the windows after Christmas dinner?', 'Sprouts.'],
    ['How does a snowman get to work?', 'By icicle!'],
    ['Why are Christmas trees so bad at knitting?', 'They keep dropping their needles!'],
    ['What is the best thing to put into a Christmas cake?', 'Your teeth!'],
    ['How do sheep say Merry Christmas?', 'Fleece Navidad!'],
    ['What do you call an old snowman?', 'Water!'],
  ];
  // Hands out the items of a list one after another, starting somewhere random, so nothing repeats too soon.
  function takeTurns(items) {
    let next = Math.floor(Math.random() * items.length);
    return () => items[next++ % items.length];
  }

  const LIGHT_COLORS = ['#ff4d5e', '#ffd23f', '#4be08a', '#58b7ff', '#ff8af0'];
  const randomBetween = (low, high) => low + Math.random() * (high - low);

  /* -------------------------------------------------------------------------------------- pictures on the cards */
  // Fills the 112 x 112 card picture with a night sky, a snowy hill and falling snow.
  function drawNightScene(context, t) {
    const sky = context.createLinearGradient(0, 0, 0, 112);
    sky.addColorStop(0, '#141446');
    sky.addColorStop(1, '#4a5fb0');
    context.fillStyle = sky;
    context.fillRect(0, 0, 112, 112);
    context.fillStyle = '#f4faff';
    context.beginPath(); context.ellipse(56, 114, 84, 24, 0, 0, 6.283); context.fill();
    for (let i = 0; i < 24; i++) {
      const x = (i * 37 + Math.sin(t + i) * 5) % 112, y = (t * (12 + i % 4 * 5) + i * 31) % 116;
      context.beginPath(); context.arc(x, y, 1 + i % 3 * 0.4, 0, 6.283); context.fill();
    }
  }
  // Santa's card: his jolly face, blinking, with a wobbling beard as he laughs.
  function drawSantaPicture(context, t) {
    drawNightScene(context, t);
    const laugh = Math.abs(Math.sin(t * 7)) * (t % 4 < 1.6 ? 2.5 : 0);        // he ho-ho-hos every four seconds
    const blob = (color, x, y, radiusX, radiusY) => { context.fillStyle = color; context.beginPath(); context.ellipse(x, y, radiusX, radiusY, 0, 0, 6.283); context.fill(); };
    blob('#d3202f', 56, 116, 42, 28);                                          // coat
    blob('#ffffff', 56, 74 + laugh, 27, 27);                                   // beard
    blob('#ffd0ae', 56, 55, 21, 18);                                           // face
    blob('#ff9d92', 43, 61, 5, 4); blob('#ff9d92', 69, 61, 5, 4);              // rosy cheeks
    blob('#7a1f2a', 56, 72 + laugh, 5, 1.5 + laugh * 1.3);                     // mouth
    blob('#ffffff', 48, 66, 9, 4); blob('#ffffff', 64, 66, 9, 4);              // moustache
    blob('#f59a86', 56, 60, 4.5, 4);                                           // nose
    const eyeHeight = t % 3.3 > 3.15 ? 0.4 : 2.4;                              // a blink now and then
    blob('#1c1430', 48, 52, 2, eyeHeight); blob('#1c1430', 64, 52, 2, eyeHeight);
    context.fillStyle = '#d3202f';                                             // floppy hat
    context.beginPath(); context.moveTo(33, 42); context.quadraticCurveTo(50, 2, 86, 26); context.quadraticCurveTo(72, 26, 79, 42); context.fill();
    context.fillStyle = '#ffffff';
    context.beginPath(); context.roundRect ? context.roundRect(30, 38, 52, 10, 5) : context.rect(30, 38, 52, 10); context.fill();
    blob('#ffffff', 87, 28 + Math.sin(t * 3), 6, 6);
  }
  // The workshop's card: presents trundling past on a conveyor belt while an elf bops each one with a hammer.
  function drawWorkshopPicture(context, t) {
    context.fillStyle = '#6b3a24'; context.fillRect(0, 0, 112, 112);
    context.fillStyle = '#7d4730'; for (let y = 0; y < 112; y += 22) context.fillRect(0, y, 112, 19);
    for (let i = 0; i < 8; i++) {                                               // fairy lights along the wall
      context.fillStyle = LIGHT_COLORS[(i + Math.floor(t * 3)) % 5];
      context.beginPath(); context.arc(7 + i * 14, 10 + Math.sin(i * 1.6) * 3, 3, 0, 6.283); context.fill();
    }
    const elfX = 56, elfY = 48 + Math.abs(Math.sin(t * 5)) * 2;
    context.fillStyle = '#2f9e4f'; context.beginPath(); context.ellipse(elfX, elfY + 24, 13, 18, 0, 0, 6.283); context.fill();
    context.fillStyle = '#ffd0ae';
    context.beginPath(); context.moveTo(elfX - 20, elfY - 4); context.lineTo(elfX, elfY - 5); context.lineTo(elfX + 20, elfY - 4); context.lineTo(elfX, elfY + 6); context.fill();   // pointy ears
    context.beginPath(); context.arc(elfX, elfY, 11, 0, 6.283); context.fill();
    context.fillStyle = '#d3202f'; context.beginPath(); context.moveTo(elfX - 12, elfY - 5); context.lineTo(elfX + 5, elfY - 28); context.lineTo(elfX + 12, elfY - 5); context.fill();
    context.fillStyle = '#1c1430'; for (const side of [-1, 1]) { context.beginPath(); context.arc(elfX + side * 4, elfY, 1.6, 0, 6.283); context.fill(); }
    context.strokeStyle = '#1c1430'; context.lineWidth = 1.4; context.beginPath(); context.arc(elfX, elfY + 3, 4, 0.2, 2.94); context.stroke();
    context.fillStyle = '#39405a'; context.fillRect(0, 92, 112, 20);            // the belt
    for (let i = -1; i < 4; i++) {
      const x = i * 38 + (t * 19) % 38;
      const number = ((i - Math.floor(t * 19 / 38)) % 5 + 5) % 5;               // keeps each present's colour as the belt moves
      context.fillStyle = LIGHT_COLORS[number]; context.fillRect(x, 72, 22, 20);
      context.fillStyle = '#fff'; context.fillRect(x + 9, 72, 4, 20); context.fillRect(x, 80, 22, 3);
    }
    context.save();                                                            // the hammer
    context.translate(elfX + 12, elfY + 22); context.rotate(Math.max(-0.9, Math.sin(t * 6.283) * 0.9));
    context.fillStyle = '#e8c48a'; context.fillRect(0, -2, 20, 4); context.fillStyle = '#c9ced8'; context.fillRect(17, -7, 8, 14);
    context.restore();
  }
  // A gift's card: the lid pops off a present and whatever is inside (`emoji`) bounces out of it.
  function giftPicture(emoji) {
    return (context, t) => {
      drawNightScene(context, t);
      const opened = Math.min(1, Math.max(0, (t - 0.5) * 2.2)), bounce = opened * (30 + Math.abs(Math.sin(t * 3)) * 9);
      context.font = '36px sans-serif'; context.textAlign = 'center'; context.textBaseline = 'middle';
      if (opened > 0) context.fillText(emoji, 56, 82 - bounce);
      context.fillStyle = '#d3202f'; context.fillRect(32, 70, 48, 34);
      context.fillStyle = '#ffd84d'; context.fillRect(52, 70, 8, 34);
      context.save();
      context.translate(80, 70); context.rotate(opened * 1.9 + (opened ? 0 : Math.sin(t * 40) * 0.04));     // the lid rattles, then swings open
      context.fillStyle = '#ee3a48'; context.fillRect(-52, -9, 56, 10);
      context.fillStyle = '#ffd84d'; context.fillRect(-28, -9, 8, 10);
      context.restore();
    };
  }

  /* --------------------------------------------------------------------------------------------- Jingle Bells */
  // The music box. toggle() starts or stops the tune and returns whether it is now playing; stop() stops it.
  function makeMusicBox() {
    const BEAT = 0.3;                              // seconds per crotchet
    const NOTE = { C: 523.25, D: 587.33, E: 659.25, F: 698.46, G: 783.99, g: 392.0 };
    // The chorus of Jingle Bells (1857, long out of copyright) as "note + number of beats".
    const TUNE = ('E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2 '
      + 'E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 G1 G1 F1 D1 C4').split(' ');
    let audio = null, repeatTimer = 0;
    // One bell note: a few pure tones that ring and fade.
    const bell = (frequency, when, volume) => {
      for (const [multiple, strength, seconds] of [[1, 1, 1.1], [2.01, 0.35, 0.6], [4.1, 0.12, 0.25]]) {
        const tone = audio.createOscillator(), gain = audio.createGain();
        tone.frequency.value = frequency * multiple;
        gain.gain.setValueAtTime(0.0001, when);
        gain.gain.linearRampToValueAtTime(volume * strength, when + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, when + seconds);
        tone.connect(gain).connect(audio.destination);
        tone.start(when); tone.stop(when + seconds + 0.05);
      }
    };
    // Queues up one whole go of the tune, then sets a timer to queue the next.
    const playOnce = () => {
      let when = audio.currentTime + 0.1, beats = 0;
      for (const item of TUNE) {
        const length = +item.slice(1);
        bell(NOTE[item[0]], when + beats * BEAT, 0.13);
        beats += length;
      }
      for (let beat = 0; beat < beats; beat++) bell(3100 + beat % 2 * 500, when + beat * BEAT, 0.018);       // sleigh bells on every beat
      for (let beat = 0; beat < beats; beat += 2) bell(beat % 4 ? NOTE.g / 2 : NOTE.C / 4, when + beat * BEAT, 0.09);   // a gentle oom-pah
      repeatTimer = setTimeout(playOnce, (beats + 2) * BEAT * 1000);
    };
    const stop = () => { clearTimeout(repeatTimer); if (audio) audio.close(); audio = null; };
    const toggle = () => {
      if (audio) { stop(); return false; }
      const AudioMaker = window.AudioContext || window.webkitAudioContext;
      if (!AudioMaker) return false;
      audio = new AudioMaker();
      audio.resume();                              // iPhones start audio paused, even after a tap
      playOnce();
      return true;
    };
    return { toggle, stop };
  }

  /* ------------------------------------------------------------------------------------ in front of the planet */
  let cssInjected = false;
  // Adds the Christmas stylesheet to the page (once). Everything hangs off body.xmas, so removing that class undoes it.
  function injectCSS() {
    if (cssInjected) return;
    cssInjected = true;
    const style = document.createElement('style');
    style.textContent = `
#xmasScreen{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:4;transition:opacity .8s}
#title #xmasCount{display:table;margin-top:5px;padding:2px 10px 3px;border-radius:999px;background:#1b1040b3;color:#ffe08a;font-size:15px;font-weight:600}
#xmasBar{position:fixed;left:18px;top:calc(env(safe-area-inset-top,0px) + 134px);z-index:6;display:flex;flex-direction:column;gap:8px}
#xmasBar .btn.round{background:#8f1524d9;border-color:#ffd84d;font-size:19px;line-height:1}
#xmasBar .btn.round:hover{background:#c22035}
#xmasBar .btn.round.on{background:#1f8a47}
body:not(.xmas) #xmasScreen,body:not(.xmas) #xmasBar,body:not(.xmas) #title #xmasCount,body:not(.xmas) .label.xmas{display:none}
body.xmas #title{top:32px}
body.xmas #bar{top:calc(env(safe-area-inset-top,0px) + 32px)}
body.xmas #places{top:calc(env(safe-area-inset-top,0px) + 80px)}
body.xmas #title h1{text-shadow:0 3px 0 #a3172a,0 0 18px #ff8a8a99}
body.xmas #alienBtn span,body.xmas #blackHoleBtn span{background:#1b1040d9;border-radius:999px;padding:3px 9px;bottom:10px}
body.xmas #updBtn{background:#1b1040cc}
.label.xmas{background:#d3202f;color:#fff;border-color:#fff;box-shadow:0 2px 0 #7a0f1b;font-size:15px}
/* the invasion and the black hole are their own shows: put the snow away while they are on */
body.invading #xmasScreen,body.bh-active #xmasScreen{opacity:0}
body.invading #xmasBar,body.bh-active #xmasBar,body.bh-active .label.xmas{display:none}`;
    document.head.appendChild(style);
  }

  // Draws one big six-armed snowflake on its own little canvas, to be stamped on the screen many times.
  // `style` (0 to 3) changes how the arms branch.
  function makeFlakeStamp(style) {
    const SIZE = 96, stamp = document.createElement('canvas');
    stamp.width = stamp.height = SIZE;
    const pen = stamp.getContext('2d');
    pen.translate(SIZE / 2, SIZE / 2);
    pen.lineCap = 'round';
    // Two passes: a soft blue edge first, so the flake still shows up against snow, then white on top.
    for (const [color, extraWidth] of [['#6fa8e8', 4], ['#ffffff', 0]]) {
      pen.strokeStyle = pen.fillStyle = color;
      for (let arm = 0; arm < 6; arm++) {
        pen.lineWidth = 5 + extraWidth;
        pen.beginPath(); pen.moveTo(0, 0); pen.lineTo(0, -40); pen.stroke();
        pen.lineWidth = 4 + extraWidth;
        for (const along of [[-18, -30], [-26], [-14, -23, -32], [-32]][style]) {
          const reach = style === 2 ? 7 : 11;
          pen.beginPath(); pen.moveTo(-reach, along - reach * 0.8); pen.lineTo(0, along); pen.lineTo(reach, along - reach * 0.8); pen.stroke();
        }
        if (style % 2) { pen.beginPath(); pen.arc(0, -38, 4 + extraWidth / 2, 0, 6.283); pen.fill(); }
        pen.rotate(Math.PI / 3);
      }
      pen.beginPath(); pen.arc(0, 0, (style === 3 ? 11 : 7) + extraWidth / 2, 0, 6.283); pen.fill();
    }
    return stamp;
  }

  /* The see-through canvas in front of the planet. Returns { step(t, dt), tap(x, y), pullCracker(whenDone), fillDrifts() }. */
  function makeScreenSnow() {
    const canvas = document.createElement('canvas');
    canvas.id = 'xmasScreen';
    document.body.appendChild(canvas);
    const pen = canvas.getContext('2d'), stamps = [0, 1, 2, 3].map(makeFlakeStamp);
    const COLUMN = 5;                 // width in pixels of one column of the snowdrifts
    let width = 0, height = 0, flakes = [], bits = [];     // bits: little pieces of snow or confetti thrown about by a poof or a cracker
    let depth = new Float32Array(1), fullDepth = depth;    // snow depth now, and the depth it is piling up towards, for each column
    let season = 0.15;                // how far the drifts have built up: 0.15 when you arrive, 1 after about four minutes
    let cracker = null;               // the cracker being pulled ({ age, whenDone }), or null

    // Puts a flake at a random spot: above the screen, or anywhere on it for the first fill.
    const resetFlake = (flake, anywhere) => {
      const size = Math.random() < 0.25 ? randomBetween(34, 52) : randomBetween(14, 30);
      return Object.assign(flake, { size, x: randomBetween(-20, width + 20), y: anywhere ? randomBetween(-40, height) : -size, speed: 22 + size * 1.5,
        sway: randomBetween(8, 26), phase: Math.random() * 6.28, spin: randomBetween(-0.7, 0.7), stamp: stamps[Math.floor(Math.random() * 4)] });
    };

    // Matches the canvas to the window, and works out the shape of a full snowdrift in each bottom corner.
    function resize() {
      const oldDepth = depth, oldWidth = width;
      width = innerWidth; height = innerHeight;
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = width * ratio; canvas.height = height * ratio;
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      const columns = Math.ceil(width / COLUMN) + 2, driftWidth = Math.min(width * 0.4, 460), driftHeight = Math.min(height * 0.27, 210);
      fullDepth = new Float32Array(columns);
      for (let i = 0; i < columns; i++) {
        const x = i * COLUMN, fromLeft = Math.max(0, 1 - x / driftWidth), fromRight = Math.max(0, 1 - (width - x) / driftWidth);
        const bumps = 1 + 0.10 * Math.sin(x * 0.031) + 0.05 * Math.sin(x * 0.083 + 1);
        fullDepth[i] = (Math.pow(fromLeft, 1.9) + 0.88 * Math.pow(fromRight, 1.7)) * driftHeight * bumps + 5 + 2 * Math.sin(x * 0.02);
      }
      // Turning a phone round keeps the snow that is already there, stretched to the new width.
      depth = fullDepth.map((full, i) => oldWidth ? Math.min(full, oldDepth[Math.min(oldDepth.length - 1, Math.floor(i / columns * oldDepth.length))]) : full * season);
      const count = Math.round(Math.min(60, Math.max(24, width * height / 20000)));
      flakes = Array.from({ length: count }, () => resetFlake({}, true));
    }
    addEventListener('resize', resize);
    resize();

    const depthAt = x => depth[Math.min(depth.length - 1, Math.max(0, Math.round(x / COLUMN)))];
    // A flake has landed at `x`: leave a small soft lump there, unless the drift is already full.
    function addLump(x, size) {
      const centre = Math.round(x / COLUMN), reach = Math.ceil(size / COLUMN);
      for (let i = Math.max(0, centre - reach); i <= Math.min(depth.length - 1, centre + reach); i++) {
        const lump = size * 0.13 * (0.5 + 0.5 * Math.cos((i - centre) / (reach + 1) * Math.PI));
        depth[i] = Math.min(Math.max(depth[i], fullDepth[i] * 1.05), depth[i] + lump);
      }
    }
    // Throws `count` bits up from (x, y): white snow, or paper confetti when `colors` is given.
    function throwBits(x, y, count, colors) {
      for (let i = 0; i < count; i++) {
        const direction = colors ? Math.random() * 6.283 : randomBetween(-2.7, -0.44), speed = randomBetween(80, 420);
        bits.push({ x, y, vx: Math.cos(direction) * speed, vy: Math.sin(direction) * speed - (colors ? 120 : 0), size: randomBetween(3, 8), life: randomBetween(0.8, 1.8),
          color: colors ? colors[i % colors.length] : '#ffffff', paper: !!colors, turn: Math.random() * 6 });
      }
    }
    // Tapping a snowdrift goes POOF: snow flies up and leaves a dent, which slowly fills in. Returns true if there was snow there.
    function tap(x, y) {
      if (depthAt(x) < 18 || y < height - depthAt(x)) return false;
      throwBits(x, height - depthAt(x), 46);
      for (let i = 0; i < depth.length; i++) depth[i] *= 1 - 0.8 * Math.exp(-(((i * COLUMN - x) / 60) ** 2));
      return true;
    }

    // The string of fairy lights along the top of the screen.
    function drawLights(t) {
      const swags = Math.max(2, Math.round(width / 190)), swagWidth = width / swags;
      const wireY = x => { const along = (x / swagWidth) % 1; return 3 + 13 * 4 * along * (1 - along); };
      pen.strokeStyle = '#1f6b3a'; pen.lineWidth = 2.5;
      pen.beginPath();
      for (let x = 0; x <= width + 6; x += 6) pen.lineTo(x, wireY(x));
      pen.stroke();
      const bulbs = Math.round(width / 32);
      for (let i = 0; i < bulbs; i++) {
        const x = (i + 0.5) * width / bulbs, y = wireY(x) + 7, glow = 0.55 + 0.45 * Math.sin(t * 2.6 + i * 2.1);
        pen.fillStyle = LIGHT_COLORS[i % 5];
        pen.globalAlpha = glow * 0.35;
        pen.beginPath(); pen.arc(x, y, 11, 0, 6.283); pen.fill();
        pen.globalAlpha = 0.55 + glow * 0.45;
        pen.beginPath(); pen.ellipse(x, y, 4, 6, 0, 0, 6.283); pen.fill();
      }
      pen.globalAlpha = 1;
    }
    // A robin who arrives once the right-hand drift is a decent size, and hops about on it.
    function drawRobin(t) {
      const x = width - Math.min(125, width * 0.27), ground = height - depthAt(x);
      if (depthAt(x) < fullDepth[Math.round(x / COLUMN)] * 0.35) return;
      const hop = Math.max(0, Math.sin(t * 5)) * (t % 6 < 1.9 ? 9 : 0), peck = t % 6 > 4.4 && t % 6 < 5.2 ? Math.abs(Math.sin(t * 12)) * 0.5 : 0;
      pen.save();
      pen.translate(x, ground - 12 - hop);
      pen.scale(Math.floor(t / 6) % 2 ? 1 : -1, 1);                // faces the other way every six seconds
      pen.strokeStyle = '#5a3a22'; pen.lineWidth = 1.8;
      pen.beginPath(); pen.moveTo(-2, 8); pen.lineTo(-2, 14); pen.moveTo(3, 8); pen.lineTo(3, 14); pen.stroke();
      pen.rotate(peck);
      const blob = (color, blobX, blobY, radiusX, radiusY) => { pen.fillStyle = color; pen.beginPath(); pen.ellipse(blobX, blobY, radiusX, radiusY, 0, 0, 6.283); pen.fill(); };
      pen.fillStyle = '#6d4a30'; pen.beginPath(); pen.moveTo(-8, 0); pen.lineTo(-21, -5); pen.lineTo(-19, 3); pen.fill();     // tail
      blob('#83593a', 0, 0, 12, 10); blob('#f6ead8', 3, 5, 7, 4.5); blob('#83593a', 7, -8, 7.5, 7); blob('#f0562a', 8, -2, 6.5, 7);
      blob('#1c1430', 10, -9, 1.5, 1.5);
      pen.fillStyle = '#e8a02a'; pen.beginPath(); pen.moveTo(13.5, -9); pen.lineTo(19, -7); pen.lineTo(13.5, -5.5); pen.fill();
      pen.restore();
    }
    // The cracker in the middle of the screen: it is tugged back and forth for a second, then BANG.
    function drawCracker(dt) {
      cracker.age += dt;
      const middleX = width / 2, middleY = height * 0.42, tug = Math.sin(cracker.age * 26) * 7 * cracker.age;
      if (cracker.age > 1.1 && !cracker.banged) { cracker.banged = true; throwBits(middleX, middleY, 110, LIGHT_COLORS); cracker.whenDone(); }
      const gap = cracker.banged ? 30 + (cracker.age - 1.1) * 420 : 0;
      for (const side of [-1, 1]) {
        pen.save();
        pen.translate(middleX + side * gap + tug * (cracker.banged ? 0 : 1), middleY + (cracker.banged ? (cracker.age - 1.1) ** 2 * 500 : 0));
        pen.scale(side, 1); pen.rotate(cracker.banged ? (cracker.age - 1.1) * 2 : 0);
        pen.fillStyle = '#d3202f'; pen.fillRect(0, -24, 58, 48);
        pen.fillStyle = '#ffd84d'; pen.fillRect(46, -24, 8, 48);
        pen.fillStyle = '#1f8a47'; pen.beginPath(); pen.moveTo(58, -9); pen.lineTo(104, -27); pen.lineTo(96, 0); pen.lineTo(104, 27); pen.lineTo(58, 9); pen.fill();
        pen.restore();
      }
      if (!cracker.banged) { pen.fillStyle = '#ffd84d'; pen.font = '30px sans-serif'; pen.textAlign = 'center'; pen.textBaseline = 'middle'; pen.fillText('★', middleX + tug, middleY); }
      else if (cracker.age < 1.6) {
        pen.fillStyle = '#ffd84d'; pen.strokeStyle = '#7a0f1b'; pen.lineWidth = 8; pen.lineJoin = 'round';
        pen.font = "600 64px Fredoka, 'Comic Sans MS', sans-serif"; pen.textAlign = 'center'; pen.textBaseline = 'middle';
        pen.strokeText('BANG!', middleX, middleY); pen.fillText('BANG!', middleX, middleY);
      }
      if (cracker.age > 2.6) cracker = null;
    }

    // One frame: move the flakes and bits, pile up the snow, and draw the lot.
    function step(t, dt) {
      pen.clearRect(0, 0, width, height);
      const wind = Math.sin(t * 0.13) * 16 + Math.sin(t * 0.41) * 7;
      for (const flake of flakes) {
        flake.y += flake.speed * dt;
        flake.x += (wind + Math.cos(t * 0.9 + flake.phase) * flake.sway) * dt;
        if (flake.y > height - depthAt(flake.x) + flake.size * 0.1) { addLump(flake.x, flake.size); resetFlake(flake, false); }
        pen.save();
        pen.globalAlpha = flake.size > 30 ? 0.95 : 0.8;
        pen.translate(flake.x, flake.y);
        pen.rotate(flake.phase + t * flake.spin);
        pen.drawImage(flake.stamp, -flake.size / 2, -flake.size / 2, flake.size, flake.size);
        pen.restore();
      }
      season = Math.min(1, season + dt / 280);
      const settle = Math.min(1, dt * 0.07);
      for (let i = 0; i < depth.length; i++) depth[i] += (fullDepth[i] * season - depth[i]) * (depth[i] < fullDepth[i] * season ? settle : settle * 0.3);
      for (let i = 1; i < depth.length - 1; i++) depth[i] += ((depth[i - 1] + depth[i + 1]) / 2 - depth[i]) * Math.min(1, dt * 3);   // lumps slump and smooth out

      drawRobin(t);
      const shade = pen.createLinearGradient(0, height - Math.min(height * 0.27, 210), 0, height);
      shade.addColorStop(0, '#ffffff'); shade.addColorStop(1, '#c3dcf8');
      pen.fillStyle = shade; pen.strokeStyle = '#8db9ea'; pen.lineWidth = 2.5;
      pen.beginPath(); pen.moveTo(-10, height + 10);
      for (let i = 0; i < depth.length; i++) pen.lineTo(i * COLUMN, height - depth[i]);
      pen.lineTo(width + 20, height + 10); pen.closePath(); pen.fill(); pen.stroke();
      pen.fillStyle = '#ffffff';                                    // glints that come and go in the drifts
      for (let i = 0; i < 26; i++) {
        const x = i % 2 ? i * 11 : width - i * 11, below = 10 + (i * 53) % 90;
        if (depthAt(x) < below + 6) continue;
        pen.globalAlpha = Math.max(0, Math.sin(t * 1.7 + i * 2.4));
        pen.beginPath(); pen.arc(x, height - depthAt(x) + below, 2, 0, 6.283); pen.fill();
      }
      pen.globalAlpha = 1;

      drawLights(t);
      if (cracker) drawCracker(dt);
      bits = bits.filter(bit => (bit.life -= dt) > 0);
      for (const bit of bits) {
        bit.vy += (bit.paper ? 260 : 620) * dt;
        bit.vx *= 1 - dt * (bit.paper ? 1.6 : 0.5);
        bit.x += bit.vx * dt; bit.y += bit.vy * dt;
        pen.globalAlpha = Math.min(1, bit.life * 2.5);
        pen.fillStyle = bit.color;
        if (bit.paper) { pen.save(); pen.translate(bit.x, bit.y); pen.rotate(bit.turn + t * 5); pen.fillRect(-bit.size / 2, -bit.size / 4, bit.size, bit.size / 2); pen.restore(); }
        else { pen.beginPath(); pen.arc(bit.x, bit.y, bit.size / 2, 0, 6.283); pen.fill(); }
      }
      pen.globalAlpha = 1;
    }
    return { step, tap, pullCracker(whenDone) { if (!cracker) cracker = { age: 0, banged: false, whenDone }; },
      fillDrifts() { season = 1; depth = fullDepth.slice(); } };     // fillDrifts is for testing: four minutes of snow at once
  }

  /* -------------------------------------------------------------------------------------------- on the planet */
  /* Builds all the 3D things and returns { setVisible(on), step(t, dt), santa, workshop, dropPresent(), presents }. `ctx` holds: T, planetGroup, tickers,
     P (the planet's shape), K, TOWN_S, cities, volcanoes, mountains (directions), snowmen, treeSets, toon, withInk, inkMat, mergeParts, makeBaker,
     partShader, placeOnSurface, renderer, camera, pickables, addLabel, select, snow (shader value), lights (the sun and the all-round light), and getAge(). */
  function makeWorld(ctx) {
    const { T, K, toon, withInk, placeOnSurface, cities } = ctx;
    const world = new T.Group();                  // everything Christmassy that stands on or flies round the planet
    ctx.planetGroup.add(world);
    const RED = 0xd3202f, WHITE = 0xffffff, GOLD = 0xffd84d, GREEN = 0x1f8a47, BROWN = 0x8a5a34, SKIN = 0xffd0ae;

    /* --- modelling helpers --- */
    // Adds a cartoon part to `group` at (x, y, z). `ink` is the outline's scale (leave out for no outline).
    const part = (group, geometry, color, x, y, z, ink) => {
      const mesh = new T.Mesh(geometry, toon(color));
      mesh.position.set(x, y, z);
      group.add(ink ? withInk(mesh, ink) : mesh);
      return mesh;
    };
    const ball = (radius, scaleX, scaleY, scaleZ) => new T.SphereGeometry(radius, 12, 9).scale(scaleX || 1, scaleY || 1, scaleZ || 1);
    // Squashes a group of many small meshes into just two (colours + outlines), which is much quicker to draw.
    const bake = group => {
      const baker = ctx.makeBaker(), baked = new T.Group();
      baker.add(group);
      baker.finish(baked);
      return baked;
    };
    // A rod with a radius of `thickness` from point `from` to point `to` (both [x, y, z]).
    const rod = (group, from, to, thickness, color) => {
      const start = new T.Vector3(...from), along = new T.Vector3(...to).sub(start);
      const mesh = part(group, new T.CylinderGeometry(thickness, thickness, along.length(), 6), color, 0, 0, 0);
      mesh.position.copy(start).addScaledVector(along, 0.5);
      mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), along.normalize());
      return mesh;
    };
    // A floppy Santa hat: brim radius 1, sitting on y = 0, about 2 tall.
    const makeHat = () => {
      const hat = new T.Group(), cone = new T.ConeGeometry(0.95, 2.3, 16, 8).translate(0, 1.15, 0), points = cone.attributes.position;
      for (let i = 0; i < points.count; i++) {                        // bend the tip over to one side
        const upward = Math.max(0, points.getY(i) / 2.3);
        points.setXYZ(i, points.getX(i) + upward ** 2.4 * 1.0, points.getY(i) - upward ** 3 * 0.55, points.getZ(i));
      }
      cone.computeVertexNormals();
      part(hat, cone, RED, 0, 0, 0, 1.06);
      part(hat, new T.TorusGeometry(0.92, 0.23, 8, 20).rotateX(Math.PI / 2), WHITE, 0, 0.1, 0, 1.05);
      part(hat, ball(0.32), WHITE, 1.05, 1.72, 0, 1.12);
      return bake(hat);
    };
    // Two directions along the ground at `n`, at right angles.
    const tangents = n => {
      const east = new T.Vector3().crossVectors(n, Math.abs(n.y) > 0.9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0)).normalize();
      return [east, new T.Vector3().crossVectors(n, east)];
    };
    // The spot `distance` radians from `n` in compass direction `compass`.
    const spotNear = (n, frame, compass, distance) => n.clone().multiplyScalar(Math.cos(distance))
      .addScaledVector(frame[0], Math.cos(compass) * Math.sin(distance)).addScaledVector(frame[1], Math.sin(compass) * Math.sin(distance)).normalize();
    const isLand = n => ctx.P.isLand([n.x, n.y, n.z]);
    // Makes `object` tappable: an invisible sphere round it, `radius` in the object's own units and centred `up` above its feet.
    const makeTappable = (object, radius, up, info) => {
      const hit = new T.Mesh(new T.SphereGeometry(radius, 8, 6), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
      hit.position.y = up;
      hit.userData = { kind: 'xmas', ref: info };
      object.add(hit);
      ctx.pickables.push(hit);
    };

    /* --- Santa, his sleigh and nine reindeer. Everything faces +x, with y up. --- */
    const SLEIGH_SCALE = 0.03, REINDEER_COUNT = 9;
    const sleighTeam = new T.Group(), sleighInner = new T.Group();       // the inner group bobs and rocks inside the outer one
    sleighInner.scale.setScalar(SLEIGH_SCALE);
    sleighTeam.add(sleighInner);
    world.add(sleighTeam);
    const waveArm = new T.Group();
    {
      const sleigh = new T.Group();
      part(sleigh, new T.BoxGeometry(1.7, 0.5, 1), RED, 0, 0.55, 0, 1.07);
      part(sleigh, new T.BoxGeometry(0.22, 0.75, 1), RED, -0.8, 0.95, 0, 1.08).rotation.z = 0.2;                                 // the high back
      part(sleigh, new T.CylinderGeometry(0.42, 0.42, 1, 14).rotateX(Math.PI / 2), RED, 0.88, 0.72, 0, 1.07);                    // the curled front
      part(sleigh, new T.BoxGeometry(1.75, 0.09, 1.06), GOLD, 0, 0.8, 0);
      for (const side of [-1, 1]) {
        rod(sleigh, [-1.1, 0.08, side * 0.42], [1.1, 0.08, side * 0.42], 0.06, GOLD);
        part(sleigh, new T.TorusGeometry(0.28, 0.06, 6, 12, Math.PI).rotateZ(-Math.PI / 2), GOLD, 1.1, 0.36, side * 0.42);       // the runner's curl
        for (const x of [-0.6, 0.6]) rod(sleigh, [x, 0.08, side * 0.42], [x, 0.4, side * 0.42], 0.045, GOLD);
        rod(sleigh, [1.1, 0.8, side * 0.2], [8.0, 0.95, side * 0.1], 0.022, 0x5a2a1a);                                          // reins
      }
      part(sleigh, ball(0.55, 1, 1.05, 0.85), GREEN, -0.5, 1.15, 0, 1.07);                                                       // the sack
      part(sleigh, new T.TorusGeometry(0.2, 0.07, 6, 12).rotateX(Math.PI / 2), GOLD, -0.5, 1.72, 0);
      for (const [x, y, z, color] of [[-0.75, 1.65, 0.25, 0x58b7ff], [-0.3, 1.62, -0.28, 0xff8af0], [-0.6, 1.75, -0.1, GOLD]]) part(sleigh, new T.BoxGeometry(0.3, 0.3, 0.3), color, x, y, z, 1.12);
      // Santa himself
      part(sleigh, ball(0.42, 1, 1.05, 1), RED, 0.32, 1.12, 0, 1.08);
      part(sleigh, new T.TorusGeometry(0.4, 0.05, 6, 16).rotateX(Math.PI / 2), 0x1c1430, 0.32, 1.05, 0);
      part(sleigh, ball(0.27), SKIN, 0.36, 1.68, 0, 1.1);
      part(sleigh, ball(0.25, 0.8, 1.1, 1.05), WHITE, 0.5, 1.5, 0);                                                              // beard
      part(sleigh, ball(0.07), 0xf59a86, 0.65, 1.7, 0);
      for (const side of [-1, 1]) part(sleigh, ball(0.04), 0x1c1430, 0.6, 1.78, side * 0.1);
      const santaHat = makeHat();
      santaHat.scale.setScalar(0.29); santaHat.position.set(0.33, 1.85, 0); santaHat.rotation.y = Math.PI;
      sleigh.add(santaHat);
      sleighInner.add(bakeWithColours(sleigh));
      part(waveArm, new T.CylinderGeometry(0.11, 0.13, 0.5, 8).translate(0, 0.25, 0), RED, 0, 0, 0, 1.12);
      part(waveArm, ball(0.12), WHITE, 0, 0.55, 0, 1.12);
      waveArm.position.set(0.32, 1.3, 0.34);
      sleighInner.add(waveArm);
    }
    // bake(), but for groups that already contain baked (vertex-coloured) pieces such as the hat, which must stay as they are.
    function bakeWithColours(group) {
      const readyMade = group.children.filter(child => child.isGroup);
      readyMade.forEach(child => group.remove(child));
      const baked = bake(group);
      readyMade.forEach(child => baked.add(child));
      return baked;
    }
    // The reindeer share one body and two sets of legs (front-left with back-right, and the other two), so galloping is just rocking the sets.
    const reindeer = [];
    {
      const body = new T.Group();
      part(body, ball(0.34, 1.45, 0.85, 0.75), BROWN, 0, 0.85, 0, 1.08);
      part(body, ball(0.1), 0xf6ead8, -0.5, 0.98, 0);                                    // tail
      rod(body, [0.35, 0.95, 0], [0.62, 1.38, 0], 0.13, BROWN);
      part(body, ball(0.2, 1.35, 0.9, 0.85), BROWN, 0.74, 1.45, 0, 1.1);
      part(body, new T.TorusGeometry(0.17, 0.05, 6, 12).rotateX(Math.PI / 2 - 0.5), RED, 0.48, 1.15, 0);     // collar
      for (const side of [-1, 1]) {
        part(body, ball(0.035), 0x1c1430, 0.84, 1.53, side * 0.13);
        rod(body, [0.64, 1.58, side * 0.08], [0.5, 2.0, side * 0.3], 0.035, 0xd9b98a);   // antlers
        rod(body, [0.57, 1.8, side * 0.19], [0.75, 2.02, side * 0.26], 0.028, 0xd9b98a);
        rod(body, [0.53, 1.92, side * 0.26], [0.33, 2.08, side * 0.3], 0.028, 0xd9b98a);
      }
      const legPair = frontSide => {
        const legs = new T.Group();
        // Measured down from hip height (y = 0 here), so that rocking the set swings the feet and not the body.
        for (const [x, z] of [[0.32, frontSide * 0.15], [-0.32, -frontSide * 0.15]]) { rod(legs, [x, 0, z], [x, -0.55, z], 0.06, BROWN); rod(legs, [x, -0.55, z], [x, -0.67, z], 0.07, 0x3a2416); }
        return legs;
      };
      const bakedBody = bake(body), legMeshes = [legPair(1), legPair(-1)].map(bake);
      for (let i = 0; i < REINDEER_COUNT; i++) {
        const animal = new T.Group(), legs = legMeshes.map(mesh => mesh.clone());
        legs.forEach(set => { set.position.y = 0.75; });
        animal.add(bakedBody.clone(), ...legs);
        const isRudolph = i === REINDEER_COUNT - 1;
        animal.position.set(2.2 + Math.floor(i / 2) * 1.45, 0, isRudolph ? 0 : i % 2 ? 0.42 : -0.42);
        const nose = new T.Mesh(ball(isRudolph ? 0.1 : 0.055), new T.MeshBasicMaterial({ color: isRudolph ? 0xff2030 : 0x2a1a14 }));
        nose.position.set(1.03, 1.44, 0);
        animal.add(nose);
        sleighInner.add(animal);
        reindeer.push({ animal, legs, phase: i * 1.1 });
      }
    }
    // Rudolph's nose shines: a soft red glow that always faces the camera.
    const glowTexture = (() => {
      const canvas = document.createElement('canvas'); canvas.width = canvas.height = 64;
      const pen = canvas.getContext('2d'), fade = pen.createRadialGradient(32, 32, 0, 32, 32, 32);
      fade.addColorStop(0, 'rgba(255,255,255,1)'); fade.addColorStop(0.3, 'rgba(255,255,255,.45)'); fade.addColorStop(1, 'rgba(255,255,255,0)');
      pen.fillStyle = fade; pen.fillRect(0, 0, 64, 64);
      return new T.CanvasTexture(canvas);
    })();
    const noseGlow = new T.Sprite(new T.SpriteMaterial({ map: glowTexture, color: 0xff3040, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
    noseGlow.position.set(1.05, 1.44, 0);
    reindeer[REINDEER_COUNT - 1].animal.add(noseGlow);
    for (const child of sleighInner.children) child.position.x -= 3.6;       // centre the whole team on the group's middle

    /* --- a trail of gold sparkles behind the sleigh --- */
    const SPARKLES = 150, sparkleLife = new Float32Array(SPARKLES), sparkleData = { position: new Float32Array(SPARKLES * 3), color: new Float32Array(SPARKLES * 3), size: new Float32Array(SPARKLES), alpha: new Float32Array(SPARKLES) };
    const sparkleGeometry = new T.BufferGeometry(), sparkleMaterial = ctx.partShader(T.NormalBlending);
    for (const name in sparkleData) sparkleGeometry.setAttribute(name, new T.BufferAttribute(sparkleData[name], sparkleData[name].length / SPARKLES));
    const sparkles = new T.Points(sparkleGeometry, sparkleMaterial);
    sparkles.frustumCulled = false;
    world.add(sparkles);
    let nextSparkle = 0, sparklesOwed = 0;
    const sparkleColors = [new T.Color(0xffd84d), new T.Color(0xfffbe0), new T.Color(0xffb020)], tailPosition = new T.Vector3();
    function stepSparkles(dt) {
      sparkleMaterial.uniforms.uScale.value = innerHeight * 0.5 * ctx.renderer.getPixelRatio() / Math.tan(ctx.camera.fov * Math.PI / 360) / 2.3;
      for (sparklesOwed += dt * 60; sparklesOwed >= 1; sparklesOwed--) {
        const i = nextSparkle = (nextSparkle + 1) % SPARKLES;
        tailPosition.set(-4.4, randomBetween(0.1, 1), randomBetween(-0.5, 0.5));
        sleighInner.localToWorld(tailPosition);
        ctx.planetGroup.worldToLocal(tailPosition);
        tailPosition.toArray(sparkleData.position, i * 3);
        sparkleColors[i % 3].toArray(sparkleData.color, i * 3);
        sparkleLife[i] = 2.4;
        sparkleData.size[i] = randomBetween(0.016, 0.036);
      }
      for (let i = 0; i < SPARKLES; i++) {
        sparkleLife[i] -= dt;
        sparkleData.alpha[i] = Math.max(0, sparkleLife[i] / 2.4) * (0.6 + 0.4 * Math.sin(sparkleLife[i] * 14 + i));     // fade and twinkle
        for (let axis = 0; axis < 3; axis++) sparkleData.position[i * 3 + axis] *= 1 - dt * 0.006;                       // sink gently
      }
      for (const name in sparkleData) sparkleGeometry.attributes[name].needsUpdate = true;
    }

    /* --- Santa's flight --- */
    const FLIGHT_RADIUS = 1.13;
    const nextSantaLines = takeTurns(SANTA_LINES);
    let hohoTimeLeft = 0, extraPresents = 0;       // seconds the "Ho ho ho!" label stays up; presents still to be thrown out after a tap
    const santa = { name: "Santa's Sleigh", n: new T.Vector3(0, 0, 1), dist: 1.72,
      tap() { hohoTimeLeft = 3.5; extraPresents = 5; return { title: 'Ho ho ho!', text: nextSantaLines(), picture: drawSantaPicture }; } };
    santa.label = ctx.addLabel('Santa', santa.n, 1.2, 'xmas', () => ctx.select('xmas', santa));
    makeTappable(sleighInner, 3.2, 0.9, santa);
    const forward = new T.Vector3(), side = new T.Vector3(), turn = new T.Matrix4();
    // Where Santa is `time` seconds into his flight: round and round, weaving between the far north and the far south.
    const santaDirection = (time, out) => {
      const longitude = 0.75 + time * 0.085, latitude = 0.25 + Math.sin(time * 0.061) * 0.8;
      return out.set(Math.cos(latitude) * Math.cos(longitude), Math.sin(latitude), Math.cos(latitude) * Math.sin(longitude));
    };
    function stepSanta(t, dt) {
      santaDirection(t, santa.n);
      santaDirection(t + 0.1, forward).sub(santa.n);
      forward.addScaledVector(santa.n, -forward.dot(santa.n)).normalize();
      side.crossVectors(forward, santa.n);
      turn.makeBasis(forward, santa.n, side);
      sleighTeam.quaternion.setFromRotationMatrix(turn);
      sleighTeam.position.copy(santa.n).multiplyScalar(FLIGHT_RADIUS + Math.sin(t * 1.3) * 0.006);
      sleighInner.rotation.z = Math.sin(t * 1.3 + 1.2) * 0.05;
      sleighInner.rotation.x = Math.sin(t * 0.9) * 0.08;
      waveArm.rotation.x = 0.5 + Math.sin(t * 7) * 0.45;
      for (const { animal, legs, phase } of reindeer) {
        animal.position.y = Math.sin(t * 9 + phase) * 0.08;
        legs[0].rotation.z = Math.sin(t * 9 + phase) * 0.28;
        legs[1].rotation.z = -legs[0].rotation.z;
      }
      noseGlow.scale.setScalar(1.3 + Math.sin(t * 5) * 0.3);
      santa.label.pos.copy(santa.n).multiplyScalar(FLIGHT_RADIUS + 0.09);
      santa.label.n.copy(santa.n);
      hohoTimeLeft -= dt;
      const labelText = hohoTimeLeft > 0 ? 'Ho ho ho!' : 'Santa';
      if (santa.label.el.textContent !== labelText) santa.label.el.textContent = labelText;
      stepSparkles(dt);
    }

    /* --- presents on parachutes --- */
    const PRESENT_SCALE = 0.011, presents = [], nextGift = takeTurns(GIFTS);
    let openedCount = 0, untilNextPresent = 2;
    for (let i = 0; i < 18; i++) {
      const present = new T.Group(), box = new T.Group(), boxColor = [RED, 0x58b7ff, GREEN, 0x9b5de5, 0xff8a3d][i % 5];
      part(box, new T.BoxGeometry(1, 0.85, 1), boxColor, 0, 0.42, 0, 1.12);
      part(box, new T.BoxGeometry(1.04, 0.88, 0.22), GOLD, 0, 0.42, 0);
      part(box, new T.BoxGeometry(0.22, 0.88, 1.04), GOLD, 0, 0.42, 0);
      for (const turned of [-1, 1]) part(box, new T.TorusGeometry(0.2, 0.07, 6, 10), GOLD, turned * 0.2, 1.02, 0).rotation.z = turned * 0.5;     // the bow
      const parachute = new T.Group(), canopy = part(parachute, new T.SphereGeometry(1.25, 14, 6, 0, 6.283, 0, 1.3), i % 2 ? WHITE : RED, 0, 1.9, 0);
      canopy.material.side = T.DoubleSide;
      for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) rod(parachute, [x * 0.1, 0.95, z * 0.1], [x * 1.18, 2.2, z * 1.18], 0.025, 0xeeeeee);
      present.add(bake(box), parachute);
      present.visible = false;
      world.add(present);
      const info = { group: present, parachute, n: new T.Vector3(0, 1, 0), dist: 1.3, state: 'waiting', height: 0, timeLeft: 0, phase: i,
        tap() {
          const [emoji, words] = nextGift();
          openedCount++;
          info.opened = true;
          info.timeLeft = Math.min(info.timeLeft, 4);          // an opened present disappears soon after
          return { title: "It's a present!", text: [words, openedCount === 1 ? 'That is your first present. Santa keeps dropping more!' : `Presents opened: ${openedCount}`], picture: giftPicture(emoji) };
        } };
      makeTappable(present, 1.7, 0.8, info);
      presents.push(info);
    }
    // Drops a present from the sleigh, if there is land below and a spare present to drop.
    function dropPresent() {
      const info = presents.find(other => other.state === 'waiting');
      if (!info) return false;
      const landing = santa.n.clone().add(new T.Vector3(randomBetween(-1, 1), randomBetween(-1, 1), randomBetween(-1, 1)).multiplyScalar(0.05)).normalize();
      if (!isLand(landing)) return false;
      info.n.copy(landing);
      Object.assign(info, { state: 'falling', height: FLIGHT_RADIUS - 1.01, timeLeft: 70, opened: false });
      info.group.visible = info.parachute.visible = true;
      return true;
    }
    function stepPresents(t, dt) {
      untilNextPresent -= dt;
      if (untilNextPresent <= 0) {
        dropPresent();
        if (extraPresents > 0) extraPresents--;
        untilNextPresent = extraPresents > 0 ? 0.35 : randomBetween(3, 6);
      } else if (extraPresents === 5) untilNextPresent = Math.min(untilNextPresent, 0.35);       // he was just tapped: start throwing now
      for (const info of presents) {
        if (info.state === 'waiting') continue;
        info.timeLeft -= dt;
        if (info.timeLeft <= 0) { info.state = 'waiting'; info.group.visible = false; continue; }
        const falling = info.state === 'falling';
        if (falling) { info.height -= dt * 0.017; if (info.height <= 0) { info.height = 0; info.state = 'landed'; info.parachute.visible = false; } }
        placeOnSurface(info.group, info.n, 1 + Math.max(0, info.height), info.phase);
        if (falling) info.group.rotateX(Math.sin(t * 1.8 + info.phase) * 0.22);                   // swing under the parachute
        const wiggle = info.opened ? 1 + Math.abs(Math.sin(t * 12)) * 0.25 : 1 + Math.max(0, Math.sin(t * 2.5 + info.phase) - 0.8) * 0.8;
        info.group.scale.setScalar(PRESENT_SCALE * wiggle * Math.min(1, info.timeLeft));          // shrinks away in its last second
      }
    }

    /* --- Santa's Workshop at the North Pole --- */
    // Its site: of all the spots a little way off the true pole, the one furthest from any mountain.
    const pole = new T.Vector3(0, 1, 0), poleFrame = tangents(pole);
    let workshopSite = pole, bestClearance = -1;
    for (let i = 0; i < 240; i++) {
      const spot = spotNear(pole, poleFrame, i * 2.4, 0.06 + i * 0.0009), clearance = Math.min(...ctx.mountains.map(mountain => mountain.angleTo(spot)));
      if (isLand(spot) && clearance > bestClearance) { bestClearance = clearance; workshopSite = spot; }
    }
    // Which way is directly away from the pole there. The front door faces that way, because that is where the camera looks from.
    const awayFromPole = workshopSite.clone().multiplyScalar(workshopSite.y).sub(pole).normalize();
    // `n` is the spot the camera aims at: a bit in front of the door, so that the workshop shows above its card.
    const workshop = { name: "Santa's Workshop", n: workshopSite.clone().addScaledVector(awayFromPole, 0.075).normalize(), dist: 1.33,
      tap: () => ({ title: "Santa's Workshop", text: WORKSHOP_LINES, picture: drawWorkshopPicture }) };
    const elves = [], workshopBulbs = [];
    {
      const site = new T.Group(), scale = K * 0.062;
      part(site, new T.CylinderGeometry(3.3, 3.6, 0.12, 28), 0xf4faff, 0, 0.02, 0);                                              // a snowy yard
      part(site, new T.BoxGeometry(2.2, 1.2, 1.5), 0xa83a2a, 0, 0.7, -0.4, 1.05);
      // The roof: a triangle pulled out sideways, with a thick layer of snow on top.
      const roof = (halfWidth, tall, length, color, y, ink) => {
        const shape = new T.Shape(); shape.moveTo(-halfWidth, 0); shape.lineTo(0, tall); shape.lineTo(halfWidth, 0); shape.closePath();
        part(site, new T.ExtrudeGeometry(shape, { depth: length, bevelEnabled: false }).translate(0, 0, -length / 2).rotateY(Math.PI / 2), color, 0, y, -0.4, ink);
      };
      roof(1.0, 0.85, 2.3, 0x7a2a1c, 1.28, 0);
      roof(1.08, 0.95, 2.45, 0xffffff, 1.36, 1.04);
      part(site, new T.BoxGeometry(0.36, 0.9, 0.36), 0x9a4a3a, 0.65, 2.1, -0.6, 1.08);
      part(site, new T.BoxGeometry(0.46, 0.14, 0.46), WHITE, 0.65, 2.58, -0.6);
      part(site, new T.BoxGeometry(0.5, 0.8, 0.06), GREEN, 0, 0.5, 0.37, 1.08);                                                  // door, wreath and glowing windows
      part(site, new T.TorusGeometry(0.13, 0.05, 6, 12), 0x3ab866, 0, 0.68, 0.42);
      for (const x of [-0.72, 0.72]) { part(site, new T.BoxGeometry(0.44, 0.44, 0.06), 0xffe27a, x, 0.75, 0.37, 1.12); part(site, new T.BoxGeometry(0.05, 0.44, 0.08), WHITE, x, 0.75, 0.38); part(site, new T.BoxGeometry(0.44, 0.05, 0.08), WHITE, x, 0.75, 0.38); }
      // The North Pole itself: a red and white striped pole with a gold ball on top.
      for (let i = 0; i < 8; i++) part(site, new T.CylinderGeometry(0.11, 0.11, 0.36, 10), i % 2 ? WHITE : RED, 2.1, 0.2 + i * 0.36, 0.5);
      part(site, ball(0.24), GOLD, 2.1, 3.1, 0.5, 1.12);
      // Candy canes either side of the path to the door, and a heap of presents.
      for (const sideways of [-1, 1]) for (const z of [0.9, 1.7, 2.5]) {
        for (let i = 0; i < 4; i++) part(site, new T.CylinderGeometry(0.06, 0.06, 0.18, 8), i % 2 ? WHITE : RED, sideways * 0.55, 0.15 + i * 0.18, z);
        part(site, new T.TorusGeometry(0.13, 0.06, 6, 10, Math.PI), RED, sideways * 0.42, 0.76, z);
      }
      [[-2.1, 0.3, 1.2, 0.55, 0x58b7ff], [-1.6, 0.25, 1.5, 0.42, GOLD], [-2.0, 0.78, 1.2, 0.36, RED], [-1.5, 0.22, 0.95, 0.36, 0x9b5de5]].forEach(([x, y, z, size, color]) => part(site, new T.BoxGeometry(size, size, size), color, x, y, z, 1.1));
      const baked = bake(site);
      // Three elves who bounce about in the yard.
      for (const [x, z, color] of [[-1.1, 1.9, GREEN], [1.35, 1.6, RED], [1.6, -1.6, GREEN]]) {
        const elf = new T.Group();
        part(elf, new T.ConeGeometry(0.2, 0.5, 10), color, 0, 0.3, 0, 1.12);
        part(elf, ball(0.15), SKIN, 0, 0.62, 0, 1.12);
        for (const ear of [-1, 1]) part(elf, new T.ConeGeometry(0.05, 0.18, 6).rotateZ(-ear * Math.PI / 2), SKIN, ear * 0.2, 0.63, 0);
        for (const eye of [-1, 1]) part(elf, ball(0.025), 0x1c1430, eye * 0.055, 0.65, 0.14);
        part(elf, new T.ConeGeometry(0.15, 0.36, 10), color === RED ? GREEN : RED, 0, 0.88, 0, 1.12);
        part(elf, ball(0.05), WHITE, 0, 1.08, 0);
        const bakedElf = bake(elf);
        bakedElf.position.set(x, 0.05, z);
        baked.add(bakedElf);
        elves.push(bakedElf);
      }
      baked.scale.setScalar(scale);
      baked.position.copy(workshopSite);
      baked.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3().crossVectors(workshopSite, awayFromPole), workshopSite, awayFromPole));
      world.add(baked);
      baked.updateMatrixWorld(true);
      makeTappable(baked, 3.2, 1, workshop);
      workshop.label = ctx.addLabel(workshop.name, workshopSite, 1 + 4 * scale, 'xmas', () => ctx.select('xmas', workshop));
      for (let i = 0; i <= 12; i++) {                      // fairy lights along the front edge of the roof
        const x = (i / 12 - 0.5) * 2.4;
        workshopBulbs.push(new T.Vector3(x, 1.36 - Math.abs(Math.sin(i / 12 * Math.PI * 3)) * 0.1, 0.72).applyMatrix4(baked.matrix));
      }
    }

    /* --- every town gets a big Christmas tree, and a ring of fairy lights on the ground round it --- */
    // The tree is 1 unit tall. Its bulbs are kept as positions, because all the lights on the planet are drawn in one go.
    const treeModel = new T.Group(), treeBulbs = [];
    part(treeModel, new T.CylinderGeometry(0.05, 0.06, 0.16, 8), 0x6b4226, 0, 0.08, 0, 1.1);
    [[0.32, 0.4, 0.32], [0.26, 0.36, 0.53], [0.18, 0.32, 0.74]].forEach(([radius, tall, y], layer) => {
      part(treeModel, new T.ConeGeometry(radius, tall, 14), [0x1f7a3f, 0x268c49, 0x2f9e55][layer], 0, y, 0, 1.07);
      part(treeModel, new T.ConeGeometry(radius * 0.45, tall * 0.42, 14), WHITE, 0, y + tall * 0.305, 0);        // snow on each layer
      const bulbCount = 9 - layer * 2;
      for (let i = 0; i < bulbCount; i++) treeBulbs.push(new T.Vector3(Math.cos(i / bulbCount * 6.283 + layer) * radius * 0.86, y - tall * 0.36, Math.sin(i / bulbCount * 6.283 + layer) * radius * 0.86));
    });
    for (let i = 0; i < 5; i++) part(treeModel, new T.ConeGeometry(0.028, 0.1, 4).translate(0, 0.04, 0), GOLD, 0, 0.96, 0).rotation.z = i / 5 * 6.283;   // the star
    const [treeColours, treeInk] = bake(treeModel).children;
    const townTrees = new T.InstancedMesh(treeColours.geometry, treeColours.material, cities.length);
    const townTreesInk = new T.InstancedMesh(treeInk.geometry, ctx.inkMat, cities.length);
    const RING_BULBS = 44, MAX_BULBS = cities.length * (RING_BULBS + treeBulbs.length);
    const bulbGeometry = new T.SphereGeometry(1, 7, 5);
    const bulbColors = LIGHT_COLORS.map(css => new T.Color(css));
    const townBulbs = new T.InstancedMesh(bulbGeometry, new T.MeshBasicMaterial(), MAX_BULBS);
    const poleBulbs = new T.InstancedMesh(bulbGeometry, new T.MeshBasicMaterial(), workshopBulbs.length);
    const placer = new T.Object3D();
    const setBulb = (mesh, i, position, radius) => { placer.position.copy(position); placer.quaternion.identity(); placer.scale.setScalar(radius); placer.updateMatrix(); mesh.setMatrixAt(i, placer.matrix); mesh.setColorAt(i, bulbColors[i % 5]); };
    workshopBulbs.forEach((position, i) => setBulb(poleBulbs, i, position, 0.0017));
    for (const mesh of [townTrees, townTreesInk, townBulbs, poleBulbs]) mesh.frustumCulled = false;      // they are spread over the whole planet
    const townDecorations = new T.Group();
    townDecorations.add(townTrees, townTreesInk, townBulbs);
    world.add(townDecorations, poleBulbs);
    let laidOutFor = null, colorStep = 0;           // the town size the lights were last laid out for
    // Puts the trees and lights round the towns. Done again whenever the towns change size, which happens when the age changes.
    function layOutTowns() {
      let bulb = 0, treeCount = 0;
      for (const city of cities) {
        const frame = tangents(city.n), growth = city.Rw / (city.Ru * ctx.TOWN_S), treeHeight = 0.045 * Math.sqrt(growth);
        // Ring of lights, just outside the last houses and on dry land only.
        for (let i = 0; i < RING_BULBS; i++) {
          const spot = spotNear(city.n, frame, i / RING_BULBS * 6.283, city.Rw * 1.04);
          if (isLand(spot)) setBulb(townBulbs, bulb++, spot.multiplyScalar(1.004), 0.0026);
        }
        // The tree stands on the first bit of dry, empty land found going round the edge of the town.
        for (let k = 0; k < 24; k++) {
          const spot = spotNear(city.n, frame, 0.9 + k * 0.785, city.Rw * 1.04 + treeHeight * (0.4 + Math.floor(k / 8) * 0.3));
          const blocked = !isLand(spot) || ctx.volcanoes.some(volcano => volcano.n.angleTo(spot) < 0.09) || cities.some(other => other !== city && other.n.angleTo(spot) < other.Rw);
          if (blocked) continue;
          placeOnSurface(placer, spot, 0.999, k);
          placer.scale.setScalar(treeHeight);
          placer.updateMatrix();
          townTrees.setMatrixAt(treeCount, placer.matrix);
          townTreesInk.setMatrixAt(treeCount++, placer.matrix);
          const treeMatrix = placer.matrix.clone();
          for (const position of treeBulbs) setBulb(townBulbs, bulb++, position.clone().applyMatrix4(treeMatrix), treeHeight * 0.036);
          break;
        }
      }
      townBulbs.count = bulb;
      townTrees.count = townTreesInk.count = treeCount;
      for (const mesh of [townTrees, townTreesInk, townBulbs]) mesh.instanceMatrix.needsUpdate = true;
    }
    // The lights change colour one after another, about twice a second.
    function stepLights(t) {
      townDecorations.visible = ctx.getAge() !== 'ice';                  // no towns in the ice age
      if (laidOutFor !== cities[0].Rw) { laidOutFor = cities[0].Rw; layOutTowns(); colorStep = -1; }
      const nowStep = Math.floor(t * 2.2);
      if (nowStep === colorStep) return;
      colorStep = nowStep;
      for (const mesh of [townBulbs, poleBulbs]) {
        for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, bulbColors[(i + colorStep) % 5]);
        mesh.instanceColor.needsUpdate = true;
      }
    }

    /* --- New Year fireworks: rockets whizz up from the towns and burst into balls, rings and hearts --- */
    const SPARKS = 1500, BURST_HEIGHT = 0.1;
    const sparkData = { position: new Float32Array(SPARKS * 3), color: new Float32Array(SPARKS * 3), size: new Float32Array(SPARKS), alpha: new Float32Array(SPARKS) };
    const sparkVelocity = new Float32Array(SPARKS * 3), sparkLife = new Float32Array(SPARKS), sparkFullLife = new Float32Array(SPARKS).fill(1);
    const fireworkGeometry = new T.BufferGeometry(), fireworkMaterial = ctx.partShader(T.AdditiveBlending);
    for (const name in sparkData) fireworkGeometry.setAttribute(name, new T.BufferAttribute(sparkData[name], sparkData[name].length / SPARKS));
    const fireworkPoints = new T.Points(fireworkGeometry, fireworkMaterial);
    fireworkPoints.frustumCulled = false;
    fireworkPoints.visible = false;
    world.add(fireworkPoints);
    const rockets = [], outward = new T.Vector3(), cameraDirection = new T.Vector3(), noMovement = new T.Vector3();      // rockets: { n, height, color, trail } for each one on its way up
    let nextSpark = 0, untilNextRocket = 0;
    // Lights one spark at `position`, moving at `velocity`, which fades out over `life` seconds. The oldest spark is reused.
    function addSpark(position, velocity, color, size, life) {
      const i = nextSpark = (nextSpark + 1) % SPARKS;
      position.toArray(sparkData.position, i * 3);
      velocity.toArray(sparkVelocity, i * 3);
      color.toArray(sparkData.color, i * 3);
      sparkData.size[i] = size;
      sparkLife[i] = sparkFullLife[i] = life;
    }
    // Sends up a rocket from a random town on the side of the planet facing the camera (or from a snowman in the ice age).
    function launchRocket() {
      cameraDirection.copy(ctx.camera.position).normalize();
      const places = (ctx.getAge() === 'ice' ? ctx.snowmen : cities).filter(place => place.n.dot(cameraDirection) > 0.25);
      if (!places.length) return;
      places.sort((a, b) => b.n.dot(cameraDirection) - a.n.dot(cameraDirection));
      const place = places[Math.random() < 0.35 ? 0 : Math.floor(Math.random() * places.length)];       // a third come from the place nearest the middle of the view
      const n = spotNear(place.n, tangents(place.n), Math.random() * 6.283, Math.random() * (place.Rw || 0.05));
      rockets.push({ n, height: 0, top: BURST_HEIGHT * randomBetween(0.8, 1.4), color: bulbColors[Math.floor(Math.random() * 5)], trail: 0 });
    }
    // The bang: throws out sparks from `centre` in one of three shapes. Rings and hearts lie flat to the ground, so they show from above.
    function burst(centre, n, color) {
      const [right, up] = tangents(n), shape = Math.random(), velocity = new T.Vector3(), white = new T.Color(WHITE);
      // Bigger when seen from far away, so that they show up on the whole planet without swamping a close-up view.
      const zoom = Math.min(1, Math.max(0.4, (ctx.camera.position.length() - 1) / 1.6)), speed = randomBetween(0.17, 0.26) * zoom;
      // Hearts are drawn against the camera's own up and right, so that they are never upside down.
      if (shape > 0.75) { up.set(0, 1, 0).applyQuaternion(ctx.camera.quaternion); right.set(1, 0, 0).applyQuaternion(ctx.camera.quaternion); }
      const count = shape < 0.5 ? 85 : 52;
      for (let i = 0; i < count; i++) {
        const around = i / count * 6.283;
        if (shape < 0.5) velocity.set(randomBetween(-1, 1), randomBetween(-1, 1), randomBetween(-1, 1)).normalize().multiplyScalar(randomBetween(0.75, 1));
        else if (shape <= 0.75) velocity.copy(right).multiplyScalar(Math.cos(around)).addScaledVector(up, Math.sin(around));
        else velocity.copy(right).multiplyScalar(Math.sin(around) ** 3).addScaledVector(up, (13 * Math.cos(around) - 5 * Math.cos(2 * around) - 2 * Math.cos(3 * around) - Math.cos(4 * around)) / 16);
        addSpark(centre, velocity.multiplyScalar(speed), shape < 0.75 && i % 4 === 0 ? white : color, randomBetween(0.055, 0.085) * zoom, randomBetween(1.3, 2.1));
      }
    }
    // Night falls for the fireworks, so that they (and the fairy lights) glow. `darkness` goes from 0 (day) to 1 (night) and back.
    const dayLights = ctx.lights.map(light => ({ light, intensity: light.intensity, color: light.color.clone() })), moonlight = new T.Color(0x8fa8ff);
    let darkness = 0;
    function setDarkness(amount) {
      darkness = amount;
      for (const { light, intensity, color } of dayLights) { light.intensity = intensity * (1 - 0.6 * darkness); light.color.copy(color).lerp(moonlight, darkness); }
    }
    function stepFireworks(dt) {
      const isParty = forced === 'fireworks' || isFireworksDay(new Date());
      if (darkness !== (isParty ? 1 : 0)) setDarkness(Math.min(1, Math.max(0, darkness + (isParty ? dt : -dt) / 2.5)));
      if (!isParty && !fireworkPoints.visible) return;
      fireworkMaterial.uniforms.uScale.value = sparkleMaterial.uniforms.uScale.value;
      untilNextRocket -= dt;
      if (isParty && untilNextRocket <= 0) { launchRocket(); untilNextRocket = randomBetween(0.12, 0.5); }
      for (let i = rockets.length - 1; i >= 0; i--) {
        const rocket = rockets[i];
        rocket.height += dt * 0.11;
        outward.copy(rocket.n).multiplyScalar(1 + rocket.height);
        for (rocket.trail += dt * 40; rocket.trail >= 1; rocket.trail--) addSpark(outward, noMovement, sparkleColors[0], 0.028, 0.45);
        if (rocket.height >= rocket.top) { burst(outward, rocket.n, rocket.color); rockets.splice(i, 1); }
      }
      let alight = 0;
      for (let i = 0; i < SPARKS; i++) {
        if (sparkLife[i] <= 0) { sparkData.alpha[i] = 0; continue; }
        alight++;
        sparkLife[i] -= dt;
        const remaining = Math.max(0, sparkLife[i] / sparkFullLife[i]);
        sparkData.alpha[i] = Math.min(1, remaining * 2) * (remaining < 0.5 ? 0.7 + 0.3 * Math.sin(sparkLife[i] * 40 + i) : 1);     // twinkles as it goes out
        for (let axis = 0; axis < 3; axis++) {
          const k = i * 3 + axis;
          sparkVelocity[k] -= (sparkVelocity[k] * 1.3 + sparkData.position[k] * 0.012) * dt;       // air slows it, and it sinks toward the planet
          sparkData.position[k] += sparkVelocity[k] * dt;
        }
      }
      fireworkPoints.visible = isParty || alight > 0 || rockets.length > 0;         // let the last ones finish before switching off
      for (const name in sparkData) fireworkGeometry.attributes[name].needsUpdate = true;
    }

    /* --- hats! --- */
    // The two volcanoes wear Santa hats. An eruption blows the hat into the air, where it spins on the lava until it can settle again.
    const volcanoHats = ctx.volcanoes.filter(volcano => !volcano.api).map(volcano => {
      const hat = makeHat();
      hat.scale.setScalar(0.088);
      volcano.group.add(hat);
      const info = { hat, airTime: 0 }, normalErupt = volcano.erupt;
      volcano.erupt = () => { info.airTime = 8; normalErupt(); };
      return info;
    });
    function stepVolcanoHats(t, dt) {
      for (const info of volcanoHats) {
        info.airTime = Math.max(0, info.airTime - dt);
        const gone = 8 - info.airTime;                                    // seconds since the hat blew off
        const lift = info.airTime > 0 ? Math.min(1, gone * 2.5) * Math.min(1, info.airTime / 1.2) : 0;
        info.hat.position.y = 0.142 + lift * (0.3 + Math.sin(t * 6) * 0.03);
        info.hat.rotation.set(Math.sin(t * 5) * 0.4 * lift, lift > 0 ? t * 5 * lift : info.hat.rotation.y, Math.sin(t * 4) * 0.3 * lift);
      }
    }
    // The ice age snowmen get a Santa hat on top of whatever hat they already had. They are not any less grumpy.
    const snowmanHats = ctx.snowmen.map(snowman => {
      const hat = makeHat();
      hat.scale.setScalar(0.42);
      hat.position.y = { top: 4.55, beanie: 4.2, bucket: 4.35, none: 3.85 }[snowman.hat];
      snowman.model.add(hat);
      return hat;
    });

    /* --- the ordinary trees dress up too: the instanced tree shapes are swapped for festive ones --- */
    const festiveTrees = ctx.treeSets.map(set => {
      const parts = [[set.m.geometry, null]], color = hex => new T.Color(hex);
      if (set.kind === 'pine') {                                         // snow, baubles and a gold star
        parts.push([new T.ConeGeometry(0.0042, 0.0085, 7).translate(0, 0.0412, 0), color(WHITE)]);
        parts.push([new T.ConeGeometry(0.0066, 0.006, 8).translate(0, 0.0322, 0), color(WHITE)]);
        [[0.0128, 0.0115, 5], [0.0098, 0.0232, 4], [0.0064, 0.0338, 3]].forEach(([radius, y, count]) => {
          for (let i = 0; i < count; i++) parts.push([new T.OctahedronGeometry(0.0019).translate(Math.cos(i / count * 6.283 + y * 90) * radius, y, Math.sin(i / count * 6.283 + y * 90) * radius), bulbColors[(i + count) % 5]]);
        });
        parts.push([new T.OctahedronGeometry(0.0034).scale(1, 1.3, 1).translate(0, 0.0475, 0), color(GOLD)]);
      } else if (set.kind === 'round') {                                 // a dollop of snow on each leafy ball
        parts.push([new T.SphereGeometry(0.0129, 9, 3, 0, 6.283, 0, 0.95).translate(0, 0.0237, 0), color(WHITE)]);
        parts.push([new T.SphereGeometry(0.0089, 8, 3, 0, 6.283, 0, 1.1).translate(0.006, 0.0307, 0.002), color(WHITE)]);
      } else {                                                           // a tiny Santa hat for every cactus
        parts.push([new T.CylinderGeometry(0.0046, 0.0046, 0.002, 8).translate(0, 0.0225, 0), color(WHITE)]);
        parts.push([new T.ConeGeometry(0.0042, 0.009, 8).translate(0, 0.0275, 0), color(RED)]);
        parts.push([new T.OctahedronGeometry(0.0018).translate(0, 0.0325, 0), color(WHITE)]);
      }
      // mergeParts paints each part one colour, so the original tree's own colours are copied back in afterwards.
      const festive = ctx.mergeParts(parts.map(([geometry, partColor]) => [geometry, partColor || color(WHITE)]));
      festive.attributes.color.array.set(set.m.geometry.attributes.color.array, 0);
      return { mesh: set.m, normal: set.m.geometry, festive };
    });

    // Shows or hides the whole lot. The patches of snow on the ground fade in and out (see `snow` in index.html).
    function setVisible(on) {
      world.visible = on;
      if (!on) setDarkness(0);
      ctx.snow.target = on ? 1 : 0;
      for (const tree of festiveTrees) tree.mesh.geometry = on ? tree.festive : tree.normal;
      for (const { hat } of volcanoHats) hat.visible = on;
      for (const hat of snowmanHats) hat.visible = on;
      santa.label.hidden = workshop.label.hidden = !on;
    }
    // One frame of everything that moves on the planet.
    function step(t, dt) {
      stepSanta(t, dt);
      stepPresents(t, dt);
      stepLights(t);
      stepFireworks(dt);
      stepVolcanoHats(t, dt);
      elves.forEach((elf, i) => { elf.position.y = 0.05 + Math.abs(Math.sin(t * 4 + i * 1.3)) * 0.22; elf.rotation.y = Math.sin(t * 0.8 + i * 2) * 1.2; });
    }
    return { setVisible, step, santa, workshop, presents, dropPresent, fireworksShowing: () => fireworkPoints.visible };     // the last one is for testing
  }

  /* ---------------------------------------------------------------------------------------- switching it on and off */
  /* Called once by index.html when the planet is ready. Starts Christmas now if the date is right, and checks the date
     every 20 seconds so that a page left open changes over at midnight. See makeWorld for `ctx`, which also has showCard(title, text, picture).
     Returns { places(): entries for the Wonders list, and world() and screen() for testing }. */
  function setup(ctx) {
    let live = false, world = null, screen = null, countdown = null, musicButton = null;
    const music = makeMusicBox(), nextJoke = takeTurns(JOKES);

    // Makes everything. Only happens if it is Christmas, so the rest of the year costs nothing.
    function build() {
      injectCSS();
      world = makeWorld(ctx);
      screen = makeScreenSnow();
      countdown = document.createElement('p');
      countdown.id = 'xmasCount';
      document.getElementById('title').appendChild(countdown);
      const bar = document.createElement('div');
      bar.id = 'xmasBar';
      document.body.appendChild(bar);
      const addButton = (emoji, title, onClick) => {
        const button = document.createElement('button');
        button.className = 'btn round';
        button.textContent = emoji;
        button.title = button.ariaLabel = title;
        button.onclick = onClick;
        bar.appendChild(button);
        return button;
      };
      addButton('🎉', 'Pull a cracker', () => screen.pullCracker(() => {
        const [question, answer] = nextJoke();
        ctx.showCard('Cracker joke', [question, answer], giftPicture('👑'));
      }));
      musicButton = addButton('🔔', 'Play Jingle Bells', () => musicButton.classList.toggle('on', music.toggle()));
      // Tapping a snowdrift. This only listens for taps on the planet's canvas, so buttons lying on the snow still work.
      let pressed = null;
      ctx.canvas.addEventListener('pointerdown', event => { pressed = [event.clientX, event.clientY]; });
      ctx.canvas.addEventListener('pointerup', event => {
        if (live && pressed && Math.hypot(event.clientX - pressed[0], event.clientY - pressed[1]) < 7) screen.tap(event.clientX, event.clientY);
        pressed = null;
      });
      document.addEventListener('visibilitychange', () => { if (document.hidden) stopMusic(); });
    }
    const stopMusic = () => { music.stop(); if (musicButton) musicButton.classList.remove('on'); };

    // Looks at the date, switches Christmas on or off if need be, and keeps the countdown right.
    function checkDate() {
      const shouldBeLive = isLive();
      if (shouldBeLive !== live) {
        live = shouldBeLive;
        if (live && !world) build();
        document.body.classList.toggle('xmas', live);
        world.setVisible(live);
        if (!live) stopMusic();
      }
      if (live) countdown.textContent = countdownText(new Date());
    }
    checkDate();
    setInterval(checkDate, 20000);
    ctx.tickers.push((t, dt) => {
      if (!live) return;
      world.step(t, dt);
      screen.step(t, dt);
    });
    return {
      places: () => live ? [['🎅 ' + world.santa.name, () => ctx.select('xmas', world.santa)], ['🎁 ' + world.workshop.name, () => ctx.select('xmas', world.workshop)]] : [],
      world: () => world, screen: () => screen, checkDate,
    };
  }

  root.NPChristmas = { isSeason, isFireworksDay, countdownText, setup };
})(typeof window !== 'undefined' ? window : globalThis);
