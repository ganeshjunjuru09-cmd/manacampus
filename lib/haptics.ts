export function haptic(pattern: number | number[] = 10) {
  try {
    if (typeof navigator === 'undefined' || !navigator.vibrate) return;
    navigator.vibrate(pattern);
  } catch {
    // fail silently
  }
}

export function hapticLight() {
  haptic(10);
}

export function hapticMedium() {
  haptic(20);
}

export function hapticSuccess() {
  haptic([10, 30, 10]);
}
