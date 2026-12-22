import { unstable_rethrow } from 'next/navigation';
import { getPhotos } from '@/app/actions/gallery';
import { getHeroImage, getProfilePhoto } from '@/app/actions/settings';
import { Language } from '@/app/i18n';

export interface GalleryPhoto {
  id: string;
  url: string;
  alt: string | null;
}

export interface LandingData {
  heroImageUrl: string | null;
  profilePhotoUrl: string | null;
  photos: GalleryPhoto[];
}

/** A failed read must never take the landing page down: log it and use the fallback. */
async function safeRead<T>(label: string, read: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await read();
  } catch (error) {
    unstable_rethrow(error); // let Next.js control-flow errors (dynamic rendering, redirects) through
    console.error(`Landing data: failed to load ${label}`, error);
    return fallback;
  }
}

async function getGalleryPhotos(lang: Language): Promise<GalleryPhoto[]> {
  const rows = await getPhotos();

  return rows.flatMap((row) =>
    row.image_url
      ? [{ id: row.id, url: row.image_url, alt: row[`alt_text_${lang}`]?.trim() || null }]
      : []
  );
}

export async function getLandingData(lang: Language): Promise<LandingData> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return { heroImageUrl: null, profilePhotoUrl: null, photos: [] };
  }

  const [heroImageUrl, profilePhotoUrl, photos] = await Promise.all([
    safeRead('hero image', getHeroImage, null),
    safeRead('profile photo', getProfilePhoto, null),
    safeRead('gallery photos', () => getGalleryPhotos(lang), []),
  ]);

  return { heroImageUrl, profilePhotoUrl, photos };
}
