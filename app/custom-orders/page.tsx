import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { gallery } from "./gallery";
import InquiryForm from "../inquiry-form";

export const metadata: Metadata = {
  title: "Custom Orders",
  description: "Browse custom gifts, apparel, and logo designs by Pradomade. Request marketing materials, graphic design, or machine-ready files.",
};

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
        <p className="catalog-intro">
          Browse personalized pieces and logos I’ve designed. Get in touch about a custom order or a design project.
        </p>
        <a className="primary-link" href="#custom-inquiry">Ask about a project</a>
        <nav className="custom-gallery-nav" aria-label="Gallery categories">
          {gallery.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
          <a href="#design-services">Design services</a>
        </nav>

        {gallery.map(({ id, title, items }) => (
          <section className="custom-gallery-group" key={id} id={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}>{title}</h2>
            <ul className="custom-gallery-grid">
              {items.map((item) => (
                <li key={item.src}>
                  <figure>
                    <a href={item.src} aria-label={`View larger image of ${item.title}`}>
                      <Image src={item.src} alt={item.alt} width={item.width} height={item.height} />
                    </a>
                    <figcaption>{item.title}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="custom-gallery-group" id="design-services" aria-labelledby="design-services-title">
          <h2 id="design-services-title">Design services</h2>
          <ul className="program-grid">
            <li className="program-card">
              <h3>Logos &amp; graphic design</h3>
              <p>Request a logo or custom artwork for your business, organization, or event.</p>
            </li>
            <li className="program-card">
              <h3>Marketing materials</h3>
              <p>Get design help with flyers, event graphics, and other promotional materials.</p>
            </li>
            <li className="program-card">
              <h3>Machine-ready files</h3>
              <p>Request a design file prepared for 3D printing, laser cutting, or craft cutting machines. Include the machine or file format you need.</p>
            </li>
          </ul>
        </section>
      </section>

      <InquiryForm type="custom" />

      <footer>
        <Link className="wordmark" href="/">Prado<span>made</span></Link>
        <p>Made with curiosity. Updated as projects grow.</p>
      </footer>
    </main>
  );
}
