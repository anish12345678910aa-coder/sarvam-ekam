// A conservative phone-motion estimate, not a clinical gait detector.
export class StepDetector {
  constructor() { this.reset(); }
  reset() {
    this.gravity = null;
    this.filtered = 0;
    this.armed = true;
    this.started = null;
    this.lastSample = null;
    this.lastPeak = null;
    this.candidates = [];
    this.confirmed = false;
  }
  push(acceleration, time) {
    if (!acceleration || ![acceleration.x, acceleration.y, acceleration.z].every(Number.isFinite) || !Number.isFinite(time)) return [];
    if (this.lastSample !== null && time - this.lastSample > 3000) this.reset();
    const magnitude = Math.hypot(acceleration.x, acceleration.y, acceleration.z);
    if (this.gravity === null) { this.gravity = magnitude; this.started = time; }
    const delta = this.lastSample === null ? 20 : Math.max(1, time - this.lastSample);
    this.lastSample = time;
    this.gravity += (1 - Math.exp(-delta / 600)) * (magnitude - this.gravity);
    this.filtered += (1 - Math.exp(-delta / 65)) * (magnitude - this.gravity - this.filtered);
    if (this.filtered < 0.15) this.armed = true;
    if (time - this.started < 1000 || !this.armed || this.filtered < 0.7) return [];
    this.armed = false;
    if (this.lastPeak !== null && time - this.lastPeak < 350) return [];
    if (this.lastPeak === null || time - this.lastPeak > 3000) {
      this.candidates = []; this.confirmed = false;
    }
    this.lastPeak = time;
    if (this.confirmed) return [time];
    this.candidates.push(time);
    if (this.candidates.length < 3) return [];
    this.confirmed = true;
    const accepted = this.candidates;
    this.candidates = [];
    return accepted;
  }
}

export function recordIntervals(session, times, previous = null) {
  for (const time of times) {
    session.steps++;
    if (previous !== null) {
      const interval = (time - previous) / 1000;
      if (interval >= 0.35 && interval <= 3) {
        session.intervalCount++;
        session.intervalSum += interval;
        session.intervalSquares += interval * interval;
        if (session.intervalCount % 2) session.oddSum += interval;
        else session.evenSum += interval;
      }
    }
    previous = time;
  }
  return previous;
}

export function timingMetrics(sessions) {
  const measured = sessions.filter(s => s.source === "sensor");
  const count = measured.reduce((sum, s) => sum + s.intervalCount, 0);
  const total = measured.reduce((sum, s) => sum + s.intervalSum, 0);
  const squares = measured.reduce((sum, s) => sum + s.intervalSquares, 0);
  const odd = measured.reduce((sum, s) => sum + s.oddSum, 0);
  const even = measured.reduce((sum, s) => sum + s.evenSum, 0);
  const oddCount = measured.reduce((sum, s) => sum + Math.ceil(s.intervalCount / 2), 0);
  const evenCount = count - oddCount;
  if (count < 10 || !total) return null;
  const mean = total / count;
  return { cadence: 60 / mean, variability: Math.sqrt(Math.max(0, squares / count - mean * mean)) / mean * 100,
    ratio: evenCount && even ? (odd / oddCount) / (even / evenCount) : null };
}

export function estimatedSpeed(sessions) {
  const measured = sessions.filter(s => s.source === "sensor");
  const count = measured.reduce((sum, s) => sum + s.intervalCount, 0);
  const seconds = measured.reduce((sum, s) => sum + s.intervalSum, 0);
  if (count < 10 || !seconds) return null;
  return measured.reduce((sum, s) => sum + s.intervalCount * s.stepLength / 100, 0) / seconds;
}
