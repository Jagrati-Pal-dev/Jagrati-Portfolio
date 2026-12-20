import SectionTitle from "./SectionTitle";

export default function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionTitle
          number="01"
          label="A little about me"
          title="Curiosity is where it starts."
          description="My background, what drives me, and the kind of developer I'm working towards becoming."
        />

        <div className="about-grid">
          <div className="about-panel reveal">
            <div className="about-symbol">JP.</div>
            <h3>Learning today. Building for tomorrow.</h3>
            <p>
              I believe good technology starts with curiosity and grows through
              experimentation, thoughtful problem-solving, and consistent practice.
            </p>
          </div>

          <div className="about-copy reveal">
            <h3>Hi, I'm Jagrati — a student who loves making things work.</h3>
            <p>
              I'm pursuing a Bachelor of Computer Applications and building my
              foundation in programming, frontend development, and application design.
            </p>
            <p>
              I enjoy taking an idea, breaking it into manageable pieces, and
              gradually turning it into something useful. My interest in MedRemind
              comes from wanting to explore technology that can help with everyday
              routines.
            </p>
            <p>
              I'm continuing to improve my coding fundamentals, explore new tools,
              and gain practical experience through projects. My goal is to grow into
              a capable, adaptable software developer.
            </p>

            <div className="about-facts">
              <div className="about-fact">
                <strong>01 / Education</strong>
                <span>Bachelor of Computer Applications</span>
              </div>
              <div className="about-fact">
                <strong>02 / Focus</strong>
                <span>Web and application development</span>
              </div>
              <div className="about-fact">
                <strong>03 / Approach</strong>
                <span>Learn by building</span>
              </div>
              <div className="about-fact">
                <strong>04 / Interests</strong>
                <span>React, Python, useful products</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
