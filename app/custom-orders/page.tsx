import type { Metadata } from "next";
import Link from "next/link";
import InquiryForm from "../inquiry-form";

export const metadata: Metadata = {
  title: "Custom Orders",
  description: "Explore personalized ornaments, gifts, and keepsakes from Pradomade and ask about a custom order.",
};

const categories = [
  {
    title: "Personalized ornaments",
    description: "Add a name, date, or short message to an ornament for a holiday, milestone, or memory.",
  },
  {
    title: "Gifts & keepsakes",
    description: "Share your idea for a personalized birthday gift, thank-you gift, or keepsake for a special occasion.",
  },
  {
    title: "Something else in mind?",
    description: "Tell me what you’d like made, how many you need, and when you need them.",
  },
];

export default function CustomOrdersPage() {
  return (
    <main>
      <header className="site-nav">
        <Link className="wordmark" href="/">Prado<span>made</span></Link>
        <nav className="home-nav" aria-label="Site">
          <Link className="nav-link" href="/">Home</Link>
          <Link className="nav-link" href="/programs/">Programs</Link>
        </nav>
      </header>

      <section className="program-catalog" aria-labelledby="custom-gallery-title">
        <div className="section-heading">
          <h1 id="custom-gallery-title">Custom Order Gallery</h1>
        </div>
        <p className="catalog-intro">Explore ideas for personalized pieces and get in touch about your own.</p>
        <ul className="program-grid">
          {categories.map(({ title, description }) => (
            <li className="program-card" key={title}>
              <h2 className="custom-category-title">{title}</h2>
              <p>{description}</p>
            </li>
          ))}
        </ul>
        <a className="primary-link" href="#custom-inquiry">Ask about a custom order</a>
      </section>

      <InquiryForm type="custom" />

      <footer>
        <Link className="wordmark" href="/">Prado<span>made</span></Link>
        <p>Made with curiosity. Updated as projects grow.</p>
      </footer>
    </main>
  );
}
