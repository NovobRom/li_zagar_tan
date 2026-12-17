'use client';

import { useEffect } from 'react';
import Script from 'next/script';

interface TreatwellWidgetProps {
  className?: string;
}

export default function TreatwellWidget({ className = '' }: TreatwellWidgetProps) {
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
        id="wahanda-online-booking-widget-iframe"
        data-widget-url="https://book.treatwell.lt/salonas/472902/meniu/"
        className="w-full max-w-full min-w-0 bg-white rounded-2xl shadow-2xl overflow-hidden"
        style={{ minHeight: '600px' }}
      />

      <Script
        src="https://book.treatwell.lt/common/venue-menu/javascript/widget-button.js?v1"
        strategy="lazyOnload"
      />
    </div>
  );
}
