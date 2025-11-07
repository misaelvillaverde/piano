// UI Controls for audio parameters and effects

// Wait for Tone.js and other scripts to load
document.addEventListener('DOMContentLoaded', () => {
  initializeKnobs();
  initializeEffectButtons();
  initializeVisualizer();
});

// Knob Control System
function initializeKnobs() {
  const knobs = document.querySelectorAll('.knob');

  knobs.forEach(knob => {
    let isDragging = false;
    let startY = 0;
    let startValue = 0;

    const param = knob.dataset.param;
    const min = parseFloat(knob.dataset.min);
    const max = parseFloat(knob.dataset.max);
    let currentValue = parseFloat(knob.dataset.value);

    const indicator = knob.querySelector('.knob-indicator');
    const valueDisplay = knob.parentElement.querySelector('.knob-value');

    // Initialize knob position
    updateKnobRotation(currentValue, min, max, indicator);

    // Mouse events
    knob.addEventListener('mousedown', (e) => {
      isDragging = true;
      startY = e.clientY;
      startValue = currentValue;
      document.body.style.cursor = 'ns-resize';
      e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;

      const deltaY = startY - e.clientY;
      const range = max - min;
      const sensitivity = range / 200; // 200px for full range

      currentValue = Math.max(min, Math.min(max, startValue + deltaY * sensitivity));

      updateKnobRotation(currentValue, min, max, indicator);
      updateKnobValue(param, currentValue, valueDisplay);
      applyParameterChange(param, currentValue);
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        document.body.style.cursor = 'default';
      }
    });

    // Wheel event for fine control
    knob.addEventListener('wheel', (e) => {
      e.preventDefault();
      const range = max - min;
      const step = range / 100;

      currentValue = Math.max(min, Math.min(max, currentValue - (e.deltaY > 0 ? step : -step)));

      updateKnobRotation(currentValue, min, max, indicator);
      updateKnobValue(param, currentValue, valueDisplay);
      applyParameterChange(param, currentValue);
    });
  });
}

function updateKnobRotation(value, min, max, indicator) {
  const percentage = (value - min) / (max - min);
  const rotation = (percentage * 270) - 135; // -135° to +135° (270° total range)
  indicator.style.transform = `translateX(-50%) rotate(${rotation}deg)`;
}

function updateKnobValue(param, value, display) {
  let displayText = '';

  switch(param) {
    case 'attack':
    case 'release':
      displayText = `${value.toFixed(2)}s`;
      break;
    case 'filter':
      displayText = `${Math.round(value)}Hz`;
      break;
    case 'reverb':
      displayText = `${Math.round(value * 100)}%`;
      break;
    case 'volume':
      displayText = `${value.toFixed(1)}dB`;
      break;
  }

  display.textContent = displayText;
}

function applyParameterChange(param, value) {
  // Wait for audioControls to be defined
  if (typeof audioControls === 'undefined') return;

  switch(param) {
    case 'attack':
      audioControls.attack = value;
      // Update sampler attack if it supports it
      if (sampler.attack !== undefined) {
        sampler.attack = value;
      }
      break;

    case 'release':
      audioControls.release = value;
      if (sampler.release !== undefined) {
        sampler.release = value;
      }
      break;

    case 'filter':
      if (audioControls.filter && audioControls.filter.node) {
        audioControls.filter.node.frequency.rampTo(value, 0.1);
      }
      break;

    case 'reverb':
      if (audioControls.reverb && audioControls.reverb.node) {
        audioControls.reverb.node.wet.rampTo(value, 0.1);
      }
      break;

    case 'volume':
      if (audioControls.volume && audioControls.volume.node) {
        audioControls.volume.node.volume.rampTo(value, 0.1);
      }
      break;
  }
}

// Effect Button Controls
function initializeEffectButtons() {
  const effectButtons = document.querySelectorAll('.effect-btn');

  effectButtons.forEach(button => {
    button.addEventListener('click', () => {
      const effect = button.dataset.effect;
      const isActive = button.classList.contains('active');

      // Toggle active state
      button.classList.toggle('active');

      // Apply effect change
      toggleEffect(effect, !isActive);
    });
  });
}

function toggleEffect(effect, enabled) {
  // Wait for audioControls to be defined
  if (typeof audioControls === 'undefined') return;

  switch(effect) {
    case 'reverb':
      if (audioControls.reverb && audioControls.reverb.node) {
        audioControls.reverb.enabled = enabled;
        audioControls.reverb.node.wet.rampTo(enabled ? 0.3 : 0, 0.1);
      }
      break;

    case 'delay':
      if (audioControls.delay && audioControls.delay.node) {
        audioControls.delay.enabled = enabled;
        audioControls.delay.node.wet.rampTo(enabled ? 0.3 : 0, 0.1);
      }
      break;

    case 'chorus':
      if (audioControls.chorus && audioControls.chorus.node) {
        audioControls.chorus.enabled = enabled;
        audioControls.chorus.node.wet.rampTo(enabled ? 0.5 : 0, 0.1);
      }
      break;
  }
}

// Audio Visualizer
let analyser;
let visualizerAnimationId;

function initializeVisualizer() {
  const canvas = document.getElementById('visualizer');
  const ctx = canvas.getContext('2d');

  // Set canvas size
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  // Wait for Tone.js to be ready
  const startVisualizer = () => {
    if (typeof Tone === 'undefined') {
      setTimeout(startVisualizer, 100);
      return;
    }

    // Create analyser
    analyser = new Tone.Analyser('waveform', 512);

    // Connect to master output
    Tone.Destination.connect(analyser);

    // Start animation
    drawWaveform(ctx, canvas);
  };

  startVisualizer();
}

function drawWaveform(ctx, canvas) {
  visualizerAnimationId = requestAnimationFrame(() => drawWaveform(ctx, canvas));

  if (!analyser) return;

  const values = analyser.getValue();
  const width = canvas.width;
  const height = canvas.height;

  // Clear canvas
  ctx.fillStyle = '#3B4252';
  ctx.fillRect(0, 0, width, height);

  // Draw waveform
  ctx.beginPath();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#88C0D0';
  ctx.shadowBlur = 10;
  ctx.shadowColor = '#88C0D0';

  const sliceWidth = width / values.length;
  let x = 0;

  for (let i = 0; i < values.length; i++) {
    const v = (values[i] + 1) / 2; // Normalize to 0-1
    const y = v * height;

    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }

    x += sliceWidth;
  }

  ctx.stroke();

  // Draw center line
  ctx.beginPath();
  ctx.lineWidth = 1;
  ctx.strokeStyle = '#434C5E';
  ctx.shadowBlur = 0;
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (visualizerAnimationId) {
    cancelAnimationFrame(visualizerAnimationId);
  }
});
