import Link from "next/link";

export default function Home() {
  return (
    <main>
      <header className="site-nav">
        <Link className="wordmark" href="/">Prado<span>made</span></Link>
        <a className="nav-link" href="#projects">Projects</a>
      </header>

      <section className="hero">
        <p className="eyebrow">A home for useful experiments</p>
        <h1>Ideas become clearer<br />when you can explore them.</h1>
        <p className="hero-copy">
          Pradomade is a growing collection of visual maps, small tools, and
          practical projects built to make complicated things easier to see.
        </p>
        <a className="primary-link" href="#projects">Explore the projects <span aria-hidden="true">↓</span></a>
        <div className="orbit-mark" aria-hidden="true">
          <i></i><i></i><i></i><i></i><i></i><i></i>
        </div>
      </section>

      <section className="projects" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Projects 001–002</p>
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
