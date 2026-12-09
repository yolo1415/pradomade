import Link from "next/link";
import Image from "next/image";
import InquiryForm from "./inquiry-form";

export default function Home() {
  return (
    <main>
      <header className="site-nav">
        <Link className="wordmark" href="/">Prado<span>made</span></Link>
        <nav className="home-nav" aria-label="Homepage">
          <Link className="nav-link" href="/programs/">Programs</Link>
          <Link className="nav-link" href="/custom-orders/">Custom orders</Link>
          <a className="nav-link" href="#projects">Projects</a>
        </nav>
      </header>

      <section className="hero home-hero">
        <h1>Creative programs &amp; personalized gifts</h1>
        <p className="hero-copy">
          Bring a creative activity to your group, request a personalized piece, or get in touch about a design project.
        </p>
        <div className="hero-actions">
          <Link className="primary-link" href="/programs/">Explore programs</Link>
          <Link className="primary-link secondary-link" href="/custom-orders/">See custom orders</Link>
        </div>
        <div className="orbit-mark" aria-hidden="true">
          <i></i><i></i><i></i><i></i><i></i><i></i>
        </div>
      </section>

      <div className="home-services">
        <section className="service-panel" id="programs" aria-labelledby="programs-title">
          <h2 id="programs-title">Programs for groups</h2>
          <dl>
            <div><dt>Libraries</dt><dd>Plan a hands-on program for your patrons, with their ages and interests in mind.</dd></div>
            <div><dt>Organizations</dt><dd>Explore a creative activity for your team, club, or community group.</dd></div>
            <div><dt>Private events</dt><dd>Bring a making activity to a birthday, celebration, or get-together.</dd></div>
          </dl>
          <p className="program-language"><strong>Classes available in English or Spanish</strong></p>
          <p className="program-minimum">Minimum booking: 15 seats.</p>
          <p>Travel is included up to 25 miles from Waukegan. The travel fee is $50 for 26–45 miles, $100 for 46–65 miles, and increases by $50 for every additional 20-mile range.</p>
          <Link className="primary-link" href="/programs/">View available programs</Link>
        </section>

        <section className="service-panel service-panel-custom" id="custom-orders" aria-labelledby="custom-orders-title">
          <h2 id="custom-orders-title">Custom orders</h2>
          <dl>
            <div><dt>Personalized ornaments</dt><dd>Mark a holiday or milestone with a name, date, or short message.</dd></div>
            <div><dt>Gifts &amp; keepsakes</dt><dd>Share an idea for a birthday, thank-you gift, or special occasion.</dd></div>
            <div><dt>Graphic design &amp; digital files</dt><dd>Request a logo, marketing materials, or a design file for 3D printing or cutting machines.</dd></div>
          </dl>
          <Link className="primary-link" href="/custom-orders/">Explore custom orders</Link>
        </section>
      </div>

      <section className="library-workshops" aria-labelledby="library-workshops-title">
        <div className="section-heading">
          <h2 id="library-workshops-title">Workshops at local libraries</h2>
        </div>
        <div className="library-workshop-grid">
          <figure>
            <Image
              src="/library-workshops/algonquin.webp"
              alt="Participants watch a presentation about the Sacred Heart before making Mexican tin hearts."
              width={1140}
              height={855}
            />
            <figcaption>
              <strong>Algonquin Area Public Library</strong>
              <span>Mexican Tin Heart Workshop</span>
            </figcaption>
          </figure>
          <figure>
            <Image
              className="library-workshop-fremont"
              src="/library-workshops/fremont.webp"
              alt="A workshop instructor demonstrates how to dress a handmade doll in floral fabric."
              width={1140}
              height={1140}
            />
            <figcaption>
              <strong>Fremont Public Library</strong>
              <span>Muñeca María Workshop</span>
            </figcaption>
          </figure>
          <figure>
            <Image
              src="/library-workshops/indian-trails.webp"
              alt="Participants watch a tortilla-making presentation at Indian Trails Public Library, with mixing bowls ready at their tables."
              width={1140}
              height={855}
            />
            <figcaption>
              <strong>Indian Trails Public Library</strong>
              <span>Tortilla Making Program</span>
            </figcaption>
          </figure>
        </div>
        <Link className="primary-link" href="/programs/">View available programs</Link>
      </section>

      <InquiryForm type="custom" />

      <section className="projects" id="projects">
        <div className="section-heading">
          <h2>Current work</h2>
        </div>
        <article className="project-card">
          <div className="project-visual" aria-hidden="true">
            <div className="mini-web">
              <i className="center"></i>
              <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
            </div>
          </div>
          <div className="project-copy">
            <p className="project-type">Interactive knowledge map</p>
            <h3>GoLM Wiki Network</h3>
            <p>
              A living map of the Guild of Library Makers wiki—showing its
              learning paths, practical resources, and the connections between them.
            </p>
            <Link className="text-link" href="/projects/golm-network/">
              Open the network <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>
        <article className="project-card project-card-prado-os">
          <div className="project-visual os-visual" aria-hidden="true">
            <div className="os-glyph">
              <strong>P</strong>
              <span>OS</span>
            </div>
          </div>
          <div className="project-copy">
            <p className="project-type">Public makerspace collection</p>
            <h3>Prado OS</h3>
            <p>
              A public window into selected programs, projects, equipment, and
              community wins—published from a private working dashboard.
            </p>
            <Link className="text-link" href="/projects/prado-os/">
              Explore Prado OS <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>
      </section>

      <footer>
        <Link className="wordmark" href="/">Prado<span>made</span></Link>
        <p>Made with curiosity. Updated as projects grow.</p>
      </footer>
    </main>
  );
}
