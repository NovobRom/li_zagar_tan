'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';

const GA_ID = 'G-23N94VFY9M';
const CONSENT_KEY = 'cookie-consent';
const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID;

export default function GoogleAnalyticsWrapper() {
    const pathname = usePathname();
    const [consented, setConsented] = useState(false);

    useEffect(() => {
        const checkConsent = () => {
            const stored = localStorage.getItem(CONSENT_KEY);
            setConsented(stored === 'accepted');
        };

        checkConsent();

        const handleConsentChange = () => checkConsent();
        window.addEventListener('storage', handleConsentChange);
        window.addEventListener('cookie-consent-changed', handleConsentChange);

        return () => {
            window.removeEventListener('storage', handleConsentChange);
            window.removeEventListener('cookie-consent-changed', handleConsentChange);
        };
    }, []);

    if (pathname?.startsWith('/admin') || !consented) return null;

    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
                strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
                {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
            </Script>
            {FB_PIXEL_ID && (
                <Script id="meta-pixel" strategy="afterInteractive">
                    {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${FB_PIXEL_ID}');
              fbq('track', 'PageView');
            `}
                </Script>
            )}
        </>
    );
}
