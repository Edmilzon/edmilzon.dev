import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Contact() {
  return (
    <section className="contact" id="contacto">
      <div className="wrap">
        <h2>Puedo empezar pronto. Hablemos.</h2>
        <p>
          Busco un puesto de desarrollo de software o de inteligencia artificial.
          Escríbeme y te respondo rápido.
        </p>
        <div className="contact-actions">
          <a className="btn btn-solid" href={siteConfig.links.email}>
            {siteConfig.author.email} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a className="btn btn-line" href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="btn btn-line" href={siteConfig.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
