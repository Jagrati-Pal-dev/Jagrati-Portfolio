import Arrow from "./Arrow";
export default function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-pill">
            <span className="live-dot" />
            BCA STUDENT <span>·</span> ASPIRING DEVELOPER
          </div>
          <p className="hero-intro">Hello, I'm</p>
          <h1>
            Jagrati <span>Pal</span>
          </h1>
          <p className="hero-role">I turn ideas into thoughtful digital experiences.</p>
          <p className="hero-description">
            I'm a BCA student exploring web and application development. I enjoy
            learning new technologies, solving practical problems, and building
            digital products with a clear purpose.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#projects">
              Explore my work <Arrow />
            </a>
            <a className="button button-light" href="#contact">
              Get in touch <Arrow diagonal />
            </a>
          </div>
          <div className="hero-footnote">
            <span>✳</span>
            Focused on learning, creating, and getting better with every build.
          </div>
        </div>
        <div className="hero-art">
          <div className="art-ring" />
          <div className="art-label art-label-top">
            <strong>✳</strong> Always learning
          </div>
          <div className="code-window">
            <div className="code-topbar">
              <div className="code-controls">
                <i />
                <i />
                <i />
              </div>
              <span className="code-filename">developer.js</span>
            </div>
            <div className="code-body">
              <div className="code-row">
                <span>01</span>
                <div className="code-text">
                  <span className="code-purple">const</span>{" "}
                  <span className="code-blue">developer</span> = {"{"}
                </div>
              </div>
              <div className="code-row">
                <span>02</span>
                <div className="code-text code-indent">
                  name: <span className="code-green">'Jagrati Pal'</span>,
                </div>
              </div>
              <div className="code-row">
                <span>03</span>
                <div className="code-text code-indent">
                  role: <span className="code-green">'Developer'</span>,
                </div>
              </div>
              <div className="code-row">
                <span>04</span>
                <div className="code-text code-indent">
                  learning: <span className="code-orange">true</span>,
                </div>
              </div>
              <div className="code-row">
                <span>05</span>
                <div className="code-text code-indent">
                  mindset: <span className="code-green">'Keep building'</span>
                </div>
              </div>
              <div className="code-row">
                <span>06</span>
                <div className="code-text">{"};"}</div>
              </div>
              <div className="code-row">
                <span>07</span>
                <div className="code-text">
                  <span className="code-purple">export default</span>{" "}
                  <span className="code-blue">developer</span>;
                </div>
              </div>
            </div>
            <div className="code-status">
              <span>● Ready to build</span>
              <span>JavaScript</span>
            </div>
          </div>
          <div className="art-label art-label-bottom">
            <strong>⌘</strong> Code · Create · Improve
          </div>
        </div>
      </div>
    </section>
  );
}
