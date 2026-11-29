'use strict';
// UI wiring: pads, keyboard, toolbar, sample beats.
(() => {
  const { PADS, Audio, Beats } = BeatLab;
  const $ = id => document.getElementById(id);
  const rec = new BeatLab.Recorder();
  const kit = $('kit'), status = $('status');
  const padEls = {};
  let replaying = false;

  const say = msg => (status.textContent = msg);

  // Build pads
  PADS.forEach(p => {
    const b = document.createElement('button');
    b.className = 'pad';
    b.style.setProperty('--c', p.color);
    b.innerHTML = `<b>${p.name}</b><kbd>${p.label}</kbd>`;
    b.addEventListener('pointerdown', e => { e.preventDefault(); hit(p.id, true); });
    kit.appendChild(b);
    padEls[p.id] = b;
  });

  function flash(id) {
    const el = padEls[id];
    el.classList.add('hit');
    setTimeout(() => el.classList.remove('hit'), 110);
  }

  // Sound + visual; `user` hits are also recorded.
  function hit(id, user = false) {
    Audio.play(id);
    flash(id);
    if (user) { rec.add(id); refresh(); }
  }

  // Keyboard
  document.addEventListener('keydown', e => {
    if (e.repeat || e.target.tagName === 'SELECT') return;
    const pad = PADS.find(p => p.key === e.key.toLowerCase());
    if (pad) { e.preventDefault(); hit(pad.id, true); }
  });

  // Toolbar
  const btnRec = $('btn-record'), btnPlay = $('btn-play'), btnClear = $('btn-clear');

  function refresh() {
    btnPlay.disabled = rec.recording || rec.size === 0;
    btnClear.disabled = rec.recording || rec.size === 0;
    if (rec.recording) say(`Recording… ${rec.size} hits`);
  }

  btnRec.addEventListener('click', () => {
    if (rec.recording) {
      rec.end();
      btnRec.classList.remove('on'); btnRec.textContent = '● Record';
      say(rec.size ? `Saved ${rec.size} hits` : 'Nothing recorded');
    } else {
      rec.stop(); Beats.stop(); replaying = false;
      rec.begin();
      btnRec.classList.add('on'); btnRec.textContent = '■ Stop recording';
      say('Recording… play something');
    }
    refresh();
  });

  btnPlay.addEventListener('click', () => {
    if (replaying) { rec.stop(); replaying = false; btnPlay.textContent = '▶ Playback'; say('Stopped'); return; }
    replaying = true; btnPlay.textContent = '■ Stop playback'; say('Playing your beat…');
    rec.play(id => hit(id), () => { replaying = false; btnPlay.textContent = '▶ Playback'; say('Done'); });
  });

  btnClear.addEventListener('click', () => {
    rec.clear(); replaying = false; btnPlay.textContent = '▶ Playback';
    say('Recording cleared'); refresh();
  });

  // Guide dialog
  const guide = $('guide');
  $('btn-guide').addEventListener('click', () => guide.showModal());
  $('btn-close').addEventListener('click', () => guide.close());

  // Sample beats
  const select = $('beat-select'), btnBeat = $('btn-beat'), bpm = $('bpm');
  Beats.list.forEach((b, i) => {
    let group = select.querySelector(`optgroup[label="${b.style}"]`);
    if (!group) { group = document.createElement('optgroup'); group.label = b.style; select.appendChild(group); }
    group.appendChild(new Option(`${b.name} (${b.bpm} BPM)`, i));
  });

  btnBeat.addEventListener('click', () => {
    const beat = Beats.list[select.value];
    rec.stop(); replaying = false; btnPlay.textContent = '▶ Playback';
    Beats.play(beat, id => hit(id));
    btnBeat.classList.add('live'); bpm.textContent = `${beat.name} · looping`;
  });
  $('btn-stop').addEventListener('click', () => {
    Beats.stop(); btnBeat.classList.remove('live'); bpm.textContent = '';
  });
  select.addEventListener('change', () => { if (Beats.playing) btnBeat.click(); });
})();
