'use client';

import { Instagram } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';
import { INSTAGRAM_URL } from '@/app/config/site';
import { trackInstagramClick } from '@/app/lib/analytics';
import type { GalleryPhoto } from '@/app/lib/landing-data';
import Image from 'next/image';
import { blurDataURL } from '@/app/lib/shimmer';

export default function GallerySection({ photos }: { photos: GalleryPhoto[] }) {
  const { language, t } = useLanguage();

  return (
    <section id="gallery" className="py-14 sm:py-24 bg-espresso [--focus-ring:var(--color-brand-gold)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-10">
          <div>
            <h2 className="section-title text-white max-w-[18ch]">{t.gallery.title}</h2>
            {t.gallery.subtitle && <p className="mt-3 text-lg text-white/80">{t.gallery.subtitle}</p>}
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackInstagramClick('gallery')}
            className="inline-flex items-center gap-2 py-1 text-brand-gold font-medium underline underline-offset-4 decoration-1 hover:decoration-2"
            aria-label={`Instagram: ${t.common.instagram}`}
          >
            <Instagram className="w-5 h-5" aria-hidden="true" />
            {t.common.instagram}
          </a>
        </div>

        {photos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
            {photos.map((photo, index) => (
              <div key={photo.id} className="group relative aspect-[3/4] bg-espresso-deep rounded-lg overflow-hidden">
                <Image
                  src={photo.url}
                  alt={photo.alt[language] ?? `${t.gallery.imageAlt} ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 767px) 50vw, (max-width: 1280px) 25vw, 300px"
                  placeholder="blur"
                  blurDataURL={blurDataURL(300, 400)}
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-lg text-white/80">
            {t.gallery.empty}
          </p>
        )}
      </div>
    </section>
  );
}
