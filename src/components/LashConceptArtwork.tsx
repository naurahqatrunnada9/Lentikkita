import type { ConceptVariant } from "../data/products";

interface LashConceptArtworkProps {
  variant: ConceptVariant;
  code: string;
  label?: string;
}

const FIBER_SPECS: Record<
  ConceptVariant,
  { subtitle: string; heights: number[]; curveBias: number }
> = {
  wispy: {
    subtitle: "Ilustrasi Konsep · Ujung Berjarak",
    heights: [16, 30, 18, 36, 20, 42, 22, 40, 19, 34, 21, 28, 17],
    curveBias: 0,
  },
  doll: {
    subtitle: "Ilustrasi Konsep · Fokus Tengah",
    heights: [14, 19, 25, 32, 39, 44, 46, 44, 39, 32, 25, 19, 14],
    curveBias: 0,
  },
  cat: {
    subtitle: "Ilustrasi Konsep · Ekstensi Luar",
    heights: [13, 16, 19, 22, 26, 30, 34, 38, 42, 46, 49, 45, 37],
    curveBias: 1,
  },
};

function renderSingleLash(
  variant: ConceptVariant,
  centerX: number,
  baseY: number,
  mirror: boolean
) {
  const spec = FIBER_SPECS[variant];
  const halfSpan = 72;
  const dir = mirror ? -1 : 1;

  const bandPath = `M ${centerX - halfSpan} ${baseY - 4} Q ${centerX} ${
    baseY + 26
  } ${centerX + halfSpan} ${baseY - 4}`;

  const strands: React.ReactNode[] = [];
  const count = spec.heights.length;

  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const localT = mirror ? 1 - t : t;
    const x0 = centerX + (localT - 0.5) * (halfSpan * 1.9);
    const arcY = baseY + 22 * (1 - Math.pow((localT - 0.5) * 2, 2)) - 4;
    const h = spec.heights[i];
    const fanAngle = (t - 0.5) * 0.92 + (spec.curveBias ? t * 0.28 : 0);

    // Primary strand
    const x1 = x0 + Math.sin(fanAngle) * h * dir;
    const y1 = arcY + Math.cos(fanAngle) * h * 0.92;
    const cx = x0 + Math.sin(fanAngle) * h * 0.42 * dir;
    const cy = arcY + h * 0.58;

    strands.push(
      <path
        key={`p-${i}`}
        d={`M ${x0.toFixed(1)} ${arcY.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(
          1
        )} ${x1.toFixed(1)} ${y1.toFixed(1)}`}
        stroke="#29252A"
        strokeWidth={variant === "wispy" && i % 2 === 1 ? 1.35 : 0.95}
        strokeLinecap="round"
        opacity={0.92}
      />
    );

    // Fine paired micro-strand for tactile artisan realism
    const xOffset = (mirror ? -1 : 1) * 2.4;
    const angle2 = fanAngle + 0.14;
    const h2 = h * 0.8;
    const x2 = x0 + xOffset + Math.sin(angle2) * h2 * dir;
    const y2 = arcY + Math.cos(angle2) * h2 * 0.9;
    strands.push(
      <path
        key={`s-${i}`}
        d={`M ${(x0 + xOffset).toFixed(1)} ${arcY.toFixed(1)} Q ${(
          x0 +
          xOffset +
          Math.sin(angle2) * h2 * 0.45 * dir
        ).toFixed(1)} ${(arcY + h2 * 0.55).toFixed(1)} ${x2.toFixed(
          1
        )} ${y2.toFixed(1)}`}
        stroke="#382333"
        strokeWidth={0.65}
        strokeLinecap="round"
        opacity={0.55}
      />
    );

    // Subtle wispy spike cluster
    if (variant === "wispy" && i % 2 === 1) {
      strands.push(
        <path
          key={`w-${i}`}
          d={`M ${(x0 - 1.2).toFixed(1)} ${arcY.toFixed(1)} L ${x1.toFixed(
            1
          )} ${y1.toFixed(1)} M ${(x0 + 1.2).toFixed(1)} ${arcY.toFixed(
            1
          )} L ${x1.toFixed(1)} ${y1.toFixed(1)}`}
          stroke="#29252A"
          strokeWidth={0.75}
          strokeLinecap="round"
          opacity={0.75}
        />
      );
    }
  }

  return (
    <g>
      {strands}
      <path
        d={bandPath}
        stroke="#29252A"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

export function LashConceptArtwork({
  variant,
  code,
  label,
}: LashConceptArtworkProps) {
  const bgTone =
    variant === "wispy"
      ? "bg-[#F3ECE6]"
      : variant === "doll"
      ? "bg-[#F6EDF0]"
      : "bg-[#EFEAE5]";

  const spec = FIBER_SPECS[variant];

  return (
    <div
      className={`relative w-full h-full ${bgTone} flex flex-col items-center justify-center overflow-hidden select-none`}
    >
      {/* Porcelain tray ring echo for visual continuity with macro product photography */}
      <svg
        viewBox="0 0 480 360"
        className="w-full h-full"
        role="img"
        aria-label={label ?? `Ilustrasi konsep model bulu mata ${variant}`}
      >
        <defs>
          <radialGradient id={`dish-${variant}`} cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#FDFBF8" />
            <stop offset="78%" stopColor="#F4ECE2" />
            <stop offset="100%" stopColor="#E4D9CE" />
          </radialGradient>
        </defs>

        <circle
          cx="240"
          cy="176"
          r="134"
          fill={`url(#dish-${variant})`}
          stroke="#E0D4C8"
          strokeWidth="1.5"
        />
        <circle
          cx="240"
          cy="176"
          r="118"
          fill="none"
          stroke="#DFD2C5"
          strokeWidth="0.75"
          strokeDasharray="2 5"
        />

        {/* Delicate lash pair */}
        {renderSingleLash(variant, 160, 152, true)}
        {renderSingleLash(variant, 320, 152, false)}

        {/* Quiet archival caption */}
        <text
          x="240"
          y="334"
          textAnchor="middle"
          fill="#665D63"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="0.06em"
        >
          {code} · {spec.subtitle}
        </text>
      </svg>
    </div>
  );
}
