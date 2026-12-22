import { siteConfig } from "@/config/site";

export function Skills() {
  return (
    <section className="section" id="tecnologias">
      <div className="wrap section-grid">
        <h2 className="section-title">Tecnologías</h2>
        <dl className="rows">
          {siteConfig.skills.map((group) => (
            <div key={group.category}>
              <dt>{group.category}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
