import type { ReactNode } from "react";

/*
 * Technical line drawings, one per domain, in the style of a plan (viewBox 240 × 140).
 * Classes: da-ink = main strokes, da-thin = construction/dimension lines,
 * da-accent = highlighted element, da-flow = animated on hover (water, current, sound),
 * da-fill = accent fill, da-label = small monospace annotations.
 */

const Label = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => (
  <text x={x} y={y} className="da-label">
    {children}
  </text>
);

const drawings: Record<string, ReactNode> = {
  "etudes-generales": (
    <>
      <path className="da-thin" d="M18 20 H222 M18 128 H222" />
      <path className="da-ink" d="M40 100 C40 60 120 40 170 55 S215 105 160 115 S40 130 40 100 Z" />
      <path className="da-ink" d="M65 98 C65 72 120 60 155 70 S185 100 150 106 S65 118 65 98 Z" />
      <path className="da-accent" d="M92 95 C92 82 120 76 140 82 S155 98 135 100 S92 106 92 95 Z" />
      <path className="da-thin" d="M118 78 V102 M106 90 H130" />
      <circle className="da-fill" cx="118" cy="90" r="3" />
      <path className="da-ink" d="M205 52 V22 M199 32 L205 20 L211 32" />
      <Label x={201} y={64}>
        N
      </Label>
      <Label x={22} y={40}>
        +412.50
      </Label>
      <Label x={150} y={40}>
        +418.00
      </Label>
    </>
  ),
  opc: (
    <>
      <path className="da-ink" d="M30 22 V120 H218" />
      <path className="da-thin" d="M70 22 V120 M110 22 V120 M150 22 V120 M190 22 V120" />
      <rect className="da-ink" x="38" y="32" width="58" height="10" rx="2" />
      <rect className="da-ink" x="78" y="50" width="56" height="10" rx="2" />
      <rect className="da-ink" x="112" y="68" width="46" height="10" rx="2" />
      <rect className="da-fill-soft" x="140" y="86" width="56" height="10" rx="2" />
      <path className="da-thin" d="M96 37 H102 V50 M134 55 H138 V68 M158 73 H162 V86" />
      <path className="da-accent" d="M203 102 L209 108 L203 114 L197 108 Z" />
      <path className="da-flow" d="M128 18 V124" />
      <Label x={34} y={134}>
        S01
      </Label>
      <Label x={114} y={134}>
        S04
      </Label>
      <Label x={190} y={134}>
        S07
      </Label>
    </>
  ),
  "ouvrages-d-art": (
    <>
      <path className="da-ink" d="M14 48 H226 M14 54 H226" />
      <path className="da-accent" d="M40 110 Q120 10 200 110" />
      <path
        className="da-ink"
        d="M60 54 V88 M80 54 V72.5 M100 54 V63 M140 54 V63 M160 54 V72.5 M180 54 V88"
      />
      <path className="da-ink" d="M14 110 H40 L52 124 M226 110 H200 L188 124" />
      <path
        className="da-flow"
        d="M54 124 Q64 120 74 124 T94 124 T114 124 T134 124 T154 124 T174 124 T186 124"
      />
      <path className="da-thin" d="M40 132 H200 M40 128 V136 M200 128 V136" />
      <Label x={108} y={30}>
        L = 48 m
      </Label>
    </>
  ),
  "beton-arme": (
    <>
      <rect className="da-ink" x="80" y="22" width="80" height="100" />
      <rect className="da-accent" x="88" y="30" width="64" height="84" rx="4" />
      <circle className="da-fill" cx="97" cy="104" r="5" />
      <circle className="da-fill" cx="113" cy="104" r="5" />
      <circle className="da-fill" cx="127" cy="104" r="5" />
      <circle className="da-fill" cx="143" cy="104" r="5" />
      <circle className="da-fill" cx="97" cy="40" r="4" />
      <circle className="da-fill" cx="143" cy="40" r="4" />
      <path className="da-thin" d="M62 22 V122 M58 22 H66 M58 122 H66 M80 132 H160 M80 128 V136 M160 128 V136" />
      <Label x={36} y={76}>
        h=60
      </Label>
      <Label x={108} y={18}>
        b=30
      </Label>
      <Label x={168} y={108}>
        4 HA16
      </Label>
      <Label x={168} y={44}>
        2 HA12
      </Label>
    </>
  ),
  amenagement: (
    <>
      <rect className="da-thin" x="20" y="18" width="200" height="106" />
      <path className="da-ink" d="M20 78 H220 M20 94 H220" />
      <path className="da-thin" d="M20 86 H220" strokeDasharray="6 6" />
      <rect className="da-ink" x="30" y="28" width="46" height="40" />
      <rect className="da-ink" x="86" y="28" width="46" height="40" />
      <rect className="da-accent" x="142" y="28" width="68" height="40" />
      <path className="da-thin" d="M150 60 C165 40 185 58 202 36" />
      {[134, 152, 170, 188, 206].map((x) => (
        <g key={x}>
          <circle className="da-ink" cx={x} cy="109" r="6" />
          <circle className="da-fill" cx={x} cy="109" r="1.5" />
        </g>
      ))}
      <path className="da-thin" d="M30 102 H110 M30 116 H110" />
      <Label x={36} y={112}>
        LOT 12 · 1 240 m²
      </Label>
    </>
  ),
  "charpente-metallique": (
    <>
      <path className="da-ink" d="M30 40 L120 20 L210 40 M30 70 H210" />
      <path
        className="da-accent"
        d="M30 70 L45 36.7 L60 70 L75 30 L90 70 L105 23.3 L120 70 L135 23.3 L150 70 L165 30 L180 70 L195 36.7 L210 70"
      />
      <path className="da-ink" d="M120 20 V70 M26 40 V120 M34 40 V120 M206 40 V120 M214 40 V120" />
      <path className="da-ink" d="M18 120 H42 M198 120 H222" />
      {[30, 60, 90, 120, 150, 180, 210].map((x) => (
        <circle key={x} className="da-fill" cx={x} cy="70" r="2.5" />
      ))}
      <path className="da-thin" d="M30 132 H210 M30 128 V136 M210 128 V136" />
      <Label x={100} y={130}>
        PORTÉE 18 m
      </Label>
    </>
  ),
  "expertise-technique": (
    <>
      <rect className="da-ink" x="24" y="20" width="132" height="102" />
      <path className="da-thin" d="M24 45 H156 M24 70 H156 M24 95 H156 M70 20 V45 M110 45 V70 M60 70 V95 M120 95 V122" />
      <path className="da-accent" d="M88 20 L96 38 L90 52 L102 66 L96 82 L108 98 L104 122" />
      <circle className="da-ink" cx="150" cy="72" r="30" />
      <path className="da-ink" d="M171 93 L204 124" strokeWidth="5" strokeLinecap="round" />
      <path className="da-accent" d="M140 56 L146 66 L142 76 L152 86" />
      <Label x={186} y={50}>
        e = 0,3 mm
      </Label>
    </>
  ),
  "hydraulique-urbaine": (
    <>
      <path className="da-ink" d="M12 40 H96 M134 40 H228" />
      <path className="da-thin" d="M12 48 H96 M134 48 H228" />
      <path className="da-ink" d="M92 40 H138" strokeWidth="4" />
      <path className="da-ink" d="M100 42 V108 H130 V42" />
      <path className="da-ink" d="M12 92 H100 M12 112 H100 M130 92 H228 M130 112 H228" />
      <path className="da-flow" d="M16 102 H96 M134 102 H224" />
      <rect className="da-ink" x="34" y="36" width="18" height="4" />
      <path className="da-thin" d="M43 40 V92" strokeDasharray="3 4" />
      <path className="da-thin" d="M150 128 L200 120" />
      <Label x={160} y={134}>
        i = 1 %
      </Label>
      <Label x={104} y={124}>
        R1
      </Label>
    </>
  ),
  conception: (
    <>
      <rect className="da-ink" x="24" y="22" width="126" height="98" />
      <path className="da-ink" d="M86 22 V72 M24 72 H150" />
      <path className="da-thin" d="M86 72 A18 18 0 0 1 104 90 M24 98 H50" />
      <path className="da-thin" d="M120 72 V120" strokeDasharray="4 4" />
      <path className="da-ink" d="M196 18 L172 112 M196 18 L214 106" />
      <circle className="da-fill" cx="196" cy="18" r="4" />
      <path className="da-accent" d="M150 120 A62 62 0 0 1 222 92" strokeDasharray="5 5" />
      <Label x={36} y={52}>
        SÉJOUR
      </Label>
      <Label x={96} y={52}>
        CH.1
      </Label>
      <Label x={36} y={112}>
        CUISINE
      </Label>
    </>
  ),
  "fluides-du-batiment": (
    <>
      <path className="da-ink" d="M14 26 H226 M14 116 H226" strokeWidth="3" />
      <rect className="da-ink" x="26" y="40" width="150" height="16" />
      <path className="da-ink" d="M62 56 V72 M122 56 V72" />
      <rect className="da-accent" x="52" y="72" width="20" height="5" />
      <rect className="da-accent" x="112" y="72" width="20" height="5" />
      <path className="da-flow" d="M56 84 V100 M62 84 V104 M68 84 V100 M116 84 V100 M122 84 V104 M128 84 V100" />
      <path className="da-ink" d="M194 26 V116 M208 26 V116" />
      <path className="da-flow" d="M201 30 V112" />
      <circle className="da-ink" cx="186" cy="48" r="10" />
      <path className="da-thin" d="M186 38 V58 M176 48 H196" />
      <Label x={30} y={36}>
        CTA · 4 000 m³/h
      </Label>
    </>
  ),
  rehabilitation: (
    <>
      <rect className="da-ink" x="34" y="20" width="132" height="102" />
      <path className="da-ink" d="M52 122 V78 A18 18 0 0 1 88 78 V122 M112 122 V78 A18 18 0 0 1 148 78 V122" />
      <path className="da-ink" d="M52 40 H88 V58 H52 Z M112 40 H148 V58 H112 Z" />
      <path className="da-accent" d="M100 20 L94 34 L102 46 L96 62" />
      <path className="da-accent" d="M92 30 L101 27 M93 40 L103 38 M94 52 L103 54" />
      <path className="da-ink" d="M166 52 L214 122 M166 84 L198 122 M206 122 H222 M190 122 H204" />
      <path className="da-thin" d="M176 36 V122 M176 60 H192 M176 90 H192" />
      <Label x={180} y={32}>
        ÉTAIEMENT
      </Label>
    </>
  ),
  acoustique: (
    <>
      <path className="da-ink" d="M112 16 V124 M132 16 V124" />
      <path
        className="da-thin"
        d="M112 22 L132 30 L112 38 L132 46 L112 54 L132 62 L112 70 L132 78 L112 86 L132 94 L112 102 L132 110 L112 118"
      />
      <path className="da-ink" d="M30 58 H42 L58 44 V96 L42 82 H30 Z" />
      <path className="da-flow" d="M68 54 A18 18 0 0 1 68 86 M80 44 A32 32 0 0 1 80 96 M92 34 A46 46 0 0 1 92 106" />
      <path className="da-thin" d="M146 60 A12 12 0 0 1 146 80 M156 54 A20 20 0 0 1 156 86" />
      <Label x={168} y={74}>
        Rw 52 dB
      </Label>
    </>
  ),
  "voirie-reseaux": (
    <>
      <path className="da-ink" d="M14 46 H40 V52 L120 44 L200 52 V46 H226" />
      <path className="da-thin" d="M40 58 L120 50 L200 58 M40 68 H200 M40 80 H200" />
      <path className="da-thin" d="M14 52 V128 M226 52 V128" strokeDasharray="3 5" />
      <circle className="da-accent" cx="62" cy="104" r="8" />
      <circle className="da-ink" cx="120" cy="110" r="11" />
      <circle className="da-ink" cx="176" cy="100" r="6" />
      <path className="da-flow" d="M56 104 H68 M112 110 H128" />
      <Label x={52} y={126}>
        AEP
      </Label>
      <Label x={112} y={134}>
        EU
      </Label>
      <Label x={170} y={118}>
        EP
      </Label>
      <Label x={100} y={36}>
        2,5 %
      </Label>
    </>
  ),
  "aep-assainissement": (
    <>
      <path className="da-ink" d="M14 112 H226" />
      <path className="da-ink" d="M40 34 Q40 22 60 22 Q80 22 80 34 V52 H40 Z" />
      <path className="da-ink" d="M46 52 L40 112 M74 52 L80 112 M43 82 H77 M48 52 L76 82 M72 52 L44 82" />
      <path className="da-ink" d="M60 52 V104 H180 V90" />
      <path className="da-flow" d="M60 56 V100 H176" />
      <path className="da-ink" d="M160 90 V64 L180 50 L200 64 V90 Z" />
      <path className="da-thin" d="M14 124 H226" strokeDasharray="6 5" />
      <path className="da-accent" d="M200 124 H218" />
      <Label x={46} y={18}>
        R 500 m³
      </Label>
      <Label x={150} y={134}>
        → STEP
      </Label>
    </>
  ),
  "calcul-de-structures": (
    <>
      <path className="da-ink" d="M50 112 V46 H190 V112" strokeWidth="2.5" />
      <path className="da-ink" d="M42 124 L50 112 L58 124 Z M182 124 L190 112 L198 124 Z M36 124 H64 M176 124 H204" />
      <path className="da-thin" d="M50 24 H190" />
      <path
        className="da-accent"
        d="M60 24 V40 M80 24 V40 M100 24 V40 M120 24 V40 M140 24 V40 M160 24 V40 M180 24 V40"
      />
      <path className="da-accent" d="M56 36 L60 42 L64 36 M76 36 L80 42 L84 36 M96 36 L100 42 L104 36 M116 36 L120 42 L124 36 M136 36 L140 42 L144 36 M156 36 L160 42 L164 36 M176 36 L180 42 L184 36" />
      <path className="da-flow" d="M50 46 Q120 104 190 46" />
      <Label x={82} y={18}>
        q = 25 kN/m
      </Label>
      <Label x={104} y={96}>
        M max
      </Label>
    </>
  ),
  "courants-forts-faibles": (
    <>
      <rect className="da-ink" x="22" y="24" width="56" height="94" rx="3" />
      <path className="da-thin" d="M30 40 H70 M30 52 H70 M30 64 H70 M30 76 H70" />
      <path className="da-fill" d="M52 86 L44 102 H52 L48 114 L60 96 H52 L56 86 Z" />
      <path className="da-ink" d="M78 34 H224 M78 52 H224" />
      <path className="da-flow" d="M78 40 H220 M78 46 H220" />
      <path className="da-ink" d="M140 52 V92 M196 52 V84" />
      <circle className="da-ink" cx="140" cy="100" r="8" />
      <path className="da-thin" d="M136 98 V102 M144 98 V102" />
      <rect className="da-ink" x="186" y="84" width="20" height="16" rx="2" />
      <path className="da-thin" d="M190 92 H202 M190 96 H202" />
      <Label x={128} y={124}>
        PC 16A
      </Label>
      <Label x={182} y={116}>
        RJ45
      </Label>
    </>
  ),
};

/** Plan-style drawing for a domain; falls back to nothing when the slug is unknown. */
export function DomainArt({ slug, title }: { slug: string; title: string }) {
  const drawing = drawings[slug];
  if (!drawing) return null;
  return (
    <svg
      className="domain-art"
      viewBox="0 0 240 140"
      role="img"
      aria-label={`Schéma de principe : ${title}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawing}
    </svg>
  );
}

export const hasDomainArt = (slug: string) => slug in drawings;
