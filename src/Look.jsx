import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import D from "./data.json";
import { Reveal, easeOut } from "./motion.jsx";

const host = (u) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");

export default function Look() {
  const F = D.feature;
  const [i, setI] = useState(0);
  const [pos, setPos] = useState(55);
  const x = useMotionValue(55);
  const sx = useSpring(x, { stiffness: 260, damping: 32 });
  const clip = useTransform(sx, (v) => `inset(0 0 0 ${v}%)`);
  const left = useTransform(sx, (v) => `${v}%`);
  const padL = useTransform(sx, (v) => `calc(${v}% + 24px)`);
  const frame = useRef(null);
  const set = (v) => { const c = Math.max(0, Math.min(100, v)); setPos(c); x.set(c); };
  const fromPointer = (e) => { const r = frame.current.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
  const c = F[i];

  return (
    <section id="look" className="border-b border-line2 bg-fog px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal className="max-w-[760px]">
            <p className="font-mono text-[12px] text-mute">Person vs agent</p>
            <h2 className="display mt-4 text-[clamp(36px,5vw,72px)] font-bold leading-[0.96] tracking-[-0.05em]">Same URL. <span className="text-mute2">Two different websites.</span></h2>
            <p className="mt-5 max-w-[580px] text-[17px] leading-[1.6] text-ink2">Drag across the frame. On the left, the homepage a founder sees in Chrome. On the right, everything GPTBot got from the same request.</p>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-wrap gap-1.5 lg:max-w-[460px] lg:justify-end">
            {F.map((f, k) => (
              <button key={f.slug} type="button" onClick={() => { setI(k); set(55); }} aria-pressed={i === k}
                className={`rounded-[6px] border px-3 py-1.5 text-[13.5px] transition ${i === k ? "border-ink bg-ink text-white" : "border-line bg-white text-ink2 hover:border-ink/30"}`}>{f.name}</button>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-10">
          <div ref={frame} className="relative aspect-[4/5] touch-none sm:aspect-[16/10] select-none overflow-hidden rounded-[10px] border border-line bg-white shadow-[0_40px_100px_-50px_rgba(17,17,17,.45)]"
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e); }}
            onPointerMove={(e) => { if (e.buttons) fromPointer(e); }}>
            <AnimatePresence mode="wait">
              <motion.img key={c.slug} src={`./shots/${c.slug}.jpg`} alt={`${c.name}'s homepage as it renders in a browser`} draggable={false}
                initial={{ opacity: 0, scale: 1.02, filter: "blur(8px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: easeOut }}
                className="absolute inset-0 h-full w-full object-cover object-left-top" />
            </AnimatePresence>
            {/* agent view */}
            <motion.div style={{ clipPath: clip }} className="absolute inset-0 bg-white">
              <motion.div style={{ paddingLeft: padL }} className="h-full overflow-hidden py-5 pr-5 font-mono text-[11px] leading-[1.7] sm:py-8 sm:pr-8 sm:text-[13.5px]">
                <p className="text-mute2">$ curl -A "GPTBot/1.1" {host(c.final)}</p>
                <p className="mt-1 text-mute2">200 OK · {c.bytes.toLocaleString("en-US")} bytes of HTML · stack: {c.stack}</p>
                <p className="mt-5 text-mute2">&lt;title&gt;</p>
                <p className="text-ink">{c.title || "(empty)"}</p>
                <p className="mt-4 text-mute2">readable text</p>
                <p className="max-w-[640px] text-ink">{c.text ? `“${c.text}”` : "(nothing)"}</p>
                <p className="mt-6 inline-block bg-ember px-2 py-0.5 text-white">{c.words} {c.words === 1 ? "word" : "words"} to quote</p>
              </motion.div>
            </motion.div>
            {/* handle */}
            <motion.div style={{ left }} className="pointer-events-none absolute inset-y-0 w-0">
              <div className="absolute inset-y-0 -left-px w-[2px] bg-ember" />
              <div className="absolute left-0 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ember text-white shadow-lg">
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 5 2 10l5 5M13 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
            </motion.div>
            <span className="pointer-events-none absolute left-3 top-3 rounded-[4px] bg-white/90 px-2 py-1 font-mono text-[11px] text-ink shadow-sm">person · {c.pwords?.toLocaleString("en-US")} words</span>
            <span className="pointer-events-none absolute right-3 top-3 rounded-[4px] bg-ember px-2 py-1 font-mono text-[11px] text-white">agent · {c.words}</span>
            <input type="range" min={0} max={100} value={Math.round(pos)} onChange={(e) => set(+e.target.value)} aria-label="Reveal the agent's view" className="sr-only" />
          </div>
          <p className="mt-4 font-mono text-[12px] text-mute">{host(c.site)} · person view captured in headless Chrome, agent view from a single GPTBot request with no JavaScript.</p>
        </Reveal>
      </div>
    </section>
  );
}
