import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import D from "./data.json";
import { easeOut, Arrow } from "./motion.jsx";

const WORDS = ["blank", "silent", "a logo", "invisible"];
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Swap() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex overflow-hidden pb-[0.08em] align-bottom text-ember">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={WORDS[i]} className="inline-flex whitespace-pre" initial="h" animate="s" exit="x">
          {WORDS[i].split("").map((c, k) => (
            <motion.span key={k} className="inline-block whitespace-pre"
              variants={{ h: { y: "100%", opacity: 0, filter: "blur(6px)" }, s: { y: 0, opacity: 1, filter: "blur(0px)" }, x: { y: "-100%", opacity: 0, filter: "blur(6px)", transition: { duration: 0.22, delay: k * 0.008, ease: "easeIn" } } }}
              transition={{ duration: 0.55, delay: k * 0.025, ease: easeOut }}>{c}</motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// A live feed of the probe: every company we fetched, the words GPTBot got back.
function Feed() {
  const rows = D.all;
  const [k, setK] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => setK((v) => v + 1), 520);
    return () => clearInterval(t);
  }, []);
  const vis = Array.from({ length: 9 }, (_, j) => ({ r: rows[(k + j) % rows.length], id: k + j }));
  const n = (k % rows.length) + 9;
  const thin = rows.slice(0, Math.min(n, rows.length)).filter((r) => r[1] < 50).length;
  return (
    <div className="overflow-hidden rounded-[10px] border border-line bg-white shadow-[0_30px_80px_-40px_rgba(17,17,17,.35)]">
      <div className="flex items-center justify-between border-b border-line2 px-4 py-2.5 font-mono text-[11.5px] text-mute">
        <span>GET / · User-Agent: GPTBot/1.1 · no JS</span>
        <span className="flex items-center gap-1.5 text-ink"><span className="caret h-[7px] w-[7px] rounded-full bg-ember" />live</span>
      </div>
      <ul className="relative h-[306px] overflow-hidden px-4 py-2 font-mono text-[12.5px]">
        <AnimatePresence initial={false}>
          {vis.map(({ r, id }) => (
            <motion.li key={id} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.45, ease: easeOut }}
              className="grid grid-cols-[1fr_auto] gap-4 border-b border-line2 py-[7px] last:border-0">
              <span className="truncate text-ink2">{r[2]}</span>
              <span className={`tnum ${r[1] < 50 ? "text-ember" : "text-mute2"}`}>{r[1].toLocaleString("en-US")} words</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <div className="flex items-center justify-between border-t border-line2 bg-fog px-4 py-2.5 font-mono text-[11.5px]">
        <span className="text-mute">{Math.min(n, rows.length)} / {rows.length} fetched</span>
        <span className="text-ember">{thin} under 50 words</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const hy = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const fy = useTransform(scrollYProgress, [0, 1], [0, -60]);
  return (
    <section ref={ref} id="top" className="relative overflow-hidden border-b border-line2 pb-16 pt-[128px] sm:pb-24 sm:pt-[156px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <motion.div style={{ y: hy }}>
          <p className="rise font-mono text-[12px] text-mute">Manicule research · {D.n} YC companies hiring now · fetched 5 Dec 2026</p>
          <h1 className="rise display mt-6 text-[clamp(46px,8.4vw,128px)] font-bold leading-[0.93] tracking-[-0.05em]" style={{ animationDelay: ".06s" }}>
            1 in 9 YC startups<br className="hidden sm:block" /> is <Swap /> to ChatGPT.
          </h1>
        </motion.div>
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-end">
          <div className="rise" style={{ animationDelay: ".16s" }}>
            <p className="max-w-[520px] text-[17px] leading-[1.6] text-ink2 sm:text-[18px]">
              We fetched every YC company on Work at a Startup the way an AI crawler does: one request, no JavaScript. {D.n} answered. <b className="font-semibold text-ink">{D.thin.length} sent back under 50 readable words</b>, so an assistant asked about them has almost nothing to quote.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#look" className="group inline-flex h-[46px] items-center justify-center gap-2 rounded-[6px] bg-ember px-5 text-[15px] font-medium text-white transition hover:bg-ember2 active:scale-[.98]">See what the agent sees <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5" /></a>
              <a href="#leads" className="inline-flex h-[46px] items-center justify-center rounded-[6px] border border-line px-5 text-[15px] font-medium text-ink transition hover:border-ink/30">All {D.thin.length} companies</a>
            </div>
          </div>
          <motion.div style={{ y: fy }}>
            <motion.div initial={{ opacity: 0, y: 24, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.1, delay: 0.25, ease: easeOut }}>
              <Feed />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
