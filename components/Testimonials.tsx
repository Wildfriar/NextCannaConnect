import Image from 'next/image';
import { TESTIMONIALS } from '@/lib/data';

export default function Testimonials() {
  return (
    <section className="sec testimonials" aria-label="Operator testimonials">
      <div className="shead">
        <div>
          <p className="kicker">What Operators Say</p>
          <h2>Built on real relationships, measured by real outcomes.</h2>
        </div>
      </div>
      <div className="tgrid">
        {TESTIMONIALS.map((t) => (
          <figure key={t.name} className="tcard">
            <blockquote>
              <span className="qm">&ldquo;</span>
              {t.quote}
            </blockquote>
            <figcaption>
              <Image
                src={t.photo}
                alt={`${t.name}, ${t.title} at ${t.company}`}
                width={56}
                height={56}
                className="ava"
                style={{ objectFit: 'cover' }}
              />
              <div>
                <div className="nm">{t.name}</div>
                <div className="ro">{t.title} · {t.company}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
