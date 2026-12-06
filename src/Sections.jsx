import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useMemo, useState } from "react";
import D from "./data.json";
import { Reveal, easeOut, Arrow } from "./motion.jsx";

const M = "https://manicule.com";
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");

export function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 30));
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-ink px-4 py-1.5 text-center text-[11px] text-white sm:text-[12px]">Concept by Dhruv Paleja · not Manicule's official site</div>
      <div className="px-3 pt-2 sm:px-6">
        <motion.nav animate={{ backgroundColor: solid ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.6)", boxShadow: solid ? "0 8px 30px -12px rgba(17,17,17,.18)" : "0 0 0 rgba(0,0,0,0)" }}
          className="mx-auto flex h-[52px] max-w-[1240px] items-center justify-between rounded-[10px] border border-line px-4 backdrop-blur-[12px]">
          <a href="#top" aria-label="Manicule research, top"><img src="./media/wordmark-black.svg" alt="Manicule" className="h-[17px] w-auto" /></a>
          <div className="flex items-center gap-1 text-[13.5px]">
            <a href="#look" className="hidden px-3 py-1.5 text-ink2 transition hover:text-ember md:block">Person vs agent</a>
            <a href="#spread" className="hidden px-3 py-1.5 text-ink2 transition hover:text-ember md:block">The data</a>
            <a href="#leads" className="hidden px-3 py-1.5 text-ink2 transition hover:text-ember md:block">All {D.thin.length}</a>
            <a href={`${M}/agent-visibility`} className="ml-1 rounded-[6px] bg-ember px-3.5 py-1.5 font-medium text-white transition hover:bg-ember2">Start tracking ↗</a>
          </div>
        </motion.nav>
      </div>
    </header>
  );
}

const LOGOS = [["greptile.svg", "Greptile", "h-[20px]"], ["supermemory.webp", "Supermemory", "h-[19px]"], ["rootly.svg", "Rootly", "h-[21px]"], ["promptlayer.svg", "PromptLayer", "h-[17px]"], ["surge.svg", "Surge", "h-[20px]"], ["soc2-type-ii.svg", "SOC 2 Type II", "h-[38px]"]];
export function Logos() {
  const row = [...LOGOS, ...LOGOS, ...LOGOS];
  return (
    <section className="flex flex-col gap-5 border-b border-line2 py-8 sm:flex-row sm:items-center">
      <p className="shrink-0 px-5 text-[13px] text-mute sm:pl-8 sm:pr-0 lg:pl-[max(32px,calc((100vw-1240px)/2+32px))]">Manicule is already the answer for</p>
      <div className="marquee min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="track flex w-max items-center gap-16 pl-16" style={{ animation: "ticker 36s linear infinite" }}>
          {row.map(([f, a, h], k) => <img key={k} src={`./media/${f}`} alt={k < LOGOS.length ? a : ""} className={`${h} w-auto shrink-0 opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0`} />)}
        </div>
      </div>
    </section>
  );
}

