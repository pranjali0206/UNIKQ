import { useId } from 'react';
import type { ArtKind } from '../../data/images';
import { cn } from '../../lib/cn';

/**
 * Placeholder visual used until a photo is supplied: a navy-to-sky gradient
 * panel with a white line drawing of the structure. Decorative geometry only;
 * the accessible name comes from the wrapping element (see Photo).
 */
const drawings: Record<ArtKind, string[]> = {
  cone: [
    'M200 240 V58',
    'M200 58 L186 78 M200 58 L214 78',
    'M186 79 C150 120 110 160 70 180',
    'M214 79 C250 120 290 160 330 180',
    'M192 81 C175 130 160 170 150 205',
    'M208 81 C225 130 240 170 250 205',
    'M70 180 Q120 178 150 205 Q200 190 250 205 Q280 178 330 180',
    'M70 240 V180 M330 240 V180 M150 240 V205 M250 240 V205',
    'M70 180 L40 240 M330 180 L360 240 M150 205 L125 240 M250 205 L275 240',
  ],
  parking: [
    'M40 128 Q90 95 140 122 Q190 150 240 118 Q290 86 360 116',
    'M40 146 Q90 118 140 142 Q190 168 240 138 Q290 108 360 136',
    'M40 128 V146 M360 116 V136',
    'M90 240 V112 M190 240 V140 M290 240 V104',
    'M90 150 L120 128 M190 175 L220 150 M290 140 L320 118',
    'M62 230 h56 a6 6 0 0 0 6 -6 v-6 a6 6 0 0 0 -6 -6 h-10 l-8 -10 h-24 l-8 10 h-6 a6 6 0 0 0 -6 6 v6 a6 6 0 0 0 6 6 Z',
    'M162 230 h56 a6 6 0 0 0 6 -6 v-6 a6 6 0 0 0 -6 -6 h-10 l-8 -10 h-24 l-8 10 h-6 a6 6 0 0 0 -6 6 v6 a6 6 0 0 0 6 6 Z',
    'M262 230 h56 a6 6 0 0 0 6 -6 v-6 a6 6 0 0 0 -6 -6 h-10 l-8 -10 h-24 l-8 10 h-6 a6 6 0 0 0 -6 6 v6 a6 6 0 0 0 6 6 Z',
    'M30 240 H370',
  ],
  entrance: [
    'M40 240 V60 H220 V240',
    'M110 240 V170 H160 V240',
    'M60 90 H100 V130 H60 Z M160 90 H200 V130 H160 Z',
    'M220 120 Q290 108 345 148',
    'M220 152 Q290 150 345 158',
    'M345 148 V158',
    'M220 136 Q285 128 345 153',
    'M220 92 L340 150',
    'M335 158 V240',
    'M20 240 H380',
  ],
  pergola: [
    'M60 240 V110 M340 240 V110 M110 205 V90 M290 205 V90',
    'M60 110 H340 M110 90 H290 M60 110 L110 90 M340 110 L290 90',
    'M68 106 Q200 124 332 106',
    'M77 102 Q200 118 323 102',
    'M86 98 Q200 112 314 98',
    'M96 94 Q200 106 304 94',
    'M150 240 h100 M160 240 v-22 h80 v22',
    'M30 240 H370',
  ],
  umbrella: [
    'M200 240 V70',
    'M80 140 Q110 152 140 146 Q170 158 200 150 Q230 158 260 146 Q290 152 320 140',
    'M200 70 L80 140 M200 70 L140 146 M200 70 L200 150 M200 70 L260 146 M200 70 L320 140',
    'M178 240 H222',
    'M118 232 a22 6 0 1 0 44 0 a22 6 0 1 0 -44 0 M238 232 a22 6 0 1 0 44 0 a22 6 0 1 0 -44 0',
    'M30 240 H370',
  ],
  pool: [
    'M95 238 L305 238 L278 196 L122 196 Z',
    'M120 218 q20 -6 40 0 t40 0 t40 0 t40 0',
    'M70 92 Q140 140 200 168 Q260 140 330 92',
    'M70 92 Q140 100 200 108 Q260 100 330 92',
    'M70 92 Q200 128 330 92',
    'M200 108 Q206 140 200 168',
    'M70 92 V240 M330 92 V240',
    'M70 92 L40 240 M330 92 L360 240',
    'M30 240 H370',
  ],
  amphitheater: [
    'M40 240 Q200 10 360 240',
    'M52 222 Q200 0 348 222',
    'M80 176 Q200 128 320 176',
    'M120 104 L118 158 M160 78 L160 144 M200 70 L200 140 M240 78 L240 144 M280 104 L282 158',
    'M70 240 Q200 214 330 240',
    'M96 228 Q200 204 304 228',
    'M122 216 Q200 194 278 216',
    'M150 240 a50 10 0 0 0 100 0',
  ],
  retractable: [
    'M40 104 L360 96 M60 164 L360 160',
    'M50 240 V104 M350 240 V97 M70 240 V164',
    'M80 104 L86 164 M92 103 L98 164 M104 103 L110 164 M116 103 L122 164',
    'M80 104 Q86 112 92 103 Q98 112 104 103 Q110 112 116 103',
    'M150 102 Q250 116 350 98',
    'M150 162 Q250 176 350 161',
    'M150 102 L150 162 M250 109 L250 170',
    'M30 240 H370',
  ],
  walkway: [
    'M70 240 V150 Q200 70 330 150 V240',
    'M102 214 V146 Q200 86 298 146 V214',
    'M128 194 V142 Q200 98 272 142 V194',
    'M148 178 V139 Q200 107 252 139 V178',
    'M163 166 V137 Q200 114 237 137 V166',
    'M200 110 L200 92',
    'M70 240 L200 150 M330 240 L200 150',
    'M30 240 H370',
  ],
};

export default function CanopyArt({ kind, className }: { kind: ArtKind; className?: string }) {
  const gridId = `art-grid-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[radial-gradient(120%_90%_at_85%_0%,rgb(0_204_255/0.55),transparent_60%),linear-gradient(160deg,var(--color-sky-deep)_0%,var(--color-navy-2)_55%,var(--color-navy)_100%)]',
        className,
      )}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0 H0 V20" fill="none" stroke="white" strokeOpacity="0.06" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#${gridId})`} />
        <g
          fill="none"
          stroke="white"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.9"
        >
          {drawings[kind].map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      </svg>
    </div>
  );
}
