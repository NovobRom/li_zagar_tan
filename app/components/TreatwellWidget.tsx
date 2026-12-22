'use client';

import { useEffect, useRef } from 'react';
import { TREATWELL_WIDGET_URL } from '@/app/config/site';

const WIDGET_SCRIPT_URL =
  'https://book.treatwell.lt/common/venue-menu/javascript/widget-button.js?v1';

interface TreatwellWidgetProps {
  className?: string;
}

export default function TreatwellWidget({ className = '' }: TreatwellWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // The Treatwell script builds the iframe once per page load: it sets window.wahanda and does
  // nothing while that exists, and next/script never re-runs a loaded script. After a client-side
  // remount the calendar stayed blank, so each mount clears the flag and loads the script itself.
  useEffect(() => {
    const container = containerRef.current;
    const script = document.createElement('script');
    script.src = WIDGET_SCRIPT_URL;
    script.async = true;

    const loadWidget = () => {
      delete (window as Window & { wahanda?: unknown }).wahanda;
      document.body.appendChild(script);
    };

    if (document.readyState === 'complete') {
      loadWidget();
    } else {
      window.addEventListener('load', loadWidget, { once: true });
    }

    return () => {
      window.removeEventListener('load', loadWidget);
      script.remove();
      container?.replaceChildren();
      // Handlers set by the script; they throw on every scroll once the iframe is gone
      window.onscroll = null;
      window.onresize = null;
    };
  }, []);

  useEffect(() => {
    const link = document.createElement('link');
    link.type = 'text/css';
    link.href = 'https://book.treatwell.lt/common/venue-menu/css/widget-button.css';
    link.rel = 'stylesheet';
    link.media = 'screen';
    document.head.appendChild(link);

    const style = document.createElement('style');
    style.textContent = `
      #wahanda-online-booking-widget-iframe,
      #wahanda-online-booking-widget-iframe > *,
      #wahanda-online-booking-widget-iframe iframe {
        width: 100% !important;
        max-width: 100% !important;
        min-width: 0 !important;
        box-sizing: border-box !important;
      }
      #wahanda-online-booking-widget-iframe {
        min-height: 600px !important;
      }
      #wahanda-online-booking-widget-iframe iframe {
        min-height: 600px !important;
        height: auto !important;
        display: block !important;
      }
      @media (min-width: 768px) {
        #wahanda-online-booking-widget-iframe {
          min-height: 700px !important;
        }
        #wahanda-online-booking-widget-iframe iframe {
          min-height: 700px !important;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(link);
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className={`w-full max-w-full min-w-0 overflow-x-hidden ${className}`}>
      <div
        ref={containerRef}
        id="wahanda-online-booking-widget-iframe"
        data-widget-url={TREATWELL_WIDGET_URL}
        className="w-full max-w-full min-w-0 bg-white rounded-2xl overflow-hidden"
        style={{ minHeight: '600px' }}
      />
    </div>
  );
}
