import { MapPin } from 'lucide-react';
import type { ReactNode } from 'react';
import { sliderUi } from '../../data/fabric';
import { footprint, handover, partnerHeader, textile } from '../../data/partner';
import Button from '../ui/Button';
import Photo from '../ui/Photo';
import { Reveal } from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import PartnerProducts from './PartnerProducts';
import PhotoSlider from './PhotoSlider';

/**
 * "Our fabric partner": who makes the membrane (SRF) and how. One H2 for the
 * block, an H3 per part: product range, manufacturing footprint, textile /
 * coating / lacquering, then a hand-over strip to UNIKQ's own work. SRF is
 * shown only as the fabric's maker. Every image is a slot in data/images.ts.
 */
export default function PartnerBlock() {
  return (
    <section id="partner" aria-labelledby="partner-title">
      {/* Header band */}
      <div className="surface-navy bg-navy section-pad text-paper">
        <div className="container-site grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <SectionHeading
            id="partner-title"
            tone="dark"
            eyebrow={partnerHeader.eyebrow}
            title={partnerHeader.title}
          />
          <Reveal delay={0.1}>
            <p className="text-lede text-on-navy-muted max-w-[60ch]">{partnerHeader.body}</p>
            <p className="text-on-navy-muted mt-4 text-[13px]">{partnerHeader.note}</p>
          </Reveal>
        </div>
      </div>

      <PartnerProducts />
      <Footprint />
      <Textile />

      {/* Hand-over strip */}
      <div className="bg-sky text-navy">
        <Reveal className="container-site flex flex-col items-start gap-5 py-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <p className="font-heading max-w-[46ch] text-[clamp(19px,2vw,24px)] leading-snug font-semibold">
            {handover.text}
          </p>
          <Button href={handover.cta.href} variant="navy" arrow>
            {handover.cta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

function Footprint() {
  return (
    <section aria-labelledby="footprint-title" className="bg-mist section-pad">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
        <div>
          <Reveal>
            <h3 id="footprint-title" className="text-h3-lg text-navy">
              {footprint.title}
            </h3>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-navy mt-4 flex items-center gap-2 font-semibold">
              <MapPin aria-hidden="true" className="text-sky-deep size-5" strokeWidth={2} />
              <span className="sr-only">{footprint.locationLabel}: </span>
              {footprint.location}
            </p>
            <p className="text-lede text-muted mt-4">{footprint.body}</p>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <Photo
            image={footprint.image}
            sizes="(min-width: 1024px) 680px, 100vw"
            placeholderChip={sliderUi.illustrative}
            className="bg-navy aspect-video rounded-[20px]"
          />
        </Reveal>
      </div>
    </section>
  );
}

/** A logo-less text chip on the navy band. */
function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="border-paper/25 text-paper rounded-full border px-3.5 py-1.5 text-[14px] font-semibold">
      {children}
    </li>
  );
}

function Textile() {
  return (
    <section aria-labelledby="textile-title">
      <PhotoSlider slides={textile.slides} label={textile.sliderLabel} />
      <div className="surface-navy bg-navy text-paper">
        <div className="container-site py-14 sm:py-16 lg:py-20">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <Reveal>
              <h3 id="textile-title" className="text-h3-lg text-paper">
                {textile.title}
              </h3>
            </Reveal>
            <Reveal delay={0.08} className="flex flex-col gap-4">
              {textile.paragraphs.map((t) => (
                <p
                  key={t}
                  className="text-on-navy-muted text-[16px] leading-relaxed sm:text-[17px]"
                >
                  {t}
                </p>
              ))}
            </Reveal>
          </div>
          <Reveal
            delay={0.12}
            className="mt-10 grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-x-6"
          >
            <p className="text-sky text-[13px] font-bold tracking-[0.12em] uppercase">
              {textile.machineryLabel}
            </p>
            <ul className="flex flex-wrap gap-2">
              {textile.machinery.map((m) => (
                <Chip key={m.name}>
                  {m.name}
                  <span className="text-on-navy-muted font-normal"> · {m.country}</span>
                </Chip>
              ))}
            </ul>
            <p className="text-sky text-[13px] font-bold tracking-[0.12em] uppercase">
              {textile.certificatesLabel}
            </p>
            <ul className="flex flex-wrap gap-2">
              {textile.certificates.map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
