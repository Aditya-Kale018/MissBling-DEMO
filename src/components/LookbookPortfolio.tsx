import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { LOOKBOOK_PLATES } from '../data/catalog';
import { LookbookPlate } from '../types/store';
import { SafeImage } from './SafeImage';

interface LookbookPortfolioProps {
  onSelectPlate: (plate: LookbookPlate) => void;
}

export function LookbookPortfolio({ onSelectPlate }: LookbookPortfolioProps) {
  const [heroPlate, ...gridPlates] = LOOKBOOK_PLATES;

  return (
    <section id="lookbook" className="max-w-[1360px] mx-auto px-4 sm:px-8 py-16">
      {/* Editorial Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9 pb-5 border-b border-outline-variant">
        <div>
          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-bronze">
            03 · Creative Monograph &amp; Lookbook
          </span>
          <h2 className="font-headline text-[30px] leading-[36px] sm:text-[42px] sm:leading-[48px] font-medium text-on-surface mt-1.5 text-balance">
            Autumn / Winter Atelier Archive
          </h2>
        </div>
        <p className="font-body text-[13px] text-on-surface-muted max-w-md text-pretty">
          Explore our creative campaign plates. Select any photograph to inspect studio notes,
          materials, and shop the exact pieces styled in each frame.
        </p>
      </div>

      {/* Bento Portfolio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Lead Wide Bento Plate */}
        <button
          type="button"
          onClick={() => onSelectPlate(heroPlate)}
          className="lg:col-span-6 group relative rounded-md overflow-hidden border border-outline-variant bg-primary text-left min-h-[380px] lg:min-h-[520px] flex flex-col justify-end"
        >
          <SafeImage
            src={heroPlate.image}
            alt={heroPlate.alt}
            fallbackLabel={heroPlate.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />

          <div className="relative z-10 p-6 sm:p-8 flex flex-col gap-2">
            <div className="flex items-center justify-between text-[11px] font-label uppercase tracking-[0.16em] text-accent">
              <span>
                {heroPlate.plateNumber} · {heroPlate.season}
              </span>
              <span className="inline-flex items-center gap-1 text-on-primary/90 group-hover:text-accent transition-colors">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspect Plate</span>
              </span>
            </div>
            <h3 className="font-headline text-[28px] leading-[34px] sm:text-[34px] sm:leading-[40px] font-medium text-on-primary text-balance">
              {heroPlate.title}
            </h3>
            <p className="font-body text-[13px] leading-[20px] text-on-primary/80 max-w-md line-clamp-2">
              {heroPlate.stylingNote}
            </p>
          </div>
        </button>

        {/* Right 2x2 Bento Plates */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {gridPlates.map((plate) => (
            <button
              key={plate.id}
              type="button"
              onClick={() => onSelectPlate(plate)}
              className="group relative rounded-md overflow-hidden border border-outline-variant bg-surface-container text-left min-h-[245px] flex flex-col justify-end"
            >
              <SafeImage
                src={plate.image}
                alt={plate.alt}
                fallbackLabel={plate.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/25 to-transparent" />

              <div className="relative z-10 p-4 flex items-end justify-between gap-2 w-full">
                <div className="min-w-0">
                  <p className="font-label text-[10px] uppercase tracking-[0.16em] text-accent">
                    {plate.plateNumber} · {plate.collection}
                  </p>
                  <h3 className="font-headline text-[20px] leading-[24px] font-medium text-on-primary mt-0.5 truncate">
                    {plate.title}
                  </h3>
                </div>
                <ArrowUpRight className="w-4 h-4 text-on-primary/80 group-hover:text-accent shrink-0 transition-colors" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
