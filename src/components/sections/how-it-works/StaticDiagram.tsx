import { howItWorks } from '../../../data/site';
import type { SceneState } from '../../../three/types';

const SKY = 'var(--color-sky)';
const LINE = 'rgb(255 255 255 / 0.85)';

const down = (x: number, y: number) =>
  `M${x} ${y} v34 M${x - 7} ${y + 26} L${x} ${y + 36} L${x + 7} ${y + 26}`;
const up = (x: number, y: number) =>
  `M${x} ${y} v-34 M${x - 7} ${y - 26} L${x} ${y - 36} L${x + 7} ${y - 26}`;
const right = (x: number, y: number) =>
  `M${x} ${y} h40 M${x + 32} ${y - 7} L${x + 42} ${y} L${x + 32} ${y + 7}`;

function Tag({ x, y, text, to }: { x: number; y: number; text: string; to: [number, number] }) {
  const w = text.length * 7.1 + 26;
  return (
    <g>
      <path d={`M${x} ${y} L${to[0]} ${to[1]}`} stroke={SKY} strokeWidth="1.2" />
      <circle cx={to[0]} cy={to[1]} r="3.5" fill={SKY} />
      <rect
        x={x - w / 2}
        y={y - 14}
        width={w}
        height={28}
        rx={14}
        fill="#0b2545"
        stroke={SKY}
        strokeOpacity="0.7"
      />
      <text x={x} y={y + 4.5} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">
        {text}
      </text>
    </g>
  );
}

/**
 * Detailed static elevation of the conical canopy with the same labels as the
 * 3D model. Shown under reduced motion, without WebGL, and while the 3D code loads.
 */
export default function StaticDiagram({ state }: { state: SceneState }) {
  const L = howItWorks.labels;
  const path = state.loadPath ? SKY : LINE;
  const windArrows = Math.round(state.wind * 3);

  return (
    <svg
      viewBox="0 0 640 460"
      role="img"
      aria-label={howItWorks.staticDescription}
      className="h-full w-full font-sans"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Ground with hatching */}
      <path d="M30 400 H610" stroke={LINE} strokeWidth="1.5" />
      <g stroke="rgb(255 255 255 / 0.25)">
        {Array.from({ length: 29 }, (_, i) => (
          <path key={i} d={`M${40 + i * 20} 402 l-12 12`} />
        ))}
      </g>

      {/* Membrane: back edge, faces, meridians and scalloped front edge */}
      <path
        d="M100 270 Q170 235 220 238 Q320 215 420 238 Q470 235 540 270"
        stroke="rgb(255 255 255 / 0.4)"
        strokeDasharray="5 6"
      />
      <path
        d="M298 112 C260 170 180 230 100 270 Q170 280 210 315 Q320 288 430 315 Q470 280 540 270 C460 230 380 170 342 112 Z"
        fill="rgb(255 255 255 / 0.1)"
      />
      <g stroke={path} strokeWidth="1.6">
        <path d="M298 112 C260 170 180 230 100 270" />
        <path d="M342 112 C380 170 460 230 540 270" />
        <path d="M306 114 C280 190 240 260 210 315" />
        <path d="M334 114 C360 190 400 260 430 315" />
      </g>
      <path
        d="M100 270 Q170 280 210 315 Q320 288 430 315 Q470 280 540 270"
        stroke={LINE}
        strokeWidth="1.6"
      />

      {/* Mast, high point ring and hangers */}
      <path d="M320 400 V80" stroke={path} strokeWidth="4" />
      <path d="M306 396 h28" stroke={LINE} strokeWidth="3" />
      <ellipse cx="320" cy="110" rx="22" ry="6" stroke={path} strokeWidth="2.5" />
      <path d="M320 80 L300 110 M320 80 L340 110" stroke={LINE} />

      {/* Posts and cables to ground anchors */}
      <g stroke={LINE} strokeWidth="2.5">
        <path d="M100 270 V400 M540 270 V400 M210 315 V400 M430 315 V400" />
      </g>
      <g stroke={path} strokeWidth="1.4">
        <path d="M100 270 L50 400 M540 270 L590 400 M210 315 L175 400 M430 315 L465 400" />
      </g>
      <g fill={LINE}>
        {[50, 175, 465, 590].map((x) => (
          <path key={x} d={`M${x - 8} 404 h16 l-8 -10 Z`} />
        ))}
      </g>

      {/* Loads */}
      {state.rain && (
        <g stroke={SKY} strokeWidth="2">
          {[200, 260, 320, 380, 440].map((x, i) => (
            <path key={x} d={down(x, 24 + (i % 2) * 14)} />
          ))}
        </g>
      )}
      {state.uplift && (
        <g stroke={SKY} strokeWidth="2">
          {[400, 450, 500].map((x) => (
            <path key={x} d={up(x, 372)} />
          ))}
        </g>
      )}
      {windArrows > 0 && (
        <g stroke={SKY} strokeWidth="2">
          {Array.from({ length: windArrows }, (_, i) => (
            <path key={i} d={right(24, 190 + i * 30)} />
          ))}
        </g>
      )}

      <Tag x={430} y={62} text={L.ring} to={[340, 108]} />
      <Tag x={150} y={176} text={L.membrane} to={[232, 222]} />
      <Tag x={200} y={440} text={L.mast} to={[318, 372]} />
      <Tag x={548} y={222} text={L.cables} to={[566, 336]} />
    </svg>
  );
}
