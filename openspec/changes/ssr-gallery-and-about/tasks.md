## 1. Server-side data

- [x] 1.1 In `LandingPage` (via `app/lib/landing-data.ts`), call `getPhotos()` and `getProfilePhoto()` alongside `getHeroImage()` (parallel via `Promise.all`) and pass results as props
- [x] 1.2 Change `GallerySection` to accept `photos` as a prop; remove its `useEffect` fetch and loading state
- [x] 1.3 Change `AboutSection` to accept `profilePhotoUrl` as a prop; remove its `useEffect` fetch

## 2. Localized alt text

- [x] 2.1 Render `alt_text_{lang}` from the gallery row for the current language, falling back to the translated `gallery.imageAlt` string

## 3. Error visibility

- [ ] 3.1 In `getPhotos`/`getProfilePhoto`/`getHeroImage`, stop discarding the Supabase `error`; log it and return a distinguishable failure so the section can render a fallback state _(partly done: `getPhotos` logs the error and the gallery shows an Instagram fallback; `getHeroImage`/`getProfilePhoto` still discard it)_

## 4. Verification

- [ ] 4.1 _(raw HTML checked against a mock database; admin reordering still to be checked on production)_ `npm run build` + `curl` the homepage: gallery `<img>` tags with localized alt text are present in the raw HTML (no JS); visual check that reordering in admin still updates the public page after revalidation
