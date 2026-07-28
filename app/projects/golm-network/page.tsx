import type { Metadata } from "next";
import Link from "next/link";
import { GolmNetwork } from "./network";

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
          Explore the pages and pathways inside the Guild of Library Makers wiki.
          Select a node to see what it contains and how it fits into the whole.
        </p>
      </section>
      <GolmNetwork />
      <footer>
        <Link className="wordmark" href="/">Prado<span>made</span></Link>
        <p>Based on publicly shared GoLM wiki page links.</p>
      </footer>
    </main>
  );
}
