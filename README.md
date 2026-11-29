# BeatLab
A browser drum kit built with HTML, CSS and ES6 JavaScript. No dependencies, no build step, no audio files (sounds are synthesised with the Web Audio API).

## Run
Open `index.html` in a browser.

## Structure
```
beatlab/
├── index.html        Page markup
├── css/styles.css    Responsive, colourful theme
└── js/
    ├── config.js     Namespace + pad/key mapping
    ├── audio.js      Drum synthesiser
    ├── recorder.js   Record / playback engine
    ├── beats.js      Generator for 100 sample beats
    └── app.js        UI and event wiring
```
## Keys
A Crash · S Hi-Hat · D Open Hat · G/H/J Toms · F Snare · Space Kick · K Ride
