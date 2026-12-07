import { PARTNER_LOGOS } from '@/lib/data';

export default function LogoWall() {
  return (
    <section className="lwall" aria-label="Partner operators on NextCanna Connect">
      <p className="lwall-title">Trusted by operators across the industry</p>
      <div className="lwall-grid">
        {PARTNER_LOGOS.map((l) => (
          <div key={l.name} className="lmark" aria-label={l.name}>
            <span className="mk">{l.name}</span>
            {l.subtitle && <span className="su">{l.subtitle}</span>}
          </div>
        ))}
      </div>
    </section>
  );
}
