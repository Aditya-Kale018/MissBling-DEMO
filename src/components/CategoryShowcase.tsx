import { ArrowRight } from 'lucide-react';
import { CATEGORY_DIVISIONS } from '../data/catalog';
import { ProductCategory } from '../types/store';
import { SafeImage } from './SafeImage';

interface CategoryShowcaseProps {
  onSelectCategory: (category: ProductCategory) => void;
  onViewAll: () => void;
}

export function CategoryShowcase({ onSelectCategory, onViewAll }: CategoryShowcaseProps) {
  return (
    <section id="categories" className="max-w-[1360px] mx-auto px-4 sm:px-8 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9 pb-5 border-b border-outline-variant">
        <div>
          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-bronze">
            01 · Curated Divisions
          </span>
          <h2 className="font-headline text-[30px] leading-[36px] sm:text-[42px] sm:leading-[48px] font-medium text-on-surface mt-1.5">
            Shop by Category
          </h2>
        </div>
        <button
          type="button"
          onClick={onViewAll}
          className="font-label text-[12px] font-medium uppercase tracking-wider text-on-surface border-b border-accent pb-0.5 hover:text-accent-bronze transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
        >
          View All 400+ Designs
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {CATEGORY_DIVISIONS.map((cat, idx) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            className="group flex flex-col text-left bg-surface-card border border-outline-variant rounded-md overflow-hidden transition-all duration-200 hover:border-accent hover:-translate-y-0.5 h-full"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container relative">
              <SafeImage
                src={cat.image}
                alt={cat.alt}
                fallbackLabel={cat.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 font-mono text-[11px] font-medium text-on-primary bg-primary/75 backdrop-blur-xs px-2 py-0.5 rounded tabular-nums">
                0{idx + 1}
              </span>
            </div>
            <div className="p-4 flex items-center justify-between w-full">
              <div>
                <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                  {cat.title}
                </h3>
                <p className="font-body text-[13px] text-on-surface-muted">{cat.subtitle}</p>
              </div>
              <ArrowRight
                className="w-5 h-5 text-on-surface-muted group-hover:text-on-surface group-hover:translate-x-0.5 transition-all"
                strokeWidth={1.75}
              />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
