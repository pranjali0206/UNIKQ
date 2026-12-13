// Image manifest. Every visual slot on the page is listed here.
//
// Status: the client supplied four banner images (see heroBanners). Two of them
// also show a product (entrance canopy, outdoor umbrellas) and are used for
// those cards. Every other slot renders its drawn fallback: a navy/sky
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
  | 'walkway';

export type ImageEntry = {
  file: string; // '' = not supplied yet; the drawn fallback is shown
  alt: string;
  width: number;
  height: number;
  source: string; // page URL of the photo on Unsplash or Pexels
  photographer: string;
  placeholder: boolean;
  art: ArtKind; // drawing used while `file` is empty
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
    alt: 'A crane truck and crew handling the steel masts of a large tent roof on site',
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
} satisfies Record<string, ImageEntry>;

export type ImageKey = keyof typeof images;

// Hero banners. Supplied by the client on 13 Dec 2026 (files in their Downloads
// folder); origin and licence NOT verified. Two (latticeRoof, entrance) are only
// 736px wide. See README "Hero banners" before going live.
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

export const heroBanners: BannerEntry[] = [
  // First banner (shown on load, and preloaded in index.html): the plaza,
  // at the client's request.
  {
    id: 'plaza',
    files: [
      { src: '/images/banner-plaza-800.webp', width: 800 },
      { src: '/images/banner-plaza-1600.webp', width: 1600 },
    ],
    width: 1600,
    height: 900,
    alt: 'Plaza of lit, funnel-shaped fabric canopies on white columns at dusk',
    quote: 'Shade that turns open ground into a place to stay.',
    source: 'Supplied by client: "Twilight Plaza with Glowing Canopies.png" (origin unverified)',
    photographer: 'Unknown',
    placeholder: true,
  },
  {
    id: 'pavilion',
    files: [
      { src: '/images/banner-pavilion-800.webp', width: 800 },
      { src: '/images/banner-pavilion-1600.webp', width: 1600 },
    ],
    width: 1600,
    height: 900,
    alt: 'White tensile membrane pavilion around a glass hall, reflected in a pool at dusk',
    quote: 'Light by day. A lantern by night.',
    source: 'Supplied by client: "Twilight Butterfly Pavilion Reflection.png" (origin unverified)',
    photographer: 'Unknown',
    placeholder: true,
  },
  {
    id: 'latticeRoof',
    // 1472 is a 2x lanczos upscale with light sharpening of the 736px original.
    files: [
      { src: '/images/banner-lattice-roof-736.webp', width: 736 },
      { src: '/images/banner-lattice-roof-1472.webp', width: 1472 },
    ],
    width: 1472,
    height: 1290,
    alt: 'White membrane roof with a steel spire, carried on a curved timber lattice',
    quote: 'One continuous surface, held in shape by tension.',
    source:
      'Supplied by client: saved from an Alibaba product listing (origin unverified; shows a well-known museum not built by UNIKQ)',
    photographer: 'Unknown',
    placeholder: true,
  },
  {
    id: 'entrance',
    // 1472 is a 2x lanczos upscale with light sharpening of the 736px original.
    files: [
      { src: '/images/banner-entrance-736.webp', width: 736 },
      { src: '/images/banner-entrance-1472.webp', width: 1472 },
    ],
    width: 1472,
    height: 1472,
    alt: 'White tensile canopy over a building entrance at dusk, seen from above',
    quote: 'A wide roof on a few slim columns.',
    source:
      'Supplied by client: "21 Construction Types And Methods To Consider.jpg" (origin unverified)',
    photographer: 'Unknown',
    placeholder: true,
  },
];
