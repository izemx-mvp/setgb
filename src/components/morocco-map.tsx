// Simplified outline, as [longitude, latitude] pairs, clockwise from Tangier.
const OUTLINE: [number, number][] = [
  [-5.92, 35.79],
  [-5.35, 35.9],
  [-5.25, 35.55],
  [-4.7, 35.22],
  [-3.93, 35.25],
  [-3.3, 35.2],
  [-2.95, 35.43],
  [-2.8, 35.13],
  [-2.2, 35.09],
  [-1.8, 34.75],
  [-1.73, 34.3],
  [-1.65, 33.6],
  [-1.4, 33.1],
  [-1.2, 32.4],
  [-1.25, 32.1],
  [-2.4, 32.15],
  [-2.95, 31.85],
  [-3.65, 31.4],
  [-3.65, 30.95],
  [-4.85, 30.5],
  [-5.3, 29.9],
  [-6.4, 29.6],
  [-7.35, 29.4],
  [-8.67, 28.72],
  [-8.67, 27.67],
  [-8.67, 26],
  [-12, 26],
  [-12, 23.45],
  [-13.05, 23],
  [-13, 21.33],
  [-16.95, 21.33],
  [-17.08, 20.85],
  [-17, 21.7],
  [-16.45, 22.4],
  [-16.15, 23.1],
  [-15.8, 23.75],
  [-15.1, 24.6],
  [-14.75, 25.5],
  [-14.45, 26.15],
  [-13.6, 26.75],
  [-13.2, 27.6],
  [-12.9, 27.95],
  [-11.5, 28.35],
  [-11.05, 28.8],
  [-10.2, 29.4],
  [-9.7, 30],
  [-9.62, 30.4],
  [-9.88, 30.65],
  [-9.77, 31.5],
  [-9.25, 32.3],
  [-8.5, 33.25],
  [-7.6, 33.62],
  [-6.85, 34.05],
  [-6.3, 34.85],
  [-6.1, 35.3],
];

const REGION: [number, number][] = [
  [-5.95, 34.1],
  [-5.45, 34.45],
  [-4.9, 34.75],
  [-4.3, 34.8],
  [-3.75, 34.55],
  [-3.45, 34],
  [-3.6, 33.3],
  [-3.55, 32.8],
  [-4.3, 32.65],
  [-4.9, 33],
  [-5.45, 33.2],
  [-5.9, 33.55],
];

const SCALE = 32;
const round = (value: number) => Math.round(value * 10) / 10;
const project = ([lon, lat]: [number, number]): [number, number] => [
  round((lon + 17.9) * SCALE * 0.87),
  round((36.4 - lat) * SCALE),
];
const toPath = (points: [number, number][]) =>
  `M${points.map((point) => project(point).join(" ")).join("L")}Z`;

const [fesX, fesY] = project([-5, 34.03]);

export function MoroccoMap() {
  return (
    <svg
      className="morocco-map"
      viewBox="0 0 490 510"
      role="img"
      aria-labelledby="map-title map-desc"
    >
      <title id="map-title">Zone d'intervention de S.E.T.G.B MAROC</title>
      <desc id="map-desc">
        Carte stylisée du Maroc : Fès est repérée et la région Fès-Meknès mise en évidence.
      </desc>
      <path className="map-country" d={toPath(OUTLINE)} />
      <path className="map-region" d={toPath(REGION)} />
      <g className="map-marker">
        <path d={`M${fesX} ${fesY}H190`} />
        <circle className="map-halo" cx={fesX} cy={fesY} r="13" />
        <circle cx={fesX} cy={fesY} r="5" />
        <text x="180" y={fesY + 7} textAnchor="end">
          Fès
        </text>
      </g>
    </svg>
  );
}
