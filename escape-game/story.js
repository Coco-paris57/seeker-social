/* Story content + task generators for "The Blue Meridian".
   Everything here is pure and seeded, so every device computes the same puzzle
   (needed for device/manual pairs and for the tracker). */
(() => {
  // ---------- seeded random ----------
  function makeRng(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const shuffle = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
  const I = window.I18N, { tr, L } = I, ord = n => I.ord(n);
  const h = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = tr(text); return e; };

  const LEVELS = [
    { id: 0, name: 'Beginner', minutes: 60, wrong: 10 },
    { id: 1, name: 'Medium', minutes: 52, wrong: 20 },
    { id: 2, name: 'Hard', minutes: 45, wrong: 30 },
  ];

  const ROLES = [
    { id: 'detective', name: 'Detective', icon: '🕵️', color: '#f2b84b', spec: ['torch', 'cctv'], perk: 'hint', line: 'You notice what others walk past.' },
    { id: 'hacker', name: 'Hacker', icon: '💻', color: '#5fe0b0', spec: ['cipher', 'tuner'], perk: 'shield', line: 'Locked systems are just puzzles with bad manners.' },
    { id: 'archivist', name: 'Archivist', icon: '📚', color: '#c79bff', spec: ['research', 'memo'], perk: 'hint', line: 'If it was ever written down, you can find it.' },
    { id: 'navigator', name: 'Navigator', icon: '🧭', color: '#4d8dff', spec: ['route', 'pattern'], perk: 'speed', line: 'You always know the way out.' },
    { id: 'photographer', name: 'Photographer', icon: '📷', color: '#ff8fb8', spec: ['camera', 'cctv'], perk: 'shield', line: 'Your lens catches what eyes miss.' },
    { id: 'engineer', name: 'Engineer', icon: '🔧', color: '#ff9d5c', spec: ['wires', 'tuner'], perk: 'skip', line: 'Anything with a wire answers to you.' },
    { id: 'cryptographer', name: 'Cryptographer', icon: '🔐', color: '#7fe3ff', spec: ['cipher', 'symbols'], perk: 'speed', line: 'Codes are just languages nobody taught you yet.' },
    { id: 'lookout', name: 'Lookout', icon: '🔭', color: '#d6e36a', spec: ['cctv', 'torch'], perk: 'skip', line: 'Nothing moves without you seeing it.' },
    { id: 'safecracker', name: 'Safecracker', icon: '🎯', color: '#ff6b7d', spec: ['pattern', 'symbols'], perk: 'shield', line: 'Every lock has a rhythm. You can hear it.' },
    { id: 'fixer', name: 'Fixer', icon: '🎭', color: '#b6c2ff', spec: ['research', 'memo'], perk: 'speed', line: 'You know a person who knows a person.' },
  ];
  const PERKS = {
    hint: 'Sharp instinct — your first hint in every act is free.',
    shield: 'Steady hands — your first wrong answer on every task is free.',
    speed: 'Quick thinker — your speed bonuses are doubled.',
    skip: 'Workaround — skipping a task costs you half the time.',
  };

  const STORY = {
    id: 'meridian', title: 'The Blue Meridian', tag: 'Museum heist · 45–60 min',
    blurb: 'A 563-carat sapphire vanishes in a blackout. The thief leaves on the midnight train.',
    opening: [
      '23:04. The Meridian Museum goes dark.',
      'When the lights return, the Blue Meridian — a 563-carat star sapphire — is gone.',
      'On the empty plinth lies a single black feather. The Magpie has struck again.',
      'The last train out of the city leaves at midnight. If the Magpie is on it, the stone is gone for good.',
      'You are the Night Shift. Find the trail. Open every lock. Beat the clock.',
    ],
    win: ['The last door swings open.', 'Wrapped in a museum scarf, the Blue Meridian catches the light.', 'Outside, the midnight train leaves without its most famous passenger.'],
    lose: ['A whistle. Steel wheels on cold rails.', 'The midnight train pulls out, and a black feather drifts down onto the platform.', 'The Magpie got away. This time.'],
  };

  const ACTS = [
    { name: 'Blackout', place: 'Gallery 7, Meridian Museum', rounds: 3, pool: ['torch', 'wires', 'camera', 'cctv', 'research', 'pattern'],
      brief: 'The gallery is still dark and the security office is sealed. Sweep the room, restart the systems and gather what you find. Each of you has a different job, so keep talking.',
      vault: 'Security office keypad', vaultLine: 'The office door wants a code. Every agent found one digit in the dark.' },
    { name: 'Paper Trail', place: 'The museum archive', rounds: 2, pool: ['cipher', 'symbols', 'research', 'memo'],
      brief: 'The office gave up a name: locker 114 in the archive, rented by an "M. Pie". The Magpie writes everything in code. Crack the notes before the trail goes cold.',
      vault: 'Locker 114 — colour combination', vaultLine: 'The locker has coloured tumblers. Each agent decoded the number behind one colour.' },
    { name: 'The Chase', place: 'Across the city', rounds: 3, pool: ['route', 'tuner', 'camera', 'cctv', 'cipher', 'research'],
      brief: 'The locker held a train ticket stub and a burner radio. The Magpie is moving across the city. Follow the signal before it fades.',
      vault: 'Radio case — dial lock', vaultLine: 'The Magpie\'s radio case has numbered dials. Each agent holds the sum for one dial.' },
    { name: 'The Roost', place: 'The Magpie\'s hideout', rounds: 4, pool: ['wires', 'symbols', 'torch', 'pattern', 'tuner', 'memo'], badge: true,
      brief: 'You have cornered the Magpie\'s hideout. The sapphire\'s hiding place is a single word, locked behind the last door. Badges out — the door wants to know who you are.',
      vault: 'The last door — one word', vaultLine: 'The hiding place is one word. Each agent recovered some of its letters.' },
  ];

  const FLAVOUR = {
    torch: ['The emergency lights are dead. Your torch is all you have.', '', '', 'The hideout is pitch black, and the Magpie scratched numbers on the walls.'],
    wires: ['The alarm panel hangs open, wires everywhere. One cut restarts it. The wrong cut wakes the whole building.', '', '', 'A tripwire box guards the door. You know the drill.'],
    camera: ['The light sensor needs calibrating before the doors unlock. It wants to see a colour.', '', 'The burner radio has a colour scanner. Feed it what it asks for.', ''],
    cctv: ['The backup camera caught sixteen seconds of the corridor. Watch closely.', '', 'A street camera picked up the crowd outside the station.', ''],
    research: ['The Magpie loves history, and left a taunt on the wall. Look it up — any device will do.', 'A margin note in the Magpie\'s diary. Your phone or laptop can answer it.', 'A scribble on the ticket stub. Search for it.', ''],
    pattern: ['The display case has a number dial. The sequence on its rim is missing its last number.', '', '', 'The Magpie\'s safe hums a sequence. Finish it.'],
    cipher: ['', 'A folded note from locker 114, written in the Magpie\'s code.', 'A message crackles from the burner radio, scrambled.', ''],
    symbols: ['', 'A brass plate with strange symbols is set into the locker door.', '', 'The inner door has a symbol pad. Press them in the right order.'],
    memo: ['', 'The archive intercom replays a guard\'s radio call. It will not wait for you — grab a pen.', '', 'The Magpie\'s answering machine plays numbers. Write them down.'],
    route: ['', '', 'The ticket stub has directions scrawled on the back. Trace them on the city grid.', ''],
    tuner: ['', '', 'The burner radio is drifting. Match the Magpie\'s frequency.', 'A jammer blocks the last door. Tune it out.'],
    badge: ['', '', '', 'The door scanner asks for the badge ID you were given at the very start of the night.'],
  };

  // ---------- research bank: [question, accepted answers, hint] per act, per level ----------
  const RESEARCH = [
    [ // Act 1 — museums and heists
      [['"Like Vincenzo in 1911," the note says. Which famous painting was stolen from the Louvre in 1911?', ['monalisa', 'joconde', 'gioconda'], 'Leonardo da Vinci painted her smile.'],
       ['Which Dutch artist painted "The Starry Night"?', ['vangogh', 'vincent', 'gogh'], 'His first name is Vincent.'],
       ['In which city is the Louvre museum?', ['paris', 'parigi'], 'It is the capital of France.'],
       ['Which gemstone is the Blue Meridian said to be: ruby, emerald or sapphire? (Blue corundum is called…)', ['sapphire', 'saphir', 'zafiro', 'zaffiro'], 'It starts with S.']],
      [['What is the surname of the man who stole the Mona Lisa in 1911?', ['peruggia'], 'Vincenzo P…'],
       ['In which year were 13 artworks stolen from the Isabella Stewart Gardner Museum in Boston?', ['1990'], 'The first year of the 1990s.'],
       ['The Hope Diamond is kept by which institution in Washington, D.C.?', ['smithsonian', 'naturalhistory'], 'It starts with "Smith".'],
       ['In which city is the Rijksmuseum?', ['amsterdam'], 'The Dutch capital.']],
      [['Which Vermeer painting was stolen in the 1990 Gardner Museum heist?', ['concert', 'concierto', 'konzert', 'concerto'], 'Its title is "The C……".'],
       ['In which year was the Star of India sapphire stolen from the American Museum of Natural History?', ['1964'], 'The mid-1960s.'],
       ['How many carats does the Star of India sapphire weigh? (round down to a whole number)', ['563'], 'The same number as the Blue Meridian in this story.'],
       ['Which Edvard Munch painting was stolen from Norway\'s National Gallery in 1994?', ['scream', 'skrik', 'cri', 'grito', 'schrei', 'urlo'], 'A figure holding its face on a bridge.']],
    ],
    [ // Act 2 — codes and archives
      [['Which Roman leader gave his name to the simple letter-shift cipher?', ['caesar', 'cesar', 'cesare'], 'Julius…'],
       ['In Morse code, which three-letter distress signal is  ... --- ...  ?', ['sos'], 'Three letters, same forwards and backwards.'],
       ['In Morse code, which letter is a single dot?', ['e'], 'The most common letter in English.'],
       ['Which country\'s military used the Enigma machine in the Second World War?', ['germany', 'german', 'allemagne', 'alemania', 'deutschland', 'germania'], 'Its capital is Berlin.']],
      [['At which English country estate was the Enigma code broken? (two words, "…… Park")', ['bletchley'], 'B……… Park, in Buckinghamshire.'],
       ['What is the surname of the mathematician most famous for breaking Enigma?', ['turing'], 'Alan T…'],
       ['Which stone, found in 1799, unlocked Egyptian hieroglyphs?', ['rosetta', 'rosette'], 'It is in the British Museum.'],
       ['What is the name of the cipher that swaps A↔Z, B↔Y, C↔X?', ['atbash'], 'It starts "At…".']],
      [['What is the surname of the French scholar who deciphered Egyptian hieroglyphs in 1822?', ['champollion'], 'Jean-François Ch…'],
       ['The Vigenère cipher was first described in 1553 by which Italian? (surname)', ['bellaso'], 'Giovan Battista B…'],
       ['What is the name of the coded sculpture at CIA headquarters, still partly unsolved?', ['kryptos'], 'Greek for "hidden".'],
       ['Which undeciphered illustrated manuscript is kept at Yale\'s Beinecke Library?', ['voynich'], 'Named after a book dealer, Wilfrid V…']],
    ],
    [ // Act 3 — trains and travel
      [['The ticket stub says "Gare du Nord". In which city is that station?', ['paris', 'parigi'], 'The capital of France.'],
       ['What is the capital city of Portugal?', ['lisbon', 'lisboa', 'lisbonne', 'lissabon', 'lisbona'], 'It starts with L.'],
       ['What is the three-letter airport code for London Heathrow?', ['lhr'], 'L-H-…'],
       ['Which city was the famous end of the Orient Express line, once called Constantinople?', ['istanbul', 'estambul'], 'It is in Türkiye.']],
      [['Which London station is the Eurostar terminus?', ['stpancras', 'saintpancras', 'pancras'], 'St P……… International.'],
       ['What is the three-letter airport code for Paris Charles de Gaulle?', ['cdg'], 'The initials of the name.'],
       ['What is the three-letter airport code for Tokyo Haneda?', ['hnd'], 'H-N-…'],
       ['In which city is the railway station "Roma Termini"?', ['rome', 'roma'], 'The Italian capital.']],
      [['In which year did the Channel Tunnel open?', ['1994'], 'The mid-1990s.'],
       ['What is the name of the world\'s longest railway tunnel, opened in Switzerland in 2016? (the "…… Base Tunnel")', ['gotthard'], 'G……… Base Tunnel.'],
       ['What is the three-letter airport code for Keflavík, Iceland?', ['kef'], 'The first three letters of the name.'],
       ['How far ahead of UTC is Nepal? (answer like 5:45)', ['545', 'utc545'], 'Five hours and three quarters.']],
    ],
  ];

  const PHRASES = ['PLATFORM NINE', 'NORTH GATE', 'BLUE LANTERN', 'LAST TRAIN', 'HARBOUR CAFE', 'CLOCK TOWER', 'NIGHT FERRY', 'OLD ARCHIVE', 'SILVER KEY', 'GLASS ROOF', 'RIVER STAIRS', 'IRON BRIDGE'];
  const WORDS = ['FEATHER', 'LANTERN', 'TUNNEL', 'SIGNAL', 'VELVET', 'SHADOW', 'TICKET', 'HARBOUR', 'MARBLE', 'COPPER'];
  const MORSE = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..' };
  const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const caesar = (s, k) => s.replace(/[A-Z]/g, c => AZ[(AZ.indexOf(c) + k + 26) % 26]);

  const WIRE_COL = { red: '#ff5d6c', blue: '#4d8dff', yellow: '#f2c84b', white: '#eef1ff', green: '#5fe0b0' };
  const GLY = 'Ω Ψ Σ Δ Φ Ж Ѯ Ϟ ☾ ☼ ♄ ♆ ⚑ ✠ ❖ ⌘ ζ λ'.split(' ');
  const HUES = {
    red: { css: '#ff3b4e', test: x => x < 14 || x > 344 }, orange: { css: '#ff8a1f', test: x => x >= 14 && x < 42 },
    yellow: { css: '#ffd91f', test: x => x >= 42 && x < 72 }, green: { css: '#2fd45a', test: x => x >= 76 && x < 168 },
    blue: { css: '#2f7bff', test: x => x >= 188 && x < 258 }, purple: { css: '#a34dff', test: x => x >= 262 && x < 322 },
  };

  // ---------- task types ----------
  // make(ctx) -> spec (pure). mount(el, spec, api) builds the interactive part.
  // Typed-answer tasks expose spec.check and spec.input; the engine renders the answer bar.
  const TASKS = {
    research: {
      title: 'Look it up', icon: '🔎', par: 110,
      make(c) {
        const bank = RESEARCH[Math.min(c.act, 2)][c.level];
        const [q, acc, hint] = bank[(c.idx + Math.floor(c.r() * 4)) % bank.length];
        return { ask: q, hint, input: { ph: 'Your answer' }, check: v => { const n = norm(v); return !!n && acc.some(a => n === a || (a.length >= 4 && n.includes(a))); } };
      },
      mount(el) { el.append(h('p', 'note', 'Use any search engine on any device. Spelling counts, capitals do not.')); },
    },

    cipher: {
      title: 'Crack the code', icon: '🗝️', par: 150,
      make(c) {
        const r = c.r, phrase = pick(r, I.list('phrases', PHRASES)), word = pick(r, I.list('words', WORDS));
        let text, plain, how, hint, strip = false;
        const mode = c.level === 0 ? 'caesar' : c.level === 1 ? pick(r, ['morse', 'a1z26', 'atbash']) : pick(r, ['binary', 'caesarx', 'vig']);
        if (mode === 'caesar') { const k = ri(r, 2, 5); plain = phrase; text = caesar(plain, k); how = L`Every letter was moved ${k} places forward in the alphabet. Move each one ${k} places back.`; strip = true; hint = L`The first word is ${plain.split(' ')[0]}.`; }
        else if (mode === 'morse') { plain = phrase; text = plain.split(' ').map(w => [...w].map(ch => MORSE[ch]).join(' ')).join('  /  '); how = 'Dots and dashes. A slash separates words. A Morse chart is easy to find online.'; hint = L`It starts with the letter ${plain[0]} and has two words.`; }
        else if (mode === 'a1z26') { plain = phrase; text = plain.split(' ').map(w => [...w].map(ch => AZ.indexOf(ch) + 1).join('-')).join('  /  '); how = 'Each number is a letter\'s place in the alphabet.'; hint = L`1 = A, 2 = B… The first word is ${plain.split(' ')[0]}.`; }
        else if (mode === 'atbash') { plain = phrase; text = plain.replace(/[A-Z]/g, ch => AZ[25 - AZ.indexOf(ch)]); how = 'The alphabet was mirrored: A became Z, B became Y, and so on.'; hint = L`The first word is ${plain.split(' ')[0]}.`; }
        else if (mode === 'binary') { plain = word; text = [...plain].map(ch => ch.charCodeAt(0).toString(2).padStart(8, '0')).join(' '); how = 'Eight-bit binary, one byte per letter. A binary-to-text converter online will read it.'; hint = L`It is a ${plain.length}-letter word starting with ${plain[0]}.`; }
        else if (mode === 'caesarx') { const k = ri(r, 6, 19); plain = phrase; text = caesar(plain, k); how = 'A letter-shift cipher, but nobody wrote down the shift. Try them, or use an online Caesar solver.'; hint = L`The shift is ${k}.`; }
        else { const key = 'MAGPIE'; plain = phrase; let i = 0; text = plain.replace(/[A-Z]/g, ch => AZ[(AZ.indexOf(ch) + AZ.indexOf(key[i++ % key.length])) % 26]); how = 'A Vigenère cipher. The keyword is the thief\'s own nickname.'; hint = 'The keyword is MAGPIE. An online Vigenère decoder will do the rest.'; }
        return { ask: 'What does the message say?', text, how, strip, hint, input: { ph: 'Decoded message' }, check: v => norm(v) === norm(plain) };
      },
      mount(el, s) {
        el.append(h('div', 'big-cipher', s.text), h('p', 'note', s.how));
        if (s.strip) { const a = h('div', 'alpha'); [...AZ].forEach(ch => a.append(h('span', '', ch))); el.append(a); }
      },
    },

    pattern: {
      title: 'Finish the sequence', icon: '🔢', par: 100,
      make(c) {
        const r = c.r; let seq, hint;
        const n = c.level === 2 ? 6 : 5;
        const gen = f => Array.from({ length: n + 1 }, (_, i) => f(i));
        if (c.level === 0) {
          if (r() < .5) { const a = ri(r, 2, 15), d = ri(r, 3, 9); seq = gen(i => a + d * i); hint = L`Add ${d} each time.`; }
          else { const a = ri(r, 2, 5); seq = gen(i => a * 2 ** i); hint = 'Each number is double the one before.'; }
        } else if (c.level === 1) {
          const t = ri(r, 0, 2);
          if (t === 0) { const k = ri(r, 1, 9); seq = gen(i => (i + 2) ** 2 + k); hint = L`Square numbers, plus ${k}.`; }
          else if (t === 1) { const a = ri(r, 1, 6), b = ri(r, 2, 8); seq = [a, b]; while (seq.length <= n) seq.push(seq.at(-1) + seq.at(-2)); hint = 'Add the two numbers before it.'; }
          else { const a = ri(r, 3, 12), x = ri(r, 2, 5), y = ri(r, 6, 11); seq = [a]; for (let i = 0; i < n; i++) seq.push(seq.at(-1) + (i % 2 ? y : x)); hint = L`The steps alternate: +${x}, +${y}.`; }
        } else {
          const t = ri(r, 0, 2);
          if (t === 0) { const k = ri(r, 1, 7); seq = gen(i => (i + 1) * (i + 2) + k); hint = L`n × (n+1), plus ${k}.`; }
          else if (t === 1) { const P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37], o = ri(r, 0, 4), k = ri(r, 2, 4); seq = gen(i => P[i + o] * k); hint = L`Prime numbers, each times ${k}.`; }
          else { const a = ri(r, 1, 4), k = ri(r, 1, 3); seq = [a]; for (let i = 0; i < n; i++) seq.push(seq.at(-1) * 2 + k); hint = L`Double it, then add ${k}.`; }
        }
        const ans = seq.pop();
        return { ask: 'Which number comes next?', seq, hint, input: { ph: 'Next number', num: true }, check: v => norm(v) === String(ans) };
      },
      mount(el, s) { const d = h('div', 'seq'); s.seq.forEach(n => d.append(h('span', '', n))); d.append(h('span', 'q', '?')); el.append(d); },
    },

    torch: {
      title: 'Sweep the dark', icon: '🔦', par: 90,
      make(c) {
        const r = c.r, nd = [3, 4, 5][c.level], nx = [0, 2, 4][c.level], total = nd + nx;
        const slots = shuffle(r, Array.from({ length: total }, (_, i) => i));
        const items = slots.map((sl, i) => ({ x: 6 + (sl + .2 + r() * .6) * (88 / total), y: 12 + r() * 76, rot: ri(r, -25, 25), ch: i < nd ? String(ri(r, 0, 9)) : pick(r, [...'BEGKRSXZ']), digit: i < nd }));
        const frames = Array.from({ length: 4 }, (_, i) => ({ x: 4 + i * 24 + r() * 6, y: 8 + r() * 30, w: 14 + r() * 6, h: 22 + r() * 22 }));
        const ans = items.filter(i => i.digit).sort((a, b) => a.x - b.x).map(i => i.ch).join('');
        return { ask: L`Find the ${nd} gold digits and enter them from left to right.` + (nx ? ' ' + tr('Ignore the blue letters.') : ''), items, frames, rad: [95, 75, 58][c.level], hint: L`The code starts with ${ans[0]} and ends with ${ans.at(-1)}.`, input: { ph: L`${nd} digits`, num: true }, check: v => norm(v) === ans };
      },
      mount(el, s) {
        const box = h('div', 'torch'); box.style.setProperty('--rad', s.rad + 'px');
        s.frames.forEach(f => { const d = h('div', 'frame'); d.style.cssText = `left:${f.x}%;top:${f.y}%;width:${f.w}%;height:${f.h}%`; box.append(d); });
        s.items.forEach(i => { const d = h('span', 'd' + (i.digit ? '' : ' x'), i.ch); d.style.cssText = `left:${i.x}%;top:${i.y}%;--rot:${i.rot}deg`; box.append(d); });
        const dark = h('div', 'dark'); box.append(dark);
        const move = e => { const b = box.getBoundingClientRect(); dark.style.setProperty('--x', (e.clientX - b.left) + 'px'); dark.style.setProperty('--y', (e.clientY - b.top) + 'px'); };
        box.addEventListener('pointermove', move); box.addEventListener('pointerdown', move);
        el.append(box, h('p', 'note', 'Drag your finger or mouse across the room to move the torch.'));
      },
    },

    cctv: {
      title: 'Review the footage', icon: '📹', par: 100,
      make(c) {
        const r = c.r, n = [5, 7, 10][c.level], dur = [15, 15, 13][c.level];
        const people = Array.from({ length: n }, () => ({ t: r() * (dur - 5), sp: .16 + r() * [.1, .16, .26][c.level], left: r() < .45, hat: r() < .45, bag: r() < .5, hue: ri(r, 200, 330), y: r() }));
        const bags = people.filter(p => p.bag).length, hats = people.filter(p => p.hat).length, lb = people.filter(p => p.left && p.bag).length;
        const ask = ['How many people carried a case?', 'Enter two digits: how many carried a case, then how many wore a hat.', 'Enter three numbers in a row: people with a case walking right-to-left, people wearing hats, and people in total.'][c.level];
        const ans = [String(bags), `${bags}${hats}`, `${lb}${hats}${n}`][c.level];
        return { ask, people, dur, hint: L`${n} people cross the corridor in total.`, input: { ph: 'Digits only', num: true }, check: v => norm(v) === ans };
      },
      mount(el, s, api) {
        const cv = h('canvas', 'screen'); cv.width = 640; cv.height = 300; const g = cv.getContext('2d');
        let t0 = performance.now(), raf;
        const person = (p, x, t) => {
          const y = 205 + p.y * 50, sc = .8 + p.y * .35, bob = Math.sin(t * 9 + p.hue) * 3;
          g.save(); g.translate(x, y + bob); g.scale(p.left ? -sc : sc, sc);
          g.fillStyle = `hsl(${p.hue} 30% 62%)`; g.fillRect(-11, -62, 22, 44);
          const sw = Math.sin(t * 9 + p.hue) * 7; g.fillRect(-9 + sw / 2, -18, 7, 20); g.fillRect(2 - sw / 2, -18, 7, 20);
          g.beginPath(); g.arc(0, -72, 10, 0, 7); g.fill();
          if (p.hat) { g.fillStyle = '#e9edff'; g.fillRect(-15, -82, 30, 4); g.fillRect(-9, -93, 18, 12); }
          if (p.bag) { g.fillStyle = '#f2b84b'; g.fillRect(10, -34, 20, 15); g.fillRect(17, -39, 6, 5); }
          g.restore();
        };
        const draw = now => {
          const t = (now - t0) / 1000;
          g.fillStyle = '#0a1024'; g.fillRect(0, 0, 640, 300);
          g.fillStyle = '#131b3d'; g.fillRect(0, 170, 640, 130);
          g.strokeStyle = '#25305f'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.strokeRect(30 + i * 104, 30, 70, 100); }
          if (t < s.dur) s.people.slice().sort((a, b) => a.y - b.y).forEach(p => { const k = (t - p.t) * p.sp; if (k > 0 && k < 1.1) person(p, p.left ? 680 - k * 720 : -40 + k * 720, t); });
          g.fillStyle = 'rgba(255,255,255,.04)'; for (let y = (now / 30) % 4; y < 300; y += 4) g.fillRect(0, y, 640, 1);
          g.fillStyle = 'rgba(160,190,255,.05)'; g.fillRect(0, (now / 6) % 340 - 40, 640, 34);
          g.font = '700 16px monospace'; g.fillStyle = '#ff6b7d';
          if (t < s.dur) { if (Math.floor(t * 2) % 2) { g.beginPath(); g.arc(22, 22, 6, 0, 7); g.fill(); } g.fillText('REC', 36, 28); }
          else { g.fillStyle = '#eef1ff'; g.textAlign = 'center'; g.fillText(tr('END OF CLIP — replay below'), 320, 150); g.textAlign = 'left'; }
          g.fillStyle = '#9aa4d6'; g.fillText('CAM 07  23:0' + Math.min(9, 4 + Math.floor(t / 4)) + ':' + String(Math.floor(t * 4) % 60).padStart(2, '0'), 430, 28);
          if (cv.isConnected) raf = requestAnimationFrame(draw);
        };
        const b = h('button', 'btn ghost sm', '↺ Replay clip'); b.onclick = () => { t0 = performance.now(); api.sfx('tick'); };
        el.append(cv, b); requestAnimationFrame(() => { t0 = performance.now(); draw(t0); });
      },
    },

    memo: {
      title: 'Catch the broadcast', icon: '📻', par: 90,
      make(c) {
        const r = c.r, n = [4, 5, 7][c.level], nums = Array.from({ length: n }, () => ri(r, 10, 99));
        const a = ri(r, 1, n - 1), b = ri(r, a + 1, n);
        const sum = c.level === 2;
        return { nums, gap: [1500, 1200, 850][c.level], replayCost: [0, 10, 15][c.level], ask: sum ? L`Add the ${ord(a)} and the ${ord(b)} number together.` : L`Enter the ${ord(a)} number followed by the ${ord(b)} number.`, hint: L`The ${ord(a)} number was ${nums[a - 1]}.`, input: { ph: sum ? 'The sum' : '4 digits', num: true }, check: v => norm(v) === (sum ? String(nums[a - 1] + nums[b - 1]) : `${nums[a - 1]}${nums[b - 1]}`) };
      },
      mount(el, s, api) {
        const f = h('div', 'flash', '· · ·'), b = h('button', 'btn gold', '▶ Play the broadcast'); let played = false, busy = false;
        b.onclick = () => {
          if (busy) return;
          if (played && s.replayCost) api.cost(-s.replayCost, 'replayed the broadcast');
          played = busy = true; b.disabled = true; let i = 0;
          const step = () => { if (!f.isConnected) return; if (i >= s.nums.length) { f.textContent = '— end —'; busy = false; b.disabled = false; b.textContent = s.replayCost ? L`↺ Replay (−${s.replayCost}s)` : tr('↺ Replay'); return; } f.textContent = s.nums[i++]; f.classList.remove('tick'); void f.offsetWidth; f.classList.add('tick'); api.sfx('tick'); setTimeout(step, s.gap); };
          step();
        };
        el.append(f, b, h('p', 'note', L`${s.nums.length} numbers will flash by, one at a time. Write them down in order.`));
      },
    },

    route: {
      title: 'Trace the route', icon: '🗺️', par: 110,
      make(c) {
        const r = c.r, g = c.level === 2 ? 6 : 5, steps = [4, 6, 8][c.level];
        const labels = shuffle(r, [...(g === 6 ? AZ + '0123456789' : AZ.slice(0, 25))]);
        let x = ri(r, 0, g - 1), y = ri(r, 0, g - 1); const start = [x, y], moves = []; let last = -1;
        const D = [[0, -1, 'North', '↑'], [1, 0, 'East', '→'], [0, 1, 'South', '↓'], [-1, 0, 'West', '←']];
        for (let i = 0; i < steps; i++) {
          let d, n, tries = 0;
          do { d = ri(r, 0, 3); n = ri(r, 1, 3); tries++; } while ((d === last || (d + 2) % 4 === last || x + D[d][0] * n < 0 || x + D[d][0] * n >= g || y + D[d][1] * n < 0 || y + D[d][1] * n >= g) && tries < 60);
          if (tries >= 60) continue;
          x += D[d][0] * n; y += D[d][1] * n; last = d; moves.push([d, n]);
        }
        const rot = c.level === 2 ? pick(r, [1, 3]) : 0; // on Hard the map is turned: "North" is not up
        // moves are stored in map directions; show them in compass words that match the rotated compass
        const shown = moves.map(([d, n]) => c.level === 1 ? `${D[d][3]} ${n}` : tr(D[(d - rot + 4) % 4][2]) + ' ' + n);
        return { ask: 'Start on the gold square and follow the directions. Which square do you end on?', g, labels, start, shown, rot, hint: L`The answer is in row ${y + 1} (counting from the top).`, input: { ph: 'Letter or digit' }, check: v => norm(v) === norm(labels[y * g + x]) };
      },
      mount(el, s) {
        const row = h('div', 'row'); const mv = h('div', 'moves grow'); s.shown.forEach(m => mv.append(h('span', '', m)));
        const cp = h('div', 'compass'); cp.style.transform = `rotate(${s.rot * 90}deg)`; cp.title = 'Compass'; row.append(mv, cp);
        const map = h('div', 'map'); map.style.gridTemplateColumns = `repeat(${s.g},1fr)`;
        s.labels.forEach((l, i) => map.append(h('span', i === s.start[1] * s.g + s.start[0] ? 'start' : '', l)));
        el.append(row, map, h('p', 'note', s.rot ? 'Careful: this map is turned. The compass shows where North really is.' : 'Each number is how many squares to move. North is up.'));
      },
    },

    tuner: {
      title: 'Match the signal', icon: '📡', par: 80,
      make(c) {
        const r = c.r;
        return { f: 1.5 + r() * 4, a: .3 + r() * .65, p: c.level === 2 ? r() * 5 : 0, phase: c.level === 2, tol: [.34, .2, .13][c.level], hint: 'Set the wave count first (frequency), then the height (power).', ask: 'Slide until your wave sits exactly on the dashed one, then hold it steady.' };
      },
      mount(el, s, api) {
        const cv = h('canvas', 'screen'); cv.width = 640; cv.height = 240; const g = cv.getContext('2d');
        const sl = h('div', 'sliders'), meter = h('div', 'meter'), bar = h('i'); meter.append(bar);
        const mk = (name, min, max, val) => { const l = h('label', '', name), i = h('input'); i.type = 'range'; i.min = min; i.max = max; i.step = .01; i.value = val; i.setAttribute('aria-label', name); l.append(i); sl.append(l); return i; };
        const fi = mk('FREQ', 1, 6, 3), ai = mk('POWER', .1, 1, .5), pi = s.phase ? mk('PHASE', 0, 5, 0) : null;
        let held = 0, lastT = performance.now(), done = false;
        const wave = (f, a, p, t) => { g.beginPath(); for (let x = 0; x <= 640; x += 4) { const y = 120 - Math.sin(x / 640 * f * 6.283 + p + t) * a * 100; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); };
        const draw = now => {
          const dt = (now - lastT) / 1000; lastT = now; const t = now / 1400;
          const f = +fi.value, a = +ai.value, p = pi ? +pi.value : 0;
          const err = Math.max(Math.abs(f - s.f) / 1.6, Math.abs(a - s.a) / .5, s.phase ? Math.min(Math.abs(p - s.p), 6.283 - Math.abs(p - s.p)) / 2.2 : 0);
          const ok = err < s.tol; held = ok ? held + dt : 0;
          g.fillStyle = '#02040c'; g.fillRect(0, 0, 640, 240);
          g.strokeStyle = '#141b3a'; g.lineWidth = 1; for (let x = 0; x < 640; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 240); g.stroke(); }
          g.setLineDash([8, 8]); g.strokeStyle = '#9aa4d6'; g.lineWidth = 2; wave(s.f, s.a, s.p, t); g.setLineDash([]);
          g.strokeStyle = ok ? '#5fe0b0' : '#f2b84b'; g.lineWidth = 4; g.shadowBlur = 14; g.shadowColor = g.strokeStyle; wave(f, a, p, t); g.shadowBlur = 0;
          bar.style.width = Math.max(4, Math.min(100, (1 - err) * 100 * (ok ? 1 : .85))) + '%';
          if (held > 1.1 && !done) { done = true; api.solve(); }
          if (cv.isConnected && !done) requestAnimationFrame(draw);
        };
        el.append(cv, meter, sl); requestAnimationFrame(draw);
      },
    },

    camera: {
      title: 'Feed the scanner', icon: '📸', par: 90,
      make(c) {
        const r = c.r, pool = c.level === 0 ? ['red', 'blue', 'green', 'yellow'] : ['red', 'blue', 'green', 'yellow', 'orange', 'purple'];
        const cols = shuffle(r, pool).slice(0, c.level === 2 ? 2 : 1);
        return { cols, need: [.2, .28, .34][c.level], ask: cols.length > 1 ? L`Photograph something ${cols[0]}, then something ${cols[1]}. Each colour should fill most of the picture.` : L`Find something ${cols[0]} near you and photograph it so the colour fills most of the picture.`, hint: 'Clothes, book covers, fruit and mugs work well. Get close and use good light.' };
      },
      mount(el, s, api) {
        let step = 0; const row = h('div', 'row'), sw = h('div', 'swatch'), info = h('div', 'grow'), msg = h('p', 'ask'), fb = h('p', 'note'); info.append(msg, fb);
        const shot = h('img', 'shot'); shot.hidden = true; shot.alt = 'Your last photo'; row.append(sw, info, shot);
        const b = h('button', 'btn gold', '📷 Open camera');
        const show = () => { const c = s.cols[step]; sw.style.setProperty('--sw', HUES[c].css); msg.textContent = L`Scanner wants: ${tr(c).toUpperCase()}` + (s.cols.length > 1 ? `  (${step + 1}/${s.cols.length})` : ''); };
        b.onclick = () => api.capture('environment', cv => {
          const w = cv.width, hh = cv.height, d = cv.getContext('2d').getImageData(w * .2, hh * .2, w * .6, hh * .6).data;
          const count = {}; let tot = 0;
          for (let i = 0; i < d.length; i += 16) {
            const R = d[i] / 255, G = d[i + 1] / 255, B = d[i + 2] / 255, mx = Math.max(R, G, B), mn = Math.min(R, G, B), dl = mx - mn; tot++;
            if (mx < .22 || dl / (mx || 1) < .32) continue;
            let hue = mx === R ? ((G - B) / dl) % 6 : mx === G ? (B - R) / dl + 2 : (R - G) / dl + 4; hue = (hue * 60 + 360) % 360;
            for (const k in HUES) if (HUES[k].test(hue)) count[k] = (count[k] || 0) + 1;
          }
          shot.src = cv.toDataURL('image/jpeg', .6); shot.hidden = false;
          const want = s.cols[step], share = (count[want] || 0) / tot;
          if (share >= s.need) { step++; if (step >= s.cols.length) return api.solve(); api.sfx('ok'); fb.textContent = tr('Locked. Next colour.'); show(); }
          else { const top = Object.entries(count).sort((a, b) => b[1] - a[1])[0]; fb.textContent = top && top[0] !== want && top[1] / tot > .15 ? L`That reads as mostly ${top[0]}. Try again with something ${want}.` : L`Only ${Math.round(share * 100)}% ${want}. Get closer so the colour fills the frame.`; api.sfx('bad'); }
        });
        show(); el.append(row, b, h('p', 'note', 'A missed scan costs nothing. No camera on this device? Choose any photo, or skip the task below.'));
      },
    },

    wires: {
      title: 'Cut the right wire', icon: '✂️', par: 120, paired: true,
      make(c) {
        const r = c.r, names = Object.keys(WIRE_COL), n = ri(r, 4, [4, 5, 6][c.level]);
        const wires = Array.from({ length: n }, () => pick(r, names));
        const sections = {}; const counts = c.level === 0 ? [n] : c.level === 1 ? [...new Set([n, n === 4 ? 5 : 4])].sort() : [4, 5, 6];
        counts.forEach(k => {
          const rules = Array.from({ length: [2, 3, 4][c.level] }, () => {
            const col = pick(r, names), cond = pick(r, ['none', 'many', 'one', 'last', 'first']);
            const act = (cond === 'many' || cond === 'one') && r() < .6 ? { of: pick(r, ['first', 'last']), col } : { pos: ri(r, 1, k) };
            return { cond, col, act };
          });
          sections[k] = { rules, def: ri(r, 1, k) };
        });
        const cnt = col => wires.filter(w => w === col).length;
        const test = ru => ({ none: cnt(ru.col) === 0, many: cnt(ru.col) > 1, one: cnt(ru.col) === 1, last: wires[n - 1] === ru.col, first: wires[0] === ru.col })[ru.cond];
        const sec = sections[n], hit = sec.rules.find(test);
        const ans = !hit ? sec.def - 1 : hit.act.pos ? hit.act.pos - 1 : hit.act.of === 'first' ? wires.indexOf(hit.act.col) : wires.lastIndexOf(hit.act.col);
        return { wires, sections, ans, ask: 'One of these wires is safe to cut. You cannot see the rules. Describe your wires to your partner.', hint: L`It is not the ${ord(ans === 0 ? 2 : 1)} wire.` };
      },
      mount(el, s, api) {
        const box = h('div', 'wires');
        s.wires.forEach((w, i) => { const b = h('button', 'wire'); b.style.setProperty('--wc', WIRE_COL[w]); b.setAttribute('aria-label', L`Cut wire ${i + 1}, ${w}`); b.append(h('span', 'num', i + 1), h('span', 'w'), h('span', 'nm', w)); b.onclick = () => { if (i === s.ans) { b.classList.add('cut'); api.solve(); } else api.wrong('Wrong wire. The alarm chirps.'); }; box.append(b); });
        el.append(box, h('p', 'note', 'Wires are numbered from the top. Tap a wire to cut it.'));
      },
      manual(el, s) {
        const T = { none: c => L`there are no ${c} wires`, many: c => L`there is more than one ${c} wire`, one: c => L`there is exactly one ${c} wire`, last: c => L`the last wire is ${c}`, first: c => L`the first wire is ${c}` };
        const A = a => a.pos ? L`cut the ${ord(a.pos)} wire` : a.of === 'first' ? L`cut the first ${a.col} wire` : L`cut the last ${a.col} wire`;
        const d = h('div', 'manual-rules'); d.append(h('p', 'note', 'Ask how many wires there are and their colours from top to bottom. Use the first rule that is true.'));
        Object.entries(s.sections).forEach(([k, sec]) => { d.append(h('h3', '', L`${k} wires`)); const ol = h('ol'); sec.rules.forEach((ru, i) => ol.append(h('li', '', i ? L`Otherwise, if ${T[ru.cond](ru.col)}, ${A(ru.act)}.` : L`If ${T[ru.cond](ru.col)}, ${A(ru.act)}.`))); ol.append(h('li', '', L`Otherwise, cut the ${ord(sec.def)} wire.`)); d.append(ol); });
        el.append(d);
      },
    },

    symbols: {
      title: 'Press the symbols', icon: '🔣', par: 110, paired: true,
      make(c) {
        const r = c.r, nc = [1, 3, 4][c.level], need = [4, 4, 5][c.level];
        for (;;) {
          const cols = Array.from({ length: nc }, () => shuffle(r, GLY).slice(0, 6)), ci = ri(r, 0, nc - 1);
          const chosen = shuffle(r, [0, 1, 2, 3, 4, 5]).slice(0, need);
          const keys = cols[ci].filter((_, i) => chosen.includes(i));
          if (cols.some((col, i) => i !== ci && keys.every(k => col.includes(k)))) continue;
          return { cols, keys, pad: shuffle(r, keys), ask: 'These symbols must be pressed in a secret order. Describe them to your partner, who holds the order.', hint: L`Start with ${keys[0]}.` };
        }
      },
      mount(el, s, api) {
        const box = h('div', 'glyphs'); let i = 0;
        s.pad.forEach(gl => { const b = h('button', 'glyph', gl); b.onclick = () => { if (b.classList.contains('hit')) return; if (gl === s.keys[i]) { b.classList.add('hit'); api.sfx('tick'); if (++i === s.keys.length) api.solve(); } else { i = 0; box.querySelectorAll('.hit').forEach(x => x.classList.remove('hit')); api.wrong('Wrong order. The pad resets.'); } }; box.append(b); });
        el.append(box);
      },
      manual(el, s) {
        el.append(h('p', 'note', s.cols.length > 1 ? 'Find the one column that contains all of their symbols. They press them from top to bottom of that column.' : 'They press their symbols in this order, top to bottom.'));
        const d = h('div', 'cols'); s.cols.forEach((col, i) => { const c = h('div', 'gcol'); c.append(h('small', '', L`COL ${i + 1}`)); col.forEach(g => c.append(h('span', '', g))); d.append(c); }); el.append(d);
      },
    },

    badge: {
      title: 'Show your badge', icon: '🪪', par: 40,
      make(c) { return { ask: 'Type the badge ID you were given in the opening briefing.', hint: L`Your badge ID was ${c.badge}.`, input: { ph: 'e.g. K7-4Q2' }, check: v => norm(v) === norm(c.badge) }; },
      mount(el) { el.append(h('p', 'note', 'It was shown once, next to your role card. Check your notes.')); },
    },
  };

  const badgeFor = (seed, pid) => { const r = makeRng(seed + 'badge' + pid), A = 'ACEFHJKLMNPRTWXY'; return pick(r, [...A]) + ri(r, 2, 9) + '-' + ri(r, 2, 9) + pick(r, [...A]) + ri(r, 2, 9); };

  // Which task types a player gets in an act (specialty first), given their seat and role.
  function planAct(game, pid, act) {
    const A = ACTS[act], idx = game.order.indexOf(pid), role = ROLES.find(r => r.id === game.roles[pid]) || ROLES[0];
    const shift = Math.floor(makeRng(game.seed + 'plan' + act)() * A.pool.length);
    const n = A.rounds - (A.badge ? 1 : 0);
    let types = Array.from({ length: n }, (_, r) => A.pool[(idx + r + shift) % A.pool.length]);
    const sp = types.findIndex(t => role.spec.includes(t)); if (sp > 0) types.unshift(types.splice(sp, 1)[0]);
    if (A.badge) types.unshift('badge');
    return types.map((type, round) => ({ act, round, type, key: `a${act}r${round}`, special: role.spec.includes(type) }));
  }
  function specFor(game, pid, task) {
    const level = (game.levels || {})[pid] ?? 1;
    return TASKS[task.type].make({ r: makeRng(`${game.seed}|${game.run}|${pid}|${task.key}`), act: task.act, level, idx: game.order.indexOf(pid), badge: badgeFor(game.seed + game.run, pid) });
  }

  // ---------- vaults ----------
  const VCOL = [['RED', '#ff5d6c'], ['BLUE', '#4d8dff'], ['GOLD', '#f2b84b'], ['MINT', '#5fe0b0'], ['VIOLET', '#b98cff'], ['WHITE', '#eef1ff'], ['ORANGE', '#ff9d5c'], ['PINK', '#ff8fb8'], ['CYAN', '#7fe3ff']];
  const FINAL = { 4: 'PIER', 5: 'CRYPT', 6: 'BELFRY', 7: 'CISTERN', 8: 'BOATYARD', 9: 'AERODROME' };
  function vaultFor(game, act, active, kh) {
    const r = makeRng(`${game.seed}|${game.run}|vault${act}`), holders = active.filter(p => p !== kh);
    const len = Math.min(9, Math.max(4, holders.length));
    const code = act === 3 ? [...FINAL[len]] : Array.from({ length: len }, () => String(ri(r, 0, 9)));
    const cols = shuffle(r, VCOL).slice(0, len), give = holders.length ? holders : [kh];
    const frags = shuffle(r, code.map((ch, i) => i)).map((pos, n) => {
      const pid = give[n % give.length], lv = (game.levels || {})[pid] ?? 1, d = +code[pos];
      let label = act === 3 ? L`${ord(pos + 1)} letter` : L`${ord(pos + 1)} digit`, value = code[pos], color = null, eq = false;
      if (act === 1) { label = cols[pos][0]; color = cols[pos][1]; }
      if (act === 2) {
        label = L`Dial ${pos + 1}`; eq = true;
        if (lv === 0) { const a = ri(r, 0, d); value = `${a} + ${d - a}`; }
        else if (lv === 1) { const b = ri(r, 2, 9), a = d + b; value = `${a} − ${b}`; }
        else { const a = ri(r, 3, 9), b = ri(r, 3, 9), k = ((d - a * b) % 10 + 10) % 10; value = L`last digit of ${a} × ${b} + ${k}`; }
      }
      return { pid, pos, label, value, color, eq };
    });
    return { L: len, code: code.join(''), letters: act === 3, slots: code.map((_, i) => act === 1 ? { label: cols[i][0], color: cols[i][1] } : { label: act === 2 ? L`DIAL ${i + 1}` : String(i + 1) }), frags };
  }

  // Between-act twists: one per act break, different every run.
  function eventFor(game, act, active) {
    const r = makeRng(`${game.seed}|${game.run}|event`), kinds = shuffle(r, ['promo', 'swap', 'bonus', 'malus']);
    let kind = kinds[act % 4]; const rr = makeRng(`${game.seed}|${game.run}|ev${act}`);
    if (kind === 'swap' && active.length < 2) kind = 'bonus';
    const two = shuffle(rr, active);
    return { kind, a: two[0], b: two[1], delta: kind === 'bonus' ? 120 : kind === 'malus' ? -90 : 0 };
  }

  window.EG = { makeRng, pick, ri, shuffle, norm, ord, LEVELS, ROLES, PERKS, STORY, ACTS, FLAVOUR, TASKS, planAct, specFor, vaultFor, eventFor, badgeFor };
})();
