export const norm = (s) =>
  String(s)
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
export const short = (r) =>
  r.title
    .split(/\s+\//)[0]
    .replace(/\[enregistrement sonore\]/gi, '')
    .replace(/\.$/, '')
    .trim();
export function match(r, { q = '', year = '', label = '', image = '' }) {
  const s = norm(
    [r.id, r.title, r.performer, r.composer, r.label, r.year].join(' '),
  );
  return (
    (!year || String(r.year) === year) &&
    (!label || label === r.label) &&
    (!image || r.image) &&
    norm(q)
      .split(' ')
      .every((w) => s.includes(w))
  );
}
export function speed(rpm, base = 78) {
  const rate = rpm / base;
  return { hz: 440 * rate, seconds: 180 / rate, shift: 12 * Math.log2(rate) };
}
export function randomOther(rows, id, random = Math.random) {
  const pool = rows.filter((r) => r.audio && r.id !== id);
  return pool[Math.floor(random() * pool.length)] || rows.find((r) => r.audio);
}
