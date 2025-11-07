// Tone.Synth is a basic synthesizer with a single oscillator
const synth = new Tone.PolySynth().toDestination();
synth.volume.value = -6;

const sampler = new Tone.Sampler({
  urls: {
    C4: "C4.mp3",
    "D#4": "Ds4.mp3",
    "F#4": "Fs4.mp3",
    A4: "A4.mp3",
  },
  release: 1,
  baseUrl: "https://tonejs.github.io/audio/salamander/",
}).toDestination();

const notes = {};

// Get theme colors from CSS variables
function getThemeColors() {
  const root = document.documentElement;
  const getColor = (varName) => getComputedStyle(root).getPropertyValue(varName).trim();

  const colors1 = [
    getColor('--anim-color-1-0'),
    getColor('--anim-color-1-1'),
    getColor('--anim-color-1-2'),
    getColor('--anim-color-1-3')
  ];

  const colors2 = [
    getColor('--anim-color-2-0'),
    getColor('--anim-color-2-1'),
    getColor('--anim-color-2-2'),
    getColor('--anim-color-2-3')
  ];

  const keyWhite = getColor('--key-white');
  const keyBlack = getColor('--key-black');

  return { colors1, colors2, keyWhite, keyBlack };
}

piano.addEventListener("mousedown", (e) => {
  const key = document.getElementById(e.target.id);
  let color = Math.floor(Math.random() * 4);
  if (key) {
    const note = key.dataset.note;
    if (!notes[note]) {
      const { colors1, colors2 } = getThemeColors();
      sampler.triggerAttack(note);
      notes[note] = true;
      key.classList.contains("key")
        ? (key.style.background = colors1[color])
        : (key.style.background = colors2[color]);
    }
  }
});

piano.addEventListener("mouseup", (e) => {
  const key = document.getElementById(e.target.id);
  if (key) {
    const note = key.dataset.note;
    if (notes[note]) {
      const { keyWhite, keyBlack } = getThemeColors();
      sampler.triggerRelease(note);
      notes[note] = false;
    }
    key.classList.contains("key")
      ? (key.style.background = getThemeColors().keyWhite)
      : (key.style.background = getThemeColors().keyBlack);
  }
});

// handles keyboard events
document.addEventListener("keydown", (e) => {
  const key = document.getElementById(e.key);
  let color = Math.floor(Math.random() * 4);
  if (key) {
    const note = key.dataset.note;
    if (!notes[note]) {
      const { colors1, colors2 } = getThemeColors();
      sampler.triggerAttack(note, Tone.now(), 0.5);
      notes[note] = true;
      key.className == "key"
        ? (key.style.background = colors1[color])
        : (key.style.background = colors2[color]);
    }
  }
});

document.addEventListener("keyup", (e) => {
  const key = document.getElementById(e.key);
  if (key) {
    const note = key.dataset.note;
    if (notes[note]) {
      sampler.triggerRelease(note);
      notes[note] = false;
    }
    key.className == "key"
      ? (key.style.background = getThemeColors().keyWhite)
      : (key.style.background = getThemeColors().keyBlack);
  }
});

// background changing stuff (disabled by default)
const changeBg = () => {
  window.setTimeout(() => {
    const { colors1, colors2 } = getThemeColors();
    const colors = colors1.concat(colors2);
    const color = Math.floor(Math.random() * colors.length);
    document.body.style.background = colors[color];
    changeBg();
  }, 2000);
};
// changeBg();
