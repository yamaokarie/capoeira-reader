export function formatTime(secs: number): string {
  const clamped = Math.max(0, Math.floor(secs));
  const hours = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const sec = clamped % 60;
  const ss = sec.toString().padStart(2, "0");
  const mm = mins.toString().padStart(2, "0");
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function firstSentence(text: string, max = 72): string {
  const trimmed = text.trim();
  if (!trimmed) return "";
  const sentence = trimmed.split(/[.!?\n]/)[0]?.trim() ?? trimmed;
  if (sentence.length <= max) return sentence;
  return `${sentence.slice(0, max - 1).trimEnd()}…`;
}

export function excerpt(text: string, max = 180): string {
  const trimmed = text.trim();
  if (trimmed.length <= max) return trimmed;
  return `${trimmed.slice(0, max - 1).trimEnd()}…`;
}

// Reads a shared link's `t` value: plain seconds ("83", "83.5"), clock time
// ("1:23", "1:02:03") or YouTube-style units ("1m23s", "90s", "1h2m3s").
// Returns null for anything else, so a bad link just starts at 0.
export function parseTimeParam(value: string | string[] | undefined): number | null {
  const raw = (Array.isArray(value) ? value[0] : value)?.trim().toLowerCase();
  if (!raw) return null;

  let seconds: number | null = null;
  if (/^\d+(\.\d+)?$/.test(raw)) {
    seconds = parseFloat(raw);
  } else if (/^\d+(:\d{1,2}){1,2}$/.test(raw)) {
    seconds = raw.split(":").reduce((total, part) => total * 60 + Number(part), 0);
  } else {
    const units = raw.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+(?:\.\d+)?)s)?$/);
    if (units && (units[1] || units[2] || units[3])) {
      seconds =
        Number(units[1] ?? 0) * 3600 + Number(units[2] ?? 0) * 60 + Number(units[3] ?? 0);
    }
  }
  return seconds !== null && Number.isFinite(seconds) && seconds > 0 ? seconds : null;
}
