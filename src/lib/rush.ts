/** The simulation on the first screen: fifty requests reach a gate behind which three places are left. */
export const PEOPLE = 50;
export const PLACES = 3;
export const GATE = { x: 1030, y: 180, gap: 20 };
export const SLOTS = [76, 180, 284] as const;
const SLOT_X = 1290;
/** Without a lock the app reads the number of free places first and writes the new one this many seconds later. */
const LATENCY = 0.13;

export type Request = {
  id: number;
  /** The way to the gate. */
  way: string;
  /** The way from the gate: to a place, or back out. */
  after: string;
  start: number;
  takes: number;
  arrives: number;
  /** DOUBLE: let in although all places were gone. */
  outcome: "PLACE" | "DOUBLE" | "AWAY";
  slot: number;
  end: readonly [number, number];
};
export type Rush = { requests: Request[]; sold: number; away: number; double: number; /** Buyers per place. */ perSlot: number[]; closes: number; ends: number };

/** mulberry32: small, and the same numbers on the server and in the browser. */
function random(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n = (value: number) => Math.round(value * 10) / 10;

export function rush(seed: number, locked: boolean): Rush {
  const next = random(seed);
  const people = Array.from({ length: PEOPLE }, (_, id) => {
    const edge = next();
    const [x, y] = edge < 0.62 ? [-20, -10 + next() * 380] : [next() * 640, edge < 0.81 ? -20 : 380];
    const lane = GATE.y + (next() - 0.5) * 20;
    const reach = GATE.x - x;
    const bend = (next() - 0.5) * 60;
    const way = `M${n(x)} ${n(y)}C${n(x + reach * (0.3 + next() * 0.2))} ${n(y + bend)} ${n(GATE.x - reach * (0.22 + next() * 0.2))} ${n(lane)} ${GATE.x} ${n(lane)}`;
    const start = next() * 1.1;
    const takes = 0.75 + next() * 0.55;
    return { id, way, lane, start, takes, arrives: start + takes, up: next() < 0.5, far: next(), wide: next() };
  }).sort((a, b) => a.arrives - b.arrives);

  const written: number[] = [];
  const perSlot = SLOTS.map(() => 0);
  let closes = 0;
  const requests = people.map(({ id, way, lane, start, takes, arrives, up, far, wide }): Request => {
    // With the lock, reading and writing are one step. Without it, whoever arrives in between still reads the old number.
    const known = written.filter((time) => time <= arrives).length;
    const base = { id, way, start, takes, arrives };
    if (known < PLACES) {
      written.push(locked ? arrives : arrives + LATENCY);
      if (written.length >= PLACES) closes = written[PLACES - 1]!;
      const slot = (written.length - 1) % PLACES;
      const double = written.length > PLACES;
      const y = SLOTS[slot]! + perSlot[slot]! * 11;
      perSlot[slot] = perSlot[slot]! + 1;
      return { ...base, after: `M${GATE.x} ${n(lane)}C${GATE.x + 80} ${n(lane)} ${GATE.x + 90} ${y} ${GATE.x + 170} ${y}L${SLOT_X} ${y}`, outcome: double ? "DOUBLE" : "PLACE", slot, end: [SLOT_X, y] };
    }
    const side = up ? -1 : 1;
    const out = GATE.y + side * 204;
    const x = 520 + far * 380;
    // They bounce off: straight back from the gate, then out of the picture in one bend.
    return { ...base, after: `M${GATE.x} ${n(lane)}C${n(GATE.x - 4)} ${n(lane + side * (54 + wide * 60))} ${n(Math.min(x + 190 + wide * 60, GATE.x - 24))} ${n(out - side * (46 + wide * 40))} ${n(x)} ${out}`, outcome: "AWAY", slot: -1, end: [n(x), out] };
  });
  const sold = written.length;
  return { requests, sold, away: PEOPLE - sold, double: Math.max(0, sold - PLACES), perSlot, closes, ends: requests.at(-1)!.arrives + 0.8 };
}
