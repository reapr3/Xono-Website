import { GitHubIcon, DiscordIcon } from "../components/SocialIcons.tsx";
import ArrowRightIcon from "../components/arrow_right.tsx";
import Navbar from "../components/nav-bar.tsx";
import Footer from "../components/footer.tsx";
import "../styles/LandingPageStyle.scss";

export default function LandingPage() {
  return (
    <>
      <Navbar />

      <main>
        <div className="main-div">TECH &amp; CREATIVE AGENCY</div>
        <h1 className="Main-heading">
          Welcome to <span className="multi-color">XONO</span>
        </h1>
        <p>Let's innovate and create something extraordinary together.</p>


        <div className="buttons-container">

          <button className="btn-1">
                Let's Collaborate <ArrowRightIcon className="arrow" />
          </button>
          <button className="btn-2">Explore Our Work</button>
        </div>

        <section className="cards" aria-label="What we do">
          <article className="card">
            <span className="card-icon" aria-hidden="true">✨</span>
            <h2>X-Factor</h2>
            <p>The spark of creativity that makes every idea stand out.</p>
          </article>

          <article className="card">
            <span className="card-icon" aria-hidden="true">💡</span>
            <h2>Originality</h2>
            <p>Fresh thinking turns bold ideas into thoughtful experiences.</p>
          </article>

          <article className="card">
            <span className="card-icon" aria-hidden="true">🚀</span>
            <h2>Next-Gen</h2>
            <p>We build reliable digital experiences ready for what's next.</p>
          </article>

          <article className="card">
            <span className="card-icon" aria-hidden="true">🌱</span>
            <h2>Opportunity</h2>
            <p>We help turn promising ideas into meaningful possibilities.</p>
          </article>
        </section>

        <section className="staff" aria-labelledby="staff-heading">
          <div className="staff-heading">
            <span className="staff-label">The people behind XONO</span>
            <h2 id="staff-heading">Meet the team</h2>
            <p>Creators, builders, and innovators working together.</p>
          </div>

          <div className="staff-cards">
  <article className="staff-card">
    <div className="staff-avatar" aria-hidden="true">R</div>
    <div className="staff-info">
      <span className="staff-role">Developer</span>
      <h3>reapr3</h3>
      <p>Full-stack ● React ● Node.js</p>
    </div>
    <div className="staff-socials">
      <a
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
        aria-label="reapr3 GitHub"
      >
        <GitHubIcon />
      </a>
      <a
        href="https://discord.com"
        target="_blank"
        rel="noreferrer"
        aria-label="reapr3 Discord"
      >
        <DiscordIcon />
      </a>
    </div>
  </article>

  <article className="staff-card">
    <div className="staff-avatar" aria-hidden="true">I</div>
    <div className="staff-info">
      <span className="staff-role">Developer</span>
      <h3>iris_out1234</h3>
      <p>Frontend ● Designer ● WebGL</p>
    </div>
    <div className="staff-socials">
      <a
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
        aria-label="iris_out1234 GitHub"
      >
        <GitHubIcon />
      </a>
      <a
        href="https://discord.com"
        target="_blank"
        rel="noreferrer"
        aria-label="iris_out1234 Discord"
      >
        <DiscordIcon />
      </a>
    </div>
  </article>
</div>
        </section>
      </main>

      <Footer />
    </>
  );
}
