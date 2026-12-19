// Image manifest. Every visual slot on the page is listed here.
//
// Status: the hero banners are client-supplied photos of fabric being made (see
// heroBanners). Some product cards use client-supplied photos too. Every other slot renders its drawn fallback: a navy/sky
// gradient panel with a white line drawing of the structure (see `art`).
//
// To add a photo:
//   1. Download a free-licence photo (Unsplash or Pexels; never Pinterest, never hotlink).
//   2. Convert to WebP (hero max 1920px wide, cards max 1200px) and save in public/images.
//   3. Set `file` to '/images/<name>.webp', fill width/height/source/photographer.
//   4. Keep `placeholder: true` for stock photos; set it to false for real UNIKQ photos.
// The component switches from the drawing to the photo automatically.
// Search terms for each slot are listed in README.md.

export type ArtKind =
  | 'cone'
  | 'parking'
  | 'entrance'
  | 'pergola'
  | 'umbrella'
  | 'pool'
  | 'amphitheater'
  | 'retractable'
  | 'walkway'
  | 'loom'
  | 'coating'
  | 'rolls'
  | 'cutting'
  | 'welding'
  | 'steel';

export type ImageEntry = {
  file: string; // '' = not supplied yet; the drawn fallback is shown
  alt: string;
  width: number;
  height: number;
  source: string; // page URL of the photo on Unsplash or Pexels
  photographer: string;
  placeholder: boolean;
  /** Drawing used while `file` is empty; 'slot' shows a navy panel naming the slot. */
  art: ArtKind | 'slot';
  srcSet?: string;
  /** Licence of a free-licence photo that requires credit (shown on the page). */
  license?: string;
  licenseUrl?: string;
};

const empty = { file: '', source: '', photographer: '', placeholder: true } as const;

