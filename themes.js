// Theme definitions
const themes = {
  nord: {
    name: 'Nord',
    background: '#2E3440',
    keyWhite: '#D8DEE9',
    keyBlack: '#434C5E',
    keyText: '#2E3440',
    keyBlackText: '#D8DEE9',
    button: '#BF616A',
    buttonText: '#ECEFF4',
    // Animation colors for white keys
    animColors1: ['#B48EAD', '#81A1C1', '#EBCB8B', '#88C0D0'],
    // Animation colors for black keys
    animColors2: ['#BF616A', '#D08770', '#5E81AC', '#A3BE8C']
  },

  gruvboxDark: {
    name: 'Gruvbox Dark',
    background: '#282828',
    keyWhite: '#ebdbb2',
    keyBlack: '#3c3836',
    keyText: '#282828',
    keyBlackText: '#ebdbb2',
    button: '#cc241d',
    buttonText: '#ebdbb2',
    animColors1: ['#b16286', '#458588', '#d79921', '#689d6a'],
    animColors2: ['#cc241d', '#d65d0e', '#98971a', '#b16286']
  },

  gruvboxLight: {
    name: 'Gruvbox Light',
    background: '#fbf1c7',
    keyWhite: '#3c3836',
    keyBlack: '#ebdbb2',
    keyText: '#fbf1c7',
    keyBlackText: '#3c3836',
    button: '#cc241d',
    buttonText: '#fbf1c7',
    animColors1: ['#b16286', '#458588', '#d79921', '#689d6a'],
    animColors2: ['#cc241d', '#d65d0e', '#98971a', '#b16286']
  },

  rosePine: {
    name: 'Rose Pine',
    background: '#191724',
    keyWhite: '#e0def4',
    keyBlack: '#26233a',
    keyText: '#191724',
    keyBlackText: '#e0def4',
    button: '#eb6f92',
    buttonText: '#e0def4',
    animColors1: ['#c4a7e7', '#9ccfd8', '#f6c177', '#ebbcba'],
    animColors2: ['#eb6f92', '#31748f', '#9ccfd8', '#c4a7e7']
  },

  rosePineMoon: {
    name: 'Rose Pine Moon',
    background: '#232136',
    keyWhite: '#e0def4',
    keyBlack: '#393552',
    keyText: '#232136',
    keyBlackText: '#e0def4',
    button: '#eb6f92',
    buttonText: '#e0def4',
    animColors1: ['#c4a7e7', '#9ccfd8', '#f6c177', '#ea9a97'],
    animColors2: ['#eb6f92', '#3e8fb0', '#9ccfd8', '#c4a7e7']
  },

  rosePineDawn: {
    name: 'Rose Pine Dawn',
    background: '#faf4ed',
    keyWhite: '#575279',
    keyBlack: '#f2e9e1',
    keyText: '#faf4ed',
    keyBlackText: '#575279',
    button: '#b4637a',
    buttonText: '#faf4ed',
    animColors1: ['#907aa9', '#56949f', '#ea9d34', '#d7827e'],
    animColors2: ['#b4637a', '#286983', '#56949f', '#907aa9']
  },

  duckbones: {
    name: 'Duckbones',
    background: '#0f0f0f',
    keyWhite: '#c6c6c6',
    keyBlack: '#3a3a3a',
    keyText: '#0f0f0f',
    keyBlackText: '#c6c6c6',
    button: '#d26937',
    buttonText: '#c6c6c6',
    animColors1: ['#8ab4d8', '#7d9e3f', '#d26937', '#b891ba'],
    animColors2: ['#d26937', '#8ab4d8', '#7d9e3f', '#b891ba']
  }
};

// Current theme
let currentTheme = 'nord';

// Apply theme to the document
function applyTheme(themeName) {
  const theme = themes[themeName];
  if (!theme) return;

  const root = document.documentElement;

  // Set CSS custom properties
  root.style.setProperty('--bg-primary', theme.background);
  root.style.setProperty('--key-white', theme.keyWhite);
  root.style.setProperty('--key-black', theme.keyBlack);
  root.style.setProperty('--key-text', theme.keyText);
  root.style.setProperty('--key-black-text', theme.keyBlackText);
  root.style.setProperty('--button-bg', theme.button);
  root.style.setProperty('--button-text', theme.buttonText);

  // Set animation colors (used by music.js)
  root.style.setProperty('--anim-color-1-0', theme.animColors1[0]);
  root.style.setProperty('--anim-color-1-1', theme.animColors1[1]);
  root.style.setProperty('--anim-color-1-2', theme.animColors1[2]);
  root.style.setProperty('--anim-color-1-3', theme.animColors1[3]);

  root.style.setProperty('--anim-color-2-0', theme.animColors2[0]);
  root.style.setProperty('--anim-color-2-1', theme.animColors2[1]);
  root.style.setProperty('--anim-color-2-2', theme.animColors2[2]);
  root.style.setProperty('--anim-color-2-3', theme.animColors2[3]);

  currentTheme = themeName;

  // Save preference to localStorage
  localStorage.setItem('pianoTheme', themeName);
}

// Get computed color from CSS variable
function getThemeColor(varName) {
  return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
}

// Get animation colors array
function getAnimColors1() {
  return [
    getThemeColor('--anim-color-1-0'),
    getThemeColor('--anim-color-1-1'),
    getThemeColor('--anim-color-1-2'),
    getThemeColor('--anim-color-1-3')
  ];
}

function getAnimColors2() {
  return [
    getThemeColor('--anim-color-2-0'),
    getThemeColor('--anim-color-2-1'),
    getThemeColor('--anim-color-2-2'),
    getThemeColor('--anim-color-2-3')
  ];
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', () => {
  // Load saved theme or use default
  const savedTheme = localStorage.getItem('pianoTheme') || 'nord';
  applyTheme(savedTheme);

  // Set the select element to the current theme
  const themeSelect = document.getElementById('theme-select');
  if (themeSelect) {
    themeSelect.value = savedTheme;
  }
});
