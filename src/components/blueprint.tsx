export function BlueprintMotif({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 640 440" fill="none">
      <path d="M22 358C119 267 212 202 311 204c89 2 154 67 246 141" />
      <path d="M21 319C121 226 218 162 310 165c89 3 151 66 242 140" />
      <path d="M20 281C121 189 216 122 309 127c87 4 149 64 239 138" />
      <path d="M21 243C119 151 213 85 307 89c88 4 149 64 237 138" />
      <path d="M22 205C121 111 214 47 308 51c87 4 148 63 235 136" />
      <path d="M25 168C127 74 217 11 310 14c88 3 148 62 234 135" />
      <path d="M369 10C461 83 517 156 565 250c26 51 46 107 64 174" />
      <path d="M403 11C490 83 545 157 591 250c21 43 38 87 50 130" />
    </svg>
  );
}

export function EngineeringSketch() {
  return (
    <svg className="engineering-sketch" viewBox="0 0 640 520" role="img" aria-labelledby="sketch-title sketch-desc">
      <title id="sketch-title">Schéma technique d'un ouvrage</title>
      <desc id="sketch-desc">Illustration en traits de plan montrant une structure de bâtiment et ses lignes de cote.</desc>
      <defs>
        <pattern id="sketch-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" className="sketch-grid-line" />
        </pattern>
      </defs>
      <rect x="26" y="22" width="588" height="470" rx="8" fill="url(#sketch-grid)" />
      <g className="sketch-lines" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M124 404V199l141-97 211 81v221H124Z" />
        <path d="m124 199 214 77 138-93M338 276v128M124 274l214 76 211-81M265 102v218M476 183v221" />
        <path d="m124 199 214 77 211-89M124 404l214-54 211 54M190 218v170M408 174v222" />
        <path d="M160 235v94m31-83v94m38-79v94m47-78v94m39-75v94m39-82v82m41-96v96m40-112v113" strokeDasharray="4 8" />
        <path d="M124 434h352M95 199v205M494 172v258M118 444l12-10m-12 10 12 10m350-10-12-10m12 10-12 10" />
        <path d="M91 195h10m-10 213h10M487 168h14m-14 266h14" />
        <path d="M69 114c64-56 127-96 192-96 55 0 94 32 136 68m-328 72c65-60 131-101 193-101 56 0 96 33 137 70m-329 73c66-62 132-104 194-104 57 0 97 33 138 70" opacity=".55" />
      </g>
      <g className="sketch-labels" fontFamily="Inter, sans-serif" fontSize="12">
        <text x="254" y="463">ÉLÉVATION — AXE A / 01</text>
        <text x="46" y="305" transform="rotate(-90 46 305)">COUPE DE PRINCIPE</text>
        <text x="501" y="293" transform="rotate(90 501 293)">STRUCTURE</text>
        <circle cx="338" cy="276" r="5" />
        <circle cx="124" cy="199" r="5" />
      </g>
    </svg>
  );
}
