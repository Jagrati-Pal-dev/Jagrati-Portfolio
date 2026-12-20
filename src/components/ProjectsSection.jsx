import SectionTitle from "./SectionTitle";
import { PROJECTS } from "../data/portfolioData";
export default function ProjectsSection() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionTitle
          number="03"
          label="Selected projects"
          title="Ideas deserve to be built."
          description="A look at the types of digital experiences I'm interested in creating and improving."
        />
        <div className="project-grid">
          {PROJECTS.map((project) => (
            <a
              className="project-card reveal"
              href={project.repo}
              key={project.number}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} on GitHub`}
            >
              <div className={`project-art ${project.theme}`}>
                <div className="project-art-symbol">{project.symbol}</div>
              </div>
              <div className="project-content">
                <span className="project-number">PROJECT / {project.number}</span>
                <div className="project-type">{project.type}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-stack">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
        <p className="project-note reveal">
          Select a project to open its GitHub repository in a new tab.
        </p>
      </div>
    </section>
  );
}