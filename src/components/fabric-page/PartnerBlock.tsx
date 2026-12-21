import { footprint, handover, partnerHeader, textile } from '../../data/partner';
import Button from '../ui/Button';
import Photo from '../ui/Photo';
import { Reveal } from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import PartnerProducts from './PartnerProducts';
import PhotoSlider from './PhotoSlider';

/**
 * "Our fabric": what the membrane is and how it is made. One H2 for the block,
 * an H3 per part: fabric types, from thread to finish, weaving / coating /
 * lacquering, then a hand-over strip to UNIKQ's own work. Every image is a slot
 * in data/images.ts.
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
            <p className="text-lede text-muted mt-4">{footprint.body}</p>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <Photo
            image={footprint.image}
            sizes="(min-width: 1024px) 680px, 100vw"
            className="bg-navy aspect-video rounded-[20px]"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Textile() {
  return (
    <section id="weaving" aria-labelledby="textile-title">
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
        </div>
      </div>
    </section>
  );
}
