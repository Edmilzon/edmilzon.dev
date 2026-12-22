import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

const proof = [
  { value: "4 sistemas", label: "de gestión en Soft-Craft-Bol: farmacia, autopartes, cafetería y multitienda" },
  { value: "NRMSE 0,055", label: "en 122 imágenes evaluadas por el servidor oficial del Microscopy Hackathon" },
  { value: "10 restaurantes", label: "en la beta de Eco Bocado, app móvil y API" },
  { value: "7 certificaciones", label: "en Linux, redes, seguridad, Spring Boot y React" },
];

export function Hero() {
  return (
    <>
      <section className="hero" id="inicio">
        <div className="wrap hero-grid">
          <div>
            <p className="status">Disponible ahora · presencial, híbrido o remoto</p>
            <h1>Construyo sistemas de ventas, compras e inventario, de la API a la pantalla.</h1>
            <p className="hero-lead">
              Desarrollador de software full stack con Java, Spring Boot, React y
              Angular. Estudio Ingeniería de Sistemas en la UMSS y me gradúo en
              2027.
            </p>
            <p className="now">
              Ahora: <b>construyendo Lema</b> con Angular y Spring Boot<i aria-hidden="true" />
            </p>
            <div className="hero-actions">
              <a className="btn btn-solid" href={siteConfig.links.email}>
                Escribirme <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a className="btn btn-line" href={siteConfig.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="btn btn-line" href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>

          <figure className="portrait">
            <div className="portrait-frame">
              <span className="scan" aria-hidden="true" />
              <span className="corner tl" aria-hidden="true" />
              <span className="corner tr" aria-hidden="true" />
              <span className="corner bl" aria-hidden="true" />
              <span className="corner br" aria-hidden="true" />
              <Image
                src="/images/foto.jpeg"
                alt="Retrato de Ariel Edmilzon Luna Tudela"
                fill
                priority
                sizes="(max-width: 900px) 380px, 400px"
              />
            </div>
            <figcaption>
              <strong>{siteConfig.author.name}</strong>
              <span>{siteConfig.author.location} · {siteConfig.author.semester}, UMSS</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="proof" aria-label="Resultados destacados">
        <div className="wrap">
          <dl className="proof-grid">
            {proof.map((item) => (
              <div className="proof-item" key={item.value}>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
