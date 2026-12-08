import Image from 'next/image';
import Link from 'next/link';
import type { Category } from '@/lib/data';
import { vendorsByCategory } from '@/lib/vendors';
import { CatIcon, IconArrow } from './Icons';

export default function CategoryTile({ category }: { category: Category }) {
  const count = vendorsByCategory(category.slug).length;
  return (
    <Link className="ctile" href={`/directory/${category.slug}`}>
      <div className="im">
        <Image
          src={category.image}
          alt={`${category.name} — cannabis industry category`}
          fill
          sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
          style={{ objectFit: 'cover' }}
          loading="lazy"
        />
        <div className="cico">
          <CatIcon name={category.icon} />
        </div>
        {count > 0 && (
          <span className="ccount">{count.toLocaleString()} listings</span>
        )}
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
