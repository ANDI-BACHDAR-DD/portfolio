"use client";

import Link from "next/link";
import { useState } from "react";
import { GATE, PLACES, rush, SLOTS, type Request } from "@/lib/rush";

const TIMES = ["", "once", "twice", "three times", "four times", "five times"];
const time = (seconds: number) => `${seconds.toFixed(2)}s`;
/** Times for the animations in globals.css. They need no script, so the first run starts with the first paint. */
const at = (delay: number, duration: number) => ({ "--at": time(delay), "--for": time(duration) }) as React.CSSProperties;

function Trail({ request }: { request: Request }) {
  const { way, after, start, takes, arrives, outcome, end } = request;
  const away = outcome === "AWAY";
  const tone = outcome === "PLACE" ? "stroke-accent" : "stroke-stop";
  return (
    <>
      <path d={way} pathLength={1} className="trail" stroke="url(#way)" strokeWidth="1.1" style={at(start, takes)} />
      <path d={way} pathLength={1} className="light stroke-ink" strokeWidth="2.6" style={at(start, takes)} />
      {away ? (
        <path d={after} pathLength={1} className="trail trail-out" stroke="url(#away)" strokeWidth="1.1" style={at(arrives, 0.8)} />
      ) : (
        <>
          {/* The whole way lights up once the place is taken. */}
          <path d={way} pathLength={1} className={`trail ${tone}`} strokeWidth="9" opacity="0.13" style={at(arrives, 0.5)} />
          <path d={way} pathLength={1} className={`trail ${tone}`} strokeWidth="1.9" style={at(arrives, 0.5)} />
          <path d={after} pathLength={1} className={`trail ${tone}`} strokeWidth="9" opacity="0.13" style={at(arrives, 0.7)} />
          <path d={after} pathLength={1} className={`trail ${tone}`} strokeWidth="1.9" style={at(arrives, 0.7)} />
          <circle cx={end[0]} cy={end[1]} r="4.5" className={`appear ${outcome === "PLACE" ? "fill-accent" : "fill-stop"}`} style={at(arrives + 0.6, 0.2)} />
        </>
      )}
    </>
  );
}

export function Rush({ live }: { live: string | undefined }) {
  const [{ seed, locked }, setRun] = useState({ seed: 7, locked: true });
  const { requests, sold, away, double, perSlot, closes, ends } = rush(seed, locked);
  const run = `${seed}${locked}`;
  const again = (change: { locked?: boolean }) => setRun((old) => ({ locked: old.locked, ...change, seed: old.seed + 1 }));

  return (
    <div className="mt-10 lg:mt-8">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <p>
            <strong className="font-semibold">50 people press “register” at once. Three places are left.</strong>
          </p>
          <p key={run} aria-live="polite" className="appear" style={at(ends, 0.3)}>
            {double === 0 && !locked ? (
              <>
                {/* Races like this stay hidden most of all when somebody tests them once. */}
                <span className="text-accent">{sold} places sold.</span> Lucky this time. Run it again.
              </>
            ) : double === 0 ? (
              <>
                <span className="text-accent">{sold} places sold,</span> {away} people turned away. Nobody pays for a place that isn’t there.
              </>
            ) : (
              <>
                <span className="text-stop">{sold} places sold, but only {PLACES} exist.</span> {double} {double === 1 ? "person has" : "people have"} paid for nothing.
              </>
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <fieldset className="flex rounded-lg border border-rule p-1">
            <legend className="sr-only">How places are given out</legend>
            {([[true, "With a lock"], [false, "Without"]] as const).map(([value, name]) => (
              <label key={name} className="cursor-pointer rounded-[5px] px-3 py-1.5 text-[0.9rem] text-muted transition-colors hover:text-ink has-checked:bg-raised has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-accent">
                <input type="radio" name="lock" className="sr-only" checked={locked === value} onChange={() => again({ locked: value })} />
                {name}
              </label>
            ))}
          </fieldset>
          <button type="button" onClick={() => again({})} className="button button-quiet">
            Run again
          </button>
        </div>
      </div>

      <svg key={run} viewBox="0 0 1440 360" preserveAspectRatio="xMaxYMid slice" aria-hidden className="mt-4 block h-[13.5rem] w-full sm:h-[18rem] lg:aspect-[1440/330] lg:h-auto lg:max-h-[32rem]" fill="none" strokeLinecap="round">
        <defs>
          <linearGradient id="way" gradientUnits="userSpaceOnUse" x1="0" x2={GATE.x} y1="0" y2="0">
            <stop offset="0" stopColor="var(--beam)" stopOpacity="0.12" />
            <stop offset="1" stopColor="var(--beam)" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="away" gradientUnits="userSpaceOnUse" x1={GATE.x} x2="600" y1="0" y2="0">
            <stop offset="0" stopColor="var(--stop)" stopOpacity="0.85" />
            <stop offset="1" stopColor="var(--stop)" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        {requests.filter((r) => r.outcome === "AWAY").map((r) => <Trail key={r.id} request={r} />)}
        {requests.filter((r) => r.outcome !== "AWAY").map((r) => <Trail key={r.id} request={r} />)}
        <g className="stroke-ink" strokeWidth="3">
          <path d={`M${GATE.x} ${GATE.y - 74}V${GATE.y - GATE.gap}M${GATE.x} ${GATE.y + GATE.gap}V${GATE.y + 74}`} />
          <path d={`M${GATE.x} ${GATE.y - GATE.gap}V${GATE.y + GATE.gap}`} pathLength={1} className="trail stroke-stop" style={at(closes, 0.12)} />
        </g>
        {SLOTS.map((y, slot) => (
          <text key={y} x="1310" y={y + 6} className="appear fill-ink text-[1.5rem] sm:text-[1.15rem] lg:text-base" style={at(ends - 0.4, 0.3)}>
            Place {slot + 1}
            {perSlot[slot]! > 1 && (
              <tspan x="1310" dy="1.3em" className="fill-stop max-sm:hidden">
                sold {TIMES[perSlot[slot]!]}
              </tspan>
            )}
          </text>
        ))}
      </svg>

      <p className="wrap mt-4 text-[0.95rem] text-muted">
        This runs in your browser.{" "}
        {live ? (
          <>
            <a href={live} className="link text-ink">
              Fire 50 real requests at RaceGate
            </a>
            , my registration system for trail races.
          </>
        ) : (
          <>
            See how{" "}
            <Link href="/work/racegate" className="link text-ink">
              RaceGate
            </Link>
            , my registration system for trail races, does it with 50 real requests.
          </>
        )}
      </p>
    </div>
  );
}
