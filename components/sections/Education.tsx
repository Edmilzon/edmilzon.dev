import { siteConfig } from "@/config/site";

export function Education() {
  const { education } = siteConfig;

  return (
    <section className="section" id="formacion">
      <div className="wrap section-grid">
        <h2 className="section-title">Formación</h2>
        <div>
          <p className="edu-degree">{education.degree}</p>
          <p className="edu-sub">
            {education.university} · {education.stage} · egreso previsto en {education.expectedGraduation}
          </p>
          <ul className="certs">
            {education.complementary.map((item) => {
              const [title, ...rest] = item.split(" · ");
              return (
                <li key={item}>
                  <span>{title}</span>
                  <span>{rest.join(" · ")}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
