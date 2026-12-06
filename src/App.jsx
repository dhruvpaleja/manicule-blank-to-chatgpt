import { SmoothScroll } from "./motion.jsx";
import Hero from "./Hero.jsx";
import Look from "./Look.jsx";
import { Nav, Logos, Spread, Leads, Final } from "./Sections.jsx";

export default function App() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Logos />
        <Look />
        <Spread />
        <Leads />
        <Final />
      </main>
    </>
  );
}
