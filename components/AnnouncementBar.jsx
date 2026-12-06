import React from 'react';
import { ArrowRight } from 'lucide-react';

const AnnouncementSequence = ({ duplicate = false }) => (
  <div
    className="announcement-sequence flex w-max shrink-0 items-center"
    aria-hidden={duplicate || undefined}
  >
    {Array.from({ length: 4 }, (_, index) => {
      const decorative = duplicate || index > 0;

      return (
        <div
          key={index}
          className="announcement-item flex shrink-0 items-center whitespace-nowrap px-4"
          aria-hidden={decorative || undefined}
        >
          <span role="img" aria-label="party popper" className="mx-2">
            🎉
          </span>
          <span className="mx-2">
            ¡Oferta por tiempo limitado! Obtén hasta 20% de descuento.
          </span>
          <a
            href="#oferta"
            tabIndex={decorative ? -1 : undefined}
            className="ml-2 inline-flex items-center font-bold text-brand-teal underline hover:text-white"
          >
            Ver detalles
            <ArrowRight size={16} className="ml-1" aria-hidden="true" />
          </a>
          <span className="mx-8" aria-hidden="true">
            •
          </span>
        </div>
      );
    })}
  </div>
);

const AnnouncementBar = () => (
  <div className="relative overflow-hidden bg-brand-blue text-sm font-medium text-white">
    <div className="announcement-marquee flex w-max">
      <AnnouncementSequence />
      <AnnouncementSequence duplicate />
    </div>
    <style>{`
      .announcement-marquee {
        animation: announcement-marquee 32s linear infinite;
      }

      .announcement-marquee:hover,
      .announcement-marquee:focus-within {
        animation-play-state: paused;
      }

      @keyframes announcement-marquee {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }

      @media (prefers-reduced-motion: reduce) {
        .announcement-marquee {
          animation: none;
        }

        .announcement-sequence[aria-hidden="true"],
        .announcement-item:nth-child(n + 2) {
          display: none;
        }
      }
    `}</style>
  </div>
);

export default AnnouncementBar;
