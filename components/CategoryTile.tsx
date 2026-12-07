import Link from 'next/link';
import type { Category } from '@/lib/data';
import { CatIcon, IconArrow } from './Icons';

export default function CategoryTile({ category }: { category: Category }) {
  return (
    <Link className="ctile" href={`/categories#${category.slug}`}>
      <div className="im">
        <img src={category.image} alt={category.name} loading="lazy" />
        <div className="cico">
          <CatIcon name={category.icon} />
        </div>
      </div>
      <div className="bd">
        <h3>{category.name}</h3>
        <p>{category.blurb}</p>
        <span className="cta">
          Explore Category <IconArrow width={14} height={14} />
        </span>
      </div>
    </Link>
  );
}
