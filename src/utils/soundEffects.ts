let audioCtx: AudioContext | null = null;
let tutorialMediaActive = false;
let lastPlayedAt = 0;

export function setTutorialMediaActive(active: boolean) {
  tutorialMediaActive = active;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isAnyLearningMediaPlaying(): boolean {
  if (tutorialMediaActive) return true;
  if (typeof document === 'undefined') return false;

  const mediaEls = document.querySelectorAll('video, audio');
  for (let i = 0; i < mediaEls.length; i += 1) {
    const el = mediaEls[i] as HTMLMediaElement;
    if (!el.paused && !el.ended && el.readyState > 1) {
      return true;
    }
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    if (window.speechSynthesis.speaking) {
      return true;
    }
  }

  return false;
}

export function playButtonClickSound(variant: 'soft' | 'primary' = 'soft') {
  const nowMs = performance.now();
  if (nowMs - lastPlayedAt < 65) return;
  lastPlayedAt = nowMs;

  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (variant === 'primary') {
      // Gentle, cheerful two-step marimba/bubble pop for primary CTA / submit buttons
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(740, now + 0.045);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.075, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.085);
    } else {
      // Light, playful soft pop for navigation, choices, and standard buttons
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(460, now);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.035);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  } catch {
    // Ignore audio context restrictions gracefully
  }
}
