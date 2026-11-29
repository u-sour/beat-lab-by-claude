'use strict';
// Records pad hits with timestamps and replays them.
BeatLab.Recorder = class {
  constructor() { this.events = []; this.recording = false; this.timers = []; this.start = 0; }

  begin() { this.events = []; this.recording = true; this.start = performance.now(); }
  end()   { this.recording = false; }
  add(id) { if (this.recording) this.events.push({ id, t: performance.now() - this.start }); }
  clear() { this.stop(); this.events = []; }
  get size() { return this.events.length; }

  play(onHit, onDone) {
    this.stop();
    this.events.forEach(e => this.timers.push(setTimeout(() => onHit(e.id), e.t)));
    const last = this.events.length ? this.events[this.events.length - 1].t + 400 : 0;
    this.timers.push(setTimeout(onDone, last));
  }

  stop() { this.timers.forEach(clearTimeout); this.timers = []; }
};
