// The compass: a ring, four short points behind and four long points in front,
// each split into a light and a dark half. Same drawing as app/icon.svg.
export const COMPASS_BOX = "85 57 922 940";
const POINTS: [fill: string, points: string][] = [
  ["#F5A26B", "756,336 612,428 546,546"],
  ["#C25A1C", "756,336 665,480 546,546"],
  ["#C25A1C", "336,336 480,428 546,546"],
  ["#F5A26B", "336,336 428,480 546,546"],
  ["#F5A26B", "756,756 665,612 546,546"],
  ["#C25A1C", "756,756 612,665 546,546"],
  ["#C25A1C", "336,756 428,612 546,546"],
  ["#F5A26B", "336,756 480,665 546,546"],
  ["#F5A26B", "546,66 471,471 546,546"],
  ["#A9460E", "546,66 621,471 546,546"],
  ["#E67A34", "988,546 621,471 546,546"],
  ["#A9460E", "988,546 621,620 546,546"],
  ["#E67A34", "546,988 621,620 546,546"],
  ["#A9460E", "546,988 471,620 546,546"],
  ["#A9460E", "105,546 471,471 546,546"],
  ["#E67A34", "105,546 471,620 546,546"],
];

export function CompassShapes() {
  return (
    <>
      <circle cx="546" cy="546" r="326" fill="none" stroke="#E67A34" strokeWidth="50" />
      {POINTS.map(([fill, points]) => <polygon key={points} points={points} fill={fill} />)}
      <circle cx="546" cy="546" r="56" fill="#A9460E" />
      <circle cx="546" cy="546" r="32" fill="#F5A26B" />
    </>
  );
}

export function Logo() {
  return (
    <svg className="logo" viewBox={COMPASS_BOX} role="img" aria-label="Frem">
      <CompassShapes />
    </svg>
  );
}
