import SectionTitle from "./SectionTitle";

export default function EducationSection() {
  return (
    <section className="section section-soft" id="education">
      <div className="container">
        <SectionTitle
          number="04"
          label="Academic journey"
          title="A foundation for what's next."
          description="My academic background and the skills I'm developing along the way."
        />

        <div className="education-grid">
          <div className="education-intro reveal">
            <div className="education-symbol">↗</div>
            <h3>Strong fundamentals. Continuous growth.</h3>
            <p>
              Each concept learned, challenge solved, and project attempted is
              another step towards becoming a more confident and thoughtful developer.
            </p>
          </div>

          <article className="education-card reveal">
            <span className="education-status">CURRENTLY PURSUING</span>
            <h3>Bachelor of Computer Applications</h3>
            <h4>Your College Name</h4>
            <p>
              Building knowledge in programming, computer applications, software
              development, and related computing fundamentals.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