export function Spread() {
  const max = Math.max(...D.hist.map((h) => h[1]));
  return (
    <section id="spread" className="border-b border-line2 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal>
          <p className="font-mono text-[12px] text-mute">The data</p>
          <h2 className="display mt-4 text-[clamp(36px,4.6vw,66px)] font-bold leading-[0.96] tracking-[-0.05em]">Most of YC reads fine. <span className="text-ember">The tail reads as nothing.</span></h2>
          <dl className="mt-10 grid border-t border-line">
            {[
              [`${D.med.toLocaleString("en-US")} words`, "Median readable text on a homepage, fetched without JavaScript."],
              [`${D.llms} of ${D.n}`, "Serve an /llms.txt file for agents."],
              [`${D.block_ai}`, "Block named AI crawlers in robots.txt. Almost nobody is hiding on purpose."],
              [`${D.spa} of ${D.thin.length}`, "Thin sites are client-only React or Vite: the copy exists, it just ships as JavaScript."],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[150px_1fr] gap-4 border-b border-line py-4 sm:grid-cols-[180px_1fr]">
                <dt className="display text-[22px] font-semibold tracking-[-0.03em]">{k}</dt>
                <dd className="text-[15px] leading-[1.55] text-ink2">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.1} className="self-end">
          <p className="font-mono text-[12px] text-mute">Readable words on the homepage, {D.n} YC companies</p>
          <div className="mt-6 grid gap-4">
            {D.hist.map(([label, n], k) => (
              <div key={label} className="grid grid-cols-[76px_1fr] items-center gap-4 sm:grid-cols-[96px_1fr]">
                <span className={`font-mono text-[12.5px] ${k === 0 ? "text-ember" : "text-ink2"}`}>{label}</span>
                <div className="relative h-[46px] bg-fog">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: `${(n / max) * 100}%` }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1.1, delay: k * 0.08, ease: easeOut }}
                    className={`absolute inset-y-0 left-0 ${k === 0 ? "bg-ember" : "bg-ink"}`} />
                  <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 + k * 0.08 }}
                    className={`absolute inset-y-0 flex items-center font-mono text-[13px] tnum ${n / max > 0.8 ? "pr-3 text-white" : "pl-3 text-ink"}`} style={n / max > 0.8 ? { right: `${100 - (n / max) * 100}%` } : { left: `${(n / max) * 100}%` }}>{n}</motion.span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-[520px] text-[14px] leading-[1.6] text-mute">Words are what a crawler can read in the first HTML response: tags, scripts and styles stripped. A site can look complete in a browser and still score near zero here.</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Leads() {
  const stacks = useMemo(() => ["All", ...Array.from(new Set(D.thin.map((t) => t.stack)))], []);
  const [f, setF] = useState("All");
  const rows = D.thin.filter((t) => f === "All" || t.stack === f);
  return (
    <section id="leads" className="border-b border-line2 bg-fog px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal className="max-w-[760px]">
            <p className="font-mono text-[12px] text-mute">All {D.thin.length}</p>
            <h2 className="display mt-4 text-[clamp(36px,4.6vw,66px)] font-bold leading-[0.96] tracking-[-0.05em]">{D.thin.length} YC teams an agent can't describe yet.</h2>
            <p className="mt-5 max-w-[600px] text-[17px] leading-[1.6] text-ink2">Every row is a funded company hiring right now, with a homepage people can read and assistants can't. Agent words from the 5 Dec fetch; person words and stack re-checked 6 Dec.</p>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-wrap gap-1.5">
            {stacks.map((s) => (
              <button key={s} type="button" onClick={() => setF(s)} aria-pressed={f === s} className={`rounded-[6px] border px-3 py-1.5 text-[13px] transition ${f === s ? "border-ink bg-ink text-white" : "border-line bg-white text-ink2 hover:border-ink/30"}`}>
                {s} <span className={f === s ? "text-white/60" : "text-mute2"}>{s === "All" ? D.thin.length : D.thin.filter((t) => t.stack === s).length}</span>
              </button>
            ))}
          </Reveal>
        </div>
        <div className="mt-10 overflow-hidden rounded-[10px] border border-line bg-white">
          <div className="hidden grid-cols-[1.2fr_1.4fr_110px_110px_1fr] gap-4 border-b border-line px-5 py-3 font-mono text-[11.5px] text-mute md:grid">
            <span>Company</span><span>Site</span><span className="text-right">Agent words</span><span className="text-right">Person words</span><span>Stack</span>
          </div>
          <motion.ul layout>
            <AnimatePresence initial={false}>
              {rows.map((t) => (
                <motion.li key={t.slug} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: easeOut }}
                  className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-0.5 border-b border-line2 px-5 py-3 last:border-0 md:grid-cols-[1.2fr_1.4fr_110px_110px_1fr] md:items-center">
                  <span className="text-[15px] font-medium">{t.name}</span>
                  <a href={t.site} className="order-3 truncate font-mono text-[12px] text-mute transition hover:text-ember md:order-none md:text-[12.5px]">{host(t.site)}</a>
                  <span className="text-right font-mono text-[13px] text-ember tnum md:order-none">{t.words}</span>
                  <span className="hidden text-right font-mono text-[13px] text-ink2 tnum md:block">{t.pwords != null ? t.pwords.toLocaleString("en-US") : "–"}</span>
                  <span className="order-4 text-right text-[12.5px] text-mute md:order-none md:text-left">{t.stack}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section className="relative overflow-hidden bg-ink px-5 pb-12 pt-24 text-white sm:px-8 sm:pt-36">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-ember/25 blur-[120px]" />
      <div className="relative mx-auto max-w-[1240px]">
        <Reveal>
          <h2 className="display max-w-[1000px] text-[clamp(44px,7vw,112px)] font-bold leading-[0.92] tracking-[-0.055em]">Found. Chosen. Used. <span className="text-ember">Read first.</span></h2>
          <p className="mt-7 max-w-[560px] text-[17px] leading-[1.6] text-white/65">An agent can't recommend a product it can't read. Track how ChatGPT, Claude and Gemini describe you, then fix what they miss.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={`${M}/agent-visibility`} className="group inline-flex h-[48px] items-center justify-center gap-2 rounded-[6px] bg-ember px-6 text-[15px] font-medium transition hover:bg-ember2">Start tracking <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5" /></a>
            <a href={`${M}/agentrel`} className="inline-flex h-[48px] items-center justify-center rounded-[6px] border border-white/25 px-6 text-[15px] font-medium transition hover:bg-white/10">What is Agent Rel? ↗</a>
          </div>
        </Reveal>
        <div className="mt-24 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 font-mono text-[11.5px] leading-[1.6] text-white/50 sm:flex-row">
          <span>Method: one GET per homepage, GPTBot/1.1 user agent, no JavaScript, 5 Dec 2026.</span>
          <span className="max-w-[560px] sm:text-right">A concept by Dhruv Paleja, not affiliated with Manicule. The Manicule wordmark and customer logos are Manicule's own; site screenshots belong to each company.</span>
        </div>
      </div>
    </section>
  );
}