export const images = {
  // Benefits wheel: one photo per blade, clockwise from the top. All six are
  // free-licence placeholders from Wikimedia Commons, cropped to their blade.
  // None shows a UNIKQ project: replace each with UNIKQ's own photo of the same
  // subject (subjects listed in data/benefits.ts). The credit line under the
  // section is a licence requirement while these photos are used.
  benefit01: {
    file: '/images/benefit-01-mast.webp',
    alt: 'Steel masts holding up peaked white membrane canopies against a cloudy sky',
    width: 680,
    height: 527,
    source: 'https://commons.wikimedia.org/wiki/File:Steigerwaldstadion-Roof.JPG',
    photographer: 'Christopher Voitus',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    placeholder: true,
    art: 'cone',
  },
  benefit02: {
    file: '/images/benefit-02-fabric.webp',
    alt: 'Close view of taut white membrane fabric and its seams in bright sun',
    width: 460,
    height: 684,
    source: 'https://commons.wikimedia.org/wiki/File:Tensile_Membrane_Structures.jpg',
    photographer: 'Ajmalbabums',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    placeholder: true,
    art: 'cone',
  },
  benefit03: {
    file: '/images/benefit-03-daylight.webp',
    alt: 'Underside of a long membrane roof glowing warm yellow with daylight, people walking below',
    width: 640,
    height: 572,
    source: 'https://commons.wikimedia.org/wiki/File:EXPO_2015_Milano_by_Taiyo_Europe.JPG',
    photographer: 'Taiyo Europe',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    placeholder: true,
    art: 'cone',
  },
  benefit04: {
    file: '/images/benefit-04-span.webp',
    alt: 'Large open courtyard under a white membrane roof carried on a few slim masts',
    width: 680,
    height: 527,
    source: 'https://commons.wikimedia.org/wiki/File:Hainan_Medical_College_-_11.jpg',
    photographer: 'Anna Frodesiak',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    placeholder: true,
    art: 'cone',
  },
  benefit05: {
    file: '/images/benefit-05-form.webp',
    alt: 'Saddle-shaped white fabric canopy over an outdoor stage on a lawn',
    width: 460,
    height: 684,
    source:
      'https://commons.wikimedia.org/wiki/File:Bonfils-Stanton_Foundation_Amphitheater,_stage_%26_canopy_2023-09-02.jpg',
    photographer: 'Xnatedawgx',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    placeholder: true,
    art: 'cone',
  },
  benefit06: {
    file: '/images/benefit-06-crew.webp',
    alt: 'A crane truck and crew taking down the steel masts of a large tent roof for reuse',
    width: 640,
    height: 572,
    source: 'https://commons.wikimedia.org/wiki/File:Zeltdachabbau_Museumsplatz_Bonn_P2230005.JPG',
    photographer: 'Stefan Knauf',
    license: 'Public domain',
    licenseUrl:
      'https://commons.wikimedia.org/wiki/File:Zeltdachabbau_Museumsplatz_Bonn_P2230005.JPG',
    placeholder: true,
    art: 'cone',
  },
  carParking: {
    // Client-supplied photo, from the Downloads folder. Not a UNIKQ project and
    // not cleared for use: the file name points to another company's website.
    file: '/images/product-car-parking.webp',
    alt: 'White tensile car parking canopy on curved steel arms over a parked car',
    width: 610,
    height: 406,
    source: 'Supplied by client: "Car Parking Tensile Structures.jpg" (origin unverified)',
    photographer: 'Unknown',
    placeholder: true,
    art: 'parking',
  },
  entrance: {
    // Client-supplied photo, from the Downloads folder. Not a UNIKQ project and
    // not cleared for use: the file name points to another company's website.
    file: '/images/product-entrance.webp',
    alt: 'Curved white fabric canopy on grey steel posts over the entrance of an office building',
    width: 735,
    height: 552,
    source:
      'Supplied by client: "Stanford Vision Center – Palo Alto, CA _ Tension Structures.jpg" (origin unverified)',
    photographer: 'Unknown',
    placeholder: true,
    art: 'entrance',
  },
  pergola: {
    // Client-supplied photo, from the Downloads folder. Not a UNIKQ project and
    // not cleared for use: the file name points to another company's website.
    file: '/images/product-pergola.webp',
    alt: 'Shade sails on curved steel masts over tables and lounge seating on a roof terrace',
    width: 736,
    height: 540,
    source: 'Supplied by client: "roof top seatin.jpg" (origin unverified)',
    photographer: 'Unknown',
    placeholder: true,
    art: 'pergola',
  },
  umbrella: {
    // Client-supplied photo, from the Downloads folder. Not a UNIKQ project and
    // not cleared for use: the file name points to another company's website.
    file: '/images/product-umbrella.webp',
    alt: 'Rows of fabric umbrellas on orange steel columns shading a paved area',
    width: 625,
    height: 462,
    source:
      'Supplied by client: "Malibu Shade Sails Sydney _ Shade Sail & Shade Structures.jpg" (origin unverified)',
    photographer: 'Unknown',
    placeholder: true,
    art: 'umbrella',
  },
  pool: {
    // Free-licence placeholder from Wikimedia Commons, not a UNIKQ project.
    // CC BY-SA 4.0: keep the credit under the collage while it is used.
    file: '/images/product-pool.webp',
    alt: "Orange and red shade sails stretched over a children's splash pool",
    width: 1000,
    height: 1000,
    source:
      'https://commons.wikimedia.org/wiki/File:Budapest,_P%C3%BCnk%C3%B6sdf%C3%BCrd%C5%91_strand,_4.jpg',
    photographer: 'Christo',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    placeholder: true,
    art: 'pool',
  },
  amphitheater: {
    // Client-supplied photo, from the Downloads folder. Not a UNIKQ project and
    // not cleared for use: the file name points to another company's website.
    file: '/images/product-amphitheater.webp',
    alt: 'Twin-peaked white fabric canopy on steel columns over a lawn, mountains behind',
    width: 600,
    height: 400,
    source:
      'Supplied by client: "Tensile Umbrella Structure Manufacturer & Supplier in Jammu & Kashmir.jpg" (origin unverified)',
    photographer: 'Unknown',
    placeholder: true,
    art: 'amphitheater',
  },
  retractable: {
    // Free-licence placeholder from Wikimedia Commons, uploaded by the
    // awning's maker; not a UNIKQ product. CC BY-SA 4.0: keep the credit.
    file: '/images/product-retractable.webp',
    alt: 'Freestanding retractable fabric awning on one post, shading a poolside dining table',
    width: 1200,
    height: 900,
    source: 'https://commons.wikimedia.org/wiki/File:Markilux_planet.jpg',
    photographer: 'Schmitz-Werke',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    placeholder: true,
    art: 'retractable',
  },
  walkway: {
    // Client-supplied photo, from the Downloads folder. Not a UNIKQ project and
    // not cleared for use: the file name points to another company's website.
    file: '/images/product-walkway.webp',
    alt: 'Long walkway covered by a row of arched white fabric canopies between planted beds',
    width: 735,
    height: 549,
    source:
      'Supplied by client: "Walkway Shade Canopy in Dubai & UAE _ Pedestrian Walkway Landscaping & Shade Structures.jpg" (origin unverified)',
    photographer: 'Unknown',
    placeholder: true,
    art: 'walkway',
  },
  faqOne: {
    ...empty,
    alt: 'Conical fabric canopy over an outdoor seating area',
    width: 800,
    height: 1000,
    art: 'cone',
  },
  faqTwo: {
    ...empty,
    alt: 'Fabric shade over a row of parking bays',
    width: 800,
    height: 640,
    art: 'parking',
  },
  faqThree: {
    ...empty,
    alt: 'Fabric umbrella shading a terrace',
    width: 800,
    height: 640,
    art: 'umbrella',
  },
  faqFour: {
    ...empty,
    alt: 'Fabric arches covering a long walkway',
    width: 800,
    height: 1000,
    art: 'walkway',
  },
  blogFabric: {
    // Client-supplied photo, from the Downloads folder. Not a UNIKQ project and
    // not cleared for use: origin unknown. Cropped to the card's 16:10 shape.
    file: '/images/blog-fabric.webp',
    alt: 'Building facade of twisted fabric panels hung between steel rails',
    width: 667,
    height: 417,
    source: 'Supplied by client: "download (57).jpg" (origin unverified)',
    photographer: 'Unknown',
    placeholder: true,
    art: 'pergola',
  },
  blogSustainable: {
    // Client-supplied photo, from the Downloads folder. Not a UNIKQ project and
    // not cleared for use: origin unknown. Cropped to the card's 16:10 shape.
    file: '/images/blog-sustainable.webp',
    alt: 'Two white shade sails under a glass roof, softening the daylight in a room',
    width: 736,
    height: 460,
    source:
      'Supplied by client: "Conservatory shade sail - Design of the Month - Shade Plus.jpg" (origin unverified)',
    photographer: 'Unknown',
    placeholder: true,
    art: 'amphitheater',
  },
  blogLoad: {
    // Client-supplied photo, from the Downloads folder. Not a UNIKQ project and
    // not cleared for use: origin unknown. Cropped to the card's 16:10 shape.
    file: '/images/blog-load.webp',
    alt: 'Fabric panels held in a net of steel cables between masts, against a blue sky',
    width: 700,
    height: 438,
    source: 'Supplied by client: "Wedding Dress _ New Arrivals.jpg" (origin unverified)',
    photographer: 'Unknown',
    placeholder: true,
    art: 'cone',
  },
  // /fabric sliders. No photo yet: each shows its line drawing and the
  // "Illustrative image" chip. Unsplash/Pexels search terms are in README.md.
  // The mill slides must never show, or be taken from, SRF's own site.
  // Mill (a): weaving
  millWeaving: {
    ...empty,
    alt: 'Weaving hall with large white fabric rolls on the looms',
    width: 1600,
    height: 1000,
    art: 'loom',
  },
  // Mill (b): coating
  millCoating: {
    ...empty,
    alt: 'Coating line running woven fabric through the coating rollers',
    width: 1600,
    height: 1000,
    art: 'coating',
  },
  // Mill (c): finished rolls
  millRolls: {
    ...empty,
    alt: 'Finished white membrane rolls stacked in a warehouse',
    width: 1600,
    height: 1000,
    art: 'rolls',
  },
  // Workshop (a): cutting
  workshopCutting: {
    ...empty,
    alt: 'Membrane panels laid out on a long cutting table',
    width: 1600,
    height: 1000,
    art: 'cutting',
  },
  // Workshop (b): welding
  workshopWelding: {
    ...empty,
    alt: 'Welding machine joining two membrane panels along a seam',
    width: 1600,
    height: 1000,
    art: 'welding',
  },
  // Workshop (c): steel
  workshopSteel: {
    ...empty,
    alt: 'Steel truss being welded in the fabrication shop',
    width: 1600,
    height: 1000,
    art: 'steel',
  },
  // Partner block on /fabric ("Our fabric partner"). Every slot here uses a
  // free-licence photo from Wikimedia Commons (credited in the footer; none shows
  // SRF or UNIKQ), with the "Illustrative image" chip. The two finishing-machine
  // photos have the maker's nameplate blurred. Never take these from srf.com.
  'partner-plant': {
    file: '/images/partner-plant.webp',
    alt: 'Looms weaving striped cloth in a textile mill',
    width: 1600,
    height: 900,
    source: 'https://commons.wikimedia.org/wiki/File:Weben_Neuthal.jpg',
    photographer: 'Barbara Faissler',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    placeholder: true,
    art: 'slot',
  },
  'partner-weaving': {
    file: '/images/partner-weaving.webp',
    alt: 'Jacquard looms weaving white cloth in a mill hall',
    width: 1600,
    height: 1000,
    source:
      'https://commons.wikimedia.org/wiki/File:2022-10-30_Blick_durch_die_Maschinenhalle_der_Leinenfabrik_Steinhude.jpg',
    photographer: 'Bernd Schwabe in Hannover',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    placeholder: true,
    art: 'slot',
  },
  'partner-coating': {
    file: '/images/partner-coating.webp',
    alt: 'Fabric running over polished steel rollers on a finishing line',
    width: 1600,
    height: 1000,
    source: 'https://commons.wikimedia.org/wiki/File:Kalender_Makinesi_%C3%96rne%C4%9Fi.jpg',
    photographer: 'Feyzamercan',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    placeholder: true,
    art: 'slot',
  },
  'partner-lacquering': {
    file: '/images/partner-lacquering.webp',
    alt: 'Printed fabric passing through the rollers of a finishing machine',
    width: 1600,
    height: 1000,
    source: 'https://commons.wikimedia.org/wiki/File:Kalender_Makinesi.jpg',
    photographer: 'Feyzamercan',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    placeholder: true,
    art: 'slot',
  },
  'product-01': {
    file: '/images/product-01.webp',
    alt: 'White tensile membrane canopies over an airport drop-off area',
    width: 1200,
    height: 900,
    source: 'https://commons.wikimedia.org/wiki/File:Tensile_Membrane_Structures.jpg',
    photographer: 'Ajmalbabums',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    placeholder: true,
    art: 'slot',
  },
  'product-02': {
    file: '/images/product-02.webp',
    alt: 'Striped fabric awnings over the balconies and windows of an apartment building',
    width: 1200,
    height: 900,
    source: 'https://commons.wikimedia.org/wiki/File:House_in_Las_Ca%C3%B1adas,_Mijas.jpg',
    photographer: 'Tyk',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    placeholder: true,
    art: 'slot',
  },
  'product-03': {
    file: '/images/product-03.webp',
    alt: 'White bell tents set out on a lawn at a glamping site',
    width: 1200,
    height: 900,
    source:
      'https://commons.wikimedia.org/wiki/File:Fenland_Retreats,_Willow_Grange_Farm,_Chittering_-_geograph.org.uk_-_6999607.jpg',
    photographer: 'Anthony Foster',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    placeholder: true,
    art: 'slot',
  },
} satisfies Record<string, ImageEntry>;

