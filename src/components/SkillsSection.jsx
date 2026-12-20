import SectionTitle from "./SectionTitle";
import { SKILLS } from "../data/portfolioData";

export default function SkillsSection() {
  return (
    <section className="section section-soft" id="skills">
      <div className="container">
        <SectionTitle
          number="02"
          label="Technical toolkit"
          title="Tools I'm growing with."
          description="The technologies and fundamentals I'm exploring through coursework, experimentation, and hands-on development."
        />
        <div className="skills-grid">
          {SKILLS.map((group) => (
            <article className="skill-card reveal" key={group.number}>
              <span className="skill-number">{group.number} / TOOLKIT</span>
              <div className="skill-icon">
                {group.number === "01" ? "</>" : group.number === "02" ? "{ }" : "⌘"}
              </div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span className="skill-chip" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="learning-note reveal">
          <strong>↗</strong>
          <span>
            <strong>Growth over labels.</strong> This is a snapshot of my current
            learning areas, not a claim of expert proficiency. I'm focused on
            improving through consistent practice.
          </span>
        </div>
      </div>
    </section>
  );
}