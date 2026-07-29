import type { Metadata } from "next";
import Link from "next/link";
import PradoOSPublic from "./prado-os-public";

export const metadata: Metadata = {
  title: "Prado OS",
  description:
    "Selected programs, projects, equipment, and community wins from Prado OS.",
};

export default function PradoOSPage() {
  return (
    <main className="os-public-page">
      <header className="site-nav">
        <Link className="wordmark" href="/">
          Prado<span>made</span>
        </Link>
        <Link className="nav-link" href="/">
          All projects
        </Link>
      </header>

      <section className="os-public-intro">
        <p className="eyebrow">Project 002 · Prado OS</p>
        <h1>A public window into the work of making.</h1>
        <p>
          Explore selected programs, ideas, equipment, and community stories.
          This page is read-only and updates when new records are published
          from the private Prado OS dashboard.
        </p>
      </section>

      <PradoOSPublic />

      <footer>
        <Link className="wordmark" href="/">
          Prado<span>made</span>
        </Link>
        <p>Made with curiosity. Updated as projects grow.</p>
      </footer>
    </main>
  );
}