export type ImageKey = keyof typeof images;

/**
 * Background textures. Not page photos, so they have no slot or fallback drawing.
 * Scans of real fabric, seamless and greyscale, coloured and blended into the
 * navy of "What your roof is made of" (see .fabric-weave in index.css).
 * fabricWeave: plain-weave canvas, homepage. fabricBasket: basket weave, /fabric.
 */
export const textures = {
  fabricWeave: {
    file: '/images/texture-fabric-weave.webp',
    source: 'https://commons.wikimedia.org/wiki/File:Fabric030_4K_Color.png',
    photographer: 'ambientCG / Lennart Demes',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  fabricBasket: {
    file: '/images/texture-fabric-basket.webp',
    source: 'https://commons.wikimedia.org/wiki/File:Fabric062_8K_Color.png',
    photographer: 'ambientCG / Lennart Demes',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
} satisfies Record<
  string,
  Pick<ImageEntry, 'file' | 'source' | 'photographer' | 'license' | 'licenseUrl'>
>;

// Hero banners. Five photos of fabric being made, supplied by the client on
// 19 Dec 2026, in the order the cloth is made (yarn, weaving, coating,
// finishing, finished rolls). Origin and licence NOT verified; they look
// AI-generated. Converted to WebP at 800 and 1600px wide (originals 1672x941).
// The quotes speak about the fabric only: never imply UNIKQ owns the mill.
// See README "Hero banners" before going live.
export type BannerEntry = {
  id: string;
  files: Array<{ src: string; width: number }>; // srcset candidates, smallest first
  width: number;
  height: number;
  alt: string;
  /** Short line shown with the banner. */
  quote: string;
  source: string;
  photographer: string;
  placeholder: boolean;
};

const banner = (id: string, alt: string, quote: string): BannerEntry => ({
  id,
  files: [
    { src: `/images/banner-${id}-800.webp`, width: 800 },
    { src: `/images/banner-${id}-1600.webp`, width: 1600 },
  ],
  width: 1600,
  height: 900,
  alt,
  quote,
  source: 'Supplied by client, 19 Dec 2026 (origin unverified)',
  photographer: 'Unknown',
  placeholder: true,
});

// The first banner is shown on load and preloaded in index.html.
export const heroBanners: BannerEntry[] = [
  banner(
    'yarn',
    'Rows of white yarn cones feeding machines in a blue-lit textile mill',
    'Every roof begins as a single thread.',
  ),
  banner(
    'weaving',
    'A weaving line, warp threads running down into wide rolls of white cloth',
    'Woven tight, to carry tension for years.',
  ),
  banner(
    'coating',
    'White fabric leaving a coating line and winding onto a large roll',
    'Coated to stand up to sun and rain.',
  ),
  banner(
    'finishing',
    'White fabric folding off a finishing machine onto a pallet',
    'Finished with care, metre by metre.',
  ),
  banner(
    'rolls',
    'Pallets stacked high with rolls of white fabric in a warehouse',
    'From the roll to your roof.',
  ),
];

// "What your roof is made of": a cutaway of the membrane, supplied by the
// client on 19 Dec 2026 (origin unverified). Converted to WebP at 800 and
// 1600px wide (original 1672x941). `layerY` is where each layer's left end
// sits, as a % of the image height (measured from the original), outer face
// first, so the numbered markers line up with the layers in data/fabric.ts.
export const fabricLayersImage = {
  files: [
    { src: '/images/fabric-layers-800.webp', width: 800 },
    { src: '/images/fabric-layers-1600.webp', width: 1600 },
  ],
  width: 1600,
  height: 900,
  alt: 'Cutaway of an architectural membrane: a woven polyester core with three coating layers fanned out above it and three below',
  layerY: [20.2, 30.4, 39.6, 49.8, 60.3, 69.3, 79.4],
  source: 'Supplied by client, 19 Dec 2026 (origin unverified)',
} as const;

// /fabric hero: the cream knit the roll unrolls as. Supplied by the client on
// 19 Dec 2026 (origin unverified). 1200x1640 WebP.
export const rollFabric = {
  file: '/images/texture-roll-fabric.webp',
  width: 1200,
  height: 1640,
  source: 'Supplied by client, 19 Dec 2026 (origin unverified)',
} as const;
