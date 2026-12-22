import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>© {new Date().getFullYear()} {siteConfig.author.name} · Cochabamba, Bolivia</p>
        <nav aria-label="Perfiles y contacto">
          <a href={siteConfig.links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={siteConfig.links.email}>Correo</a>
        </nav>
      </div>
    </footer>
  );
}
