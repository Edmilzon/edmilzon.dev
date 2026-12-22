import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Projects() {
  const featured = siteConfig.projects.filter((p) => p.featured);
  const others = siteConfig.projects.filter((p) => !p.featured);

  return (
    <section className="section" id="proyectos">
      <div className="wrap section-grid">
        <h2 className="section-title">Proyectos</h2>
        <div>
          <p className="section-intro">
            Lo que he construido por mi cuenta, en equipo y en hackatones. El
            código está en GitHub, salvo Lema, que es privado.
          </p>

          {featured.map((project) => (
            <article className="project" key={project.title}>
              <div>
                <h3>{project.title}</h3>
                <p className="project-meta">{project.category}</p>
                {project.status ? (
                  <span className={`pill${project.status === "Terminado" ? " done" : ""}`}>
                    {project.status}
                  </span>
                ) : null}
              </div>
              <div className="project-body">
                <p>{project.description}</p>
                <ul className="tags" aria-label="Tecnologías">
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {project.links.length > 0 ? (
                  <div className="project-links">
                    {project.links.map((link) => (
                      <a className="text-link" href={link.url} key={link.url} target="_blank" rel="noreferrer">
                        {link.label} <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}

          <div className="more">
            <h3>Más proyectos</h3>
            {others.map((project) => (
              <div className="more-row" key={project.title}>
                <strong>{project.title}</strong>
                <span>{project.stack.join(", ")}</span>
                {project.links[0] ? (
                  <a href={project.links[0].url} target="_blank" rel="noreferrer">
                    Ver código
                  </a>
                ) : (
                  <span />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
