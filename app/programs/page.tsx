import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import InquiryForm from "../inquiry-form";
import { programs } from "../programs";

export const metadata: Metadata = {
  title: "Programs",
  description: "Browse Pradomade’s creative workshops and events for libraries, organizations, and private groups.",
};

export default function ProgramsPage() {
  return (
    <main>
      <header className="site-nav">
        <Link className="wordmark" href="/">Prado<span>made</span></Link>
        <nav className="home-nav" aria-label="Site">
          <Link className="nav-link" href="/">Home</Link>
          <Link className="nav-link" href="/custom-orders/">Custom orders</Link>
        </nav>
      </header>

      <section className="program-catalog" id="program-catalog" aria-labelledby="catalog-title">
        <div className="section-heading">
          <h1 id="catalog-title">Available programs</h1>
        </div>
        <p className="catalog-intro">
          Cultural workshops pair a presentation with a hands-on activity. Embroidery of Mexico is a presentation.
          I provide all materials for hands-on programs and can adapt activities for children, teens, adults, families, and mixed-age groups.
        </p>
        <p className="program-language"><strong>Classes available in English or Spanish</strong></p>
        <p className="program-minimum">Minimum booking: 15 seats.</p>
        <p>Travel is included up to 25 miles from Waukegan. The travel fee is $50 for 26–45 miles, $100 for 46–65 miles, and increases by $50 for every additional 20-mile range.</p>
        <ul className="program-grid">
          {programs.map((program) => (
            <li className="program-card" key={program.id}>
              {program.photo && (
                <div className={program.additionalPhoto ? "program-images program-images-pair" : "program-images"}>
                  {[program.photo, program.additionalPhoto].flatMap((photo) => photo ? [
                    <Image
                      key={photo.src}
                      className={photo.width ? "program-photo program-photo-original-ratio" : "program-photo"}
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width ?? 800}
                      height={photo.height ?? 800}
                    />
                  ] : [])}
                </div>
              )}
              <h3>{program.name}</h3>
              <p className="program-price">{program.price}</p>
              <p>{program.description}</p>
              {program.equipment && <p>{program.equipment}</p>}
              <a className="text-link" href={`#inquiry-${program.id}`} aria-label={`Ask about ${program.name}`}>Inquire</a>
            </li>
          ))}
        </ul>
      </section>

      <InquiryForm type="program" />

      <footer>
        <Link className="wordmark" href="/">Prado<span>made</span></Link>
        <p>Made with curiosity. Updated as projects grow.</p>
      </footer>
    </main>
  );
}
