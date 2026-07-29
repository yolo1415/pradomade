import type { Metadata } from "next";
import Link from "next/link";
import { GolmNetwork, ProposedGolmNetwork } from "./network";

export const metadata: Metadata = {
  title: "GoLM Wiki Network",
  description: "Explore how pages in the Guild of Library Makers wiki connect.",
};

export default function GolmNetworkPage() {
  return (
    <main className="network-page">
      <header className="site-nav">
        <Link className="wordmark" href="/">Prado<span>made</span></Link>
        <Link className="nav-link" href="/">All projects</Link>
      </header>
      <section className="network-intro">
        <p className="eyebrow">Interactive knowledge map · Project 001</p>
        <h1>GoLM Wiki Network</h1>
        <p>
          Compare how the Guild of Library Makers wiki is connected today with
          one possible journey-based structure for its future.
        </p>
      </section>
      <section className="network-section-heading">
        <p className="eyebrow">Current state</p>
        <h2>What the wiki has now</h2>
        <p>The existing pages, sections, learning path, and policy resources shown as they currently relate.</p>
      </section>
      <GolmNetwork />
      <section className="network-section-heading proposed-heading">
        <p className="eyebrow">Possible future</p>
        <h2>What the wiki could become</h2>
        <p>
          A guided web that begins with GoLM, helps visitors choose where they
          are in their makerspace journey, reveals useful intersections, and
          invites them to share what they learn back with the GoLM community.
        </p>
      </section>
      <ProposedGolmNetwork />
      <footer>
        <Link className="wordmark" href="/">Prado<span>made</span></Link>
        <p>Based on publicly shared GoLM wiki page links.</p>
      </footer>
    </main>
  );
}
