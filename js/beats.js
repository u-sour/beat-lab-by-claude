'use strict';
// Generates 100 sample beats: 10 styles x 10 variations (16-step patterns).
BeatLab.Beats = (() => {
  const styles = [
    { name: 'Rock',    bpm: 100, p: { kick: 'x.....x.x.......', snare: '....x.......x...', hihat: 'x.x.x.x.x.x.x.x.' } },
    { name: 'Pop',     bpm: 110, p: { kick: 'x...x...x...x...', snare: '....x.......x...', hihat: 'x.x.x.x.x.x.x.x.' } },
    { name: 'Funk',    bpm: 105, p: { kick: 'x..x..x...x..x..', snare: '....x..x.x..x...', hihat: 'xxxxxxxxxxxxxxxx' } },
    { name: 'Hip-Hop', bpm: 90,  p: { kick: 'x.....x...x.....', snare: '....x.......x...', hihat: 'x.x.x.x.x.x.x.x.' } },
    { name: 'Disco',   bpm: 120, p: { kick: 'x...x...x...x...', snare: '....x.......x...', openhat: '..x...x...x...x.', hihat: 'x...x...x...x...' } },
    { name: 'House',   bpm: 124, p: { kick: 'x...x...x...x...', snare: '....x.......x...', openhat: '..x...x...x...x.' } },
    { name: 'Reggae',  bpm: 78,  p: { kick: '........x.......', snare: '........x.......', hihat: 'x.x.x.x.x.x.x.x.' } },
    { name: 'Metal',   bpm: 140, p: { kick: 'x.x.x.x.x.x.x.x.', snare: '....x.......x...', crash: 'x...............', ride: '..x...x...x...x.' } },
    { name: 'Blues',   bpm: 85,  p: { kick: 'x.....x.x.....x.', snare: '....x.......x...', ride: 'x.x.x.x.x.x.x.x.' } },
    { name: 'Latin',   bpm: 112, p: { kick: 'x..x..x...x.x...', snare: '..x..x..x..x....', tom1: '..x....x..x.....', ride: 'x.x.x.x.x.x.x.x.' } }
  ];

  const add = (p, id, steps) => {
    const a = (p[id] || '................').split('');
    steps.forEach(i => (a[i] = 'x'));
    p[id] = a.join('');
  };
  const odd = [1, 3, 5, 7, 9, 11, 13, 15];

  // Ten variations applied on top of each base groove.
  const variations = [
    p => p,
    p => add(p, 'hihat', odd),
    p => add(p, 'kick', [10]),
    p => add(p, 'snare', [7, 15]),
    p => add(p, 'openhat', [14]),
    p => add(p, 'crash', [0]),
    p => { ['tom1', 'tom2', 'tom3', 'tom3'].forEach((t, i) => add(p, t, [12 + i])); },
    p => { p.snare = '........x.......'; },
    p => add(p, 'kick', [3, 7, 11]),
    p => { add(p, 'kick', [10]); add(p, 'crash', [0]); add(p, 'tom3', [14, 15]); }
  ];

  const list = [];
  styles.forEach(s => variations.forEach((v, i) => {
    const p = { ...s.p };
    v(p);
    list.push({ name: `${s.name} #${i + 1}`, style: s.name, bpm: s.bpm + (i % 5) * 4, pattern: p });
  }));

  let timer = null, step = 0;
  const stop = () => { clearInterval(timer); timer = null; };

  return {
    list,
    stop,
    get playing() { return timer !== null; },
    play(beat, onHit) {
      stop(); step = 0;
      const tick = () => {
        Object.entries(beat.pattern).forEach(([id, s]) => { if (s[step] === 'x') onHit(id); });
        step = (step + 1) % 16;
      };
      tick();
      timer = setInterval(tick, 60000 / beat.bpm / 4);
    }
  };
})();
