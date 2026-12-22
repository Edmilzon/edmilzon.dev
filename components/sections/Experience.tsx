import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Experience() {
  return (
    <section className="section" id="experiencia">
      <div className="wrap section-grid">
        <h2 className="section-title">Experiencia</h2>
        <div>
          {siteConfig.experience.map((job) => (
            <article className="job" key={job.company}>
              <div className="job-head">
                <div>
                  <h3>{job.company}</h3>
                  <p className="job-role">
                    {job.role}
                    {job.employmentType ? ` · ${job.employmentType}` : ""}
                  </p>
                </div>
                <p className="job-period">{job.period}</p>
              </div>
              <p className="job-summary">{job.summary}</p>
              <ul className="areas">
                {job.areas.map((area) => (
                  <li key={area.name}>
                    <strong>{area.name}</strong>
                    <p>{area.description}</p>
                  </li>
                ))}
              </ul>
              <ul className="tags" aria-label="Tecnologías">
                {job.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {job.links?.map((link) => (
                <a className="text-link" href={link.url} key={link.url} target="_blank" rel="noreferrer">
                  {link.label} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
