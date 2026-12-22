export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://www.lizagartan.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/li_zagar_tan/';
export const TREATWELL_URL = 'https://www.treatwell.lt/salonas/purskiamas-idegis-by-li-zagar-tan/';
export const MAPS_URL = 'https://maps.google.com/?q=A.+Go%C5%A1tauto+g.+8,+Vilnius,+Lithuania';
/** Treatwell's own online booking for the salon; the page embeds it as the calendar. */
export const TREATWELL_WIDGET_URL = 'https://book.treatwell.lt/salonas/472902/meniu/';
/**
 * The same booking in a new tab. This is the address the "Book now" button from the Treatwell
 * account opens: commission-free, unlike TREATWELL_URL. Keep the utm tags, they mark the site as the source.
 */
export const TREATWELL_BOOKING_URL = `${TREATWELL_WIDGET_URL}?utm_source=widget&utm_medium=partners&utm_campaign=website_booknow`;
