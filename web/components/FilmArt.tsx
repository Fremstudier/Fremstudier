// Hand-drawn style animated scenes for the films, as inline SVG. Every
// element is a flat shape in the site's palette; motion is CSS (film.css),
// so it is cheap, crisp at any size and switched off for reduced motion.

import type { CSSProperties } from "react";
import { C, d } from "./filmKit";
import { BARE_ART, NIGHT_ART, SUBJECT_ART } from "./FilmMotifs";

/** School id; the seven pilot schools have their own landmark, the rest get a small town. */
export type CityKey = string;
export type Visual = "city" | "motif" | "timeline" | "careers" | "people" | "plane" | "weather" | "sport" | "limit" | "finish"
  | "diploma" | "boost" | "quota" | "rank" | "lock" | "calendar";
export type Tone = "sand" | "tint" | "dark" | "green" | "night";

/* ---------- shared scenery ---------- */

function Clouds({ dark = false }: { dark?: boolean }) {
  const fill = dark ? "rgba(255,255,255,0.08)" : "#FFFFFF";
  return (
    <g className="fa-clouds">
      {[[180, 150, 1], [760, 110, 0.8], [1260, 190, 1.1]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <g className="fa-cloud" style={{ ["--s" as string]: `${28 + i * 9}s` }}>
            <ellipse cx="0" cy="0" rx="90" ry="30" fill={fill} />
            <ellipse cx="-40" cy="-18" rx="44" ry="30" fill={fill} />
            <ellipse cx="34" cy="-24" rx="52" ry="36" fill={fill} />
          </g>
        </g>
      ))}
    </g>
  );
}

function Hills({ back = C.soft, front = C.mint }: { back?: string; front?: string }) {
  return (
    <g>
      <path className="fa-rise" style={d(0)} d="M0 760 C 260 650 520 700 760 660 S 1240 600 1600 690 L1600 900 L0 900Z" fill={back} />
      <path className="fa-rise" style={d(2)} d="M0 820 C 300 740 640 800 920 760 S 1380 730 1600 790 L1600 900 L0 900Z" fill={front} />
    </g>
  );
}

function Sun({ x = 1320, y = 210, r = 70, color = C.ochre }) {
  return (
    <g className="fa-sun" transform={`translate(${x} ${y})`}>
      <g className="fa-rays">
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x="-4" y={-r - 46} width="8" height="26" rx="4" fill={color} transform={`rotate(${i * 30})`} />
        ))}
      </g>
      <circle r={r} fill={color} />
    </g>
  );
}

function Rain() {
  return (
    <g className="fa-rain">
      {Array.from({ length: 34 }, (_, i) => (
        <line key={i} x1={(i * 47) % 1600} y1={-40 - (i * 83) % 500} x2={(i * 47) % 1600 - 10} y2={-10 - (i * 83) % 500}
          stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="4" strokeLinecap="round" style={{ ["--r" as string]: `${0.9 + (i % 5) * 0.12}s`, ["--o" as string]: `${(i % 7) * 0.13}s` }} />
      ))}
    </g>
  );
}

function Stars() {
  return (
    <g>
      {Array.from({ length: 40 }, (_, i) => (
        <circle key={i} className="fa-star" cx={(i * 173) % 1600} cy={40 + (i * 97) % 420} r={i % 3 === 0 ? 3.5 : 2}
          fill="#FFFFFF" style={{ ["--o" as string]: `${(i % 9) * 0.3}s` }} />
      ))}
    </g>
  );
}

function Aurora() {
  return (
    <g className="fa-aurora">
      <path d="M0 260 C 300 160 520 330 800 230 S 1300 140 1600 250" stroke="#6FD39F" strokeWidth="60" strokeLinecap="round" fill="none" opacity="0.55" />
      <path d="M0 330 C 260 250 600 380 880 300 S 1340 230 1600 320" stroke="#BFC894" strokeWidth="36" strokeLinecap="round" fill="none" opacity="0.4" />
    </g>
  );
}

/* ---------- city landmarks ---------- */

function Oslo() {
  return (
    <g className="fa-rise" style={d(3)}>
      <polygon points="880,780 1120,600 1460,620 1540,780" fill={C.white} stroke={C.deep} strokeWidth="6" strokeLinejoin="round" />
      <polygon points="1120,600 1200,520 1260,520 1240,610" fill={C.cream} stroke={C.deep} strokeWidth="6" strokeLinejoin="round" />
      <rect x="1130" y="640" width="200" height="140" fill="#2A4A3C" />
      {[0, 1, 2, 3].map((i) => <rect key={i} className="fa-window" style={d(i)} x={1145 + i * 46} y="660" width="30" height="100" fill={C.mint} opacity="0.85" />)}
      <g className="fa-water">
        {[810, 840, 870].map((y, i) => <path key={y} d={`M${820 + i * 20} ${y} q 40 -14 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0`} stroke={C.white} strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.8" />)}
      </g>
    </g>
  );
}

function Trondheim() {
  return (
    <g className="fa-rise" style={d(3)}>
      <rect x="1000" y="560" width="420" height="220" fill={C.cream} stroke={C.deep} strokeWidth="6" />
      <polygon points="1000,560 1210,470 1420,560" fill="#5C7F6C" stroke={C.deep} strokeWidth="6" strokeLinejoin="round" />
      <rect x="1160" y="400" width="100" height="160" fill={C.cream} stroke={C.deep} strokeWidth="6" />
      <polygon points="1150,400 1210,250 1270,400" fill="#5C7F6C" stroke={C.deep} strokeWidth="6" strokeLinejoin="round" />
      <circle cx="1210" cy="640" r="46" fill={C.ochre} stroke={C.deep} strokeWidth="6" />
      <g className="fa-spin-slow" style={{ transformOrigin: "1210px 640px" }}>
        {[0, 45, 90, 135].map((a) => <line key={a} x1="1210" y1="598" x2="1210" y2="682" stroke={C.deep} strokeWidth="4" transform={`rotate(${a} 1210 640)`} />)}
      </g>
      {[1040, 1100, 1320, 1380].map((x, i) => <path key={x} className="fa-window" style={d(i)} d={`M${x} 760 v-80 a20 20 0 0 1 40 0 v80z`} fill={C.mint} />)}
    </g>
  );
}

function Bergen() {
  const colors = [C.ochre, C.brick, C.cream, "#A8432E", C.white, "#E6C35C"];
  return (
    <g>
      <path className="fa-rise" style={d(1)} d="M760 780 L1000 420 L1160 560 L1320 380 L1600 700 L1600 780Z" fill="#5C7F6C" />
      {colors.map((c, i) => (
        <g key={i} className="fa-pop" style={d(3 + i)}>
          <rect x={900 + i * 105} y="600" width="96" height="180" fill={c} stroke={C.deep} strokeWidth="6" />
          <polygon points={`${900 + i * 105},600 ${948 + i * 105},530 ${996 + i * 105},600`} fill={c} stroke={C.deep} strokeWidth="6" strokeLinejoin="round" />
          <rect className="fa-window" style={d(i)} x={930 + i * 105} y="640" width="34" height="40" fill={C.deep} opacity="0.75" />
        </g>
      ))}
    </g>
  );
}

function Tromso() {
  return (
    <g>
      <path className="fa-rise" style={d(1)} d="M700 780 L940 500 L1100 640 L1300 420 L1600 720 L1600 780Z" fill="#2C4A3C" />
      <path d="M1300 420 L1360 480 L1240 480Z" fill={C.white} opacity="0.9" />
      <g className="fa-rise" style={d(3)}>
        {[0, 1, 2, 3, 4].map((i) => (
          <polygon key={i} points={`${1040 + i * 26},780 ${1200},${520 + i * 34} ${1360 - i * 26},780`} fill={i % 2 ? "#FBE8D3" : C.white} stroke={C.deep} strokeWidth="5" strokeLinejoin="round" />
        ))}
        <line x1="1200" y1="520" x2="1200" y2="470" stroke={C.white} strokeWidth="6" />
        <line x1="1180" y1="490" x2="1220" y2="490" stroke={C.white} strokeWidth="6" />
      </g>
    </g>
  );
}

function LosAngeles() {
  return (
    <g>
      <Sun x={1250} y={330} r={130} color={C.ochre} />
      {[[1000, 1], [1150, 1.25], [1420, 0.95]].map(([x, s], i) => (
        <g key={i} transform={`translate(${x} 780) scale(${s}) translate(${-x} -780)`}>
        <g className="fa-sway" style={{ ...d(i), transformOrigin: `${x}px 780px` } as CSSProperties}>
          <path d={`M${x} 780 C ${x - 10} 680 ${x + 20} 580 ${x + 10} 480`} stroke="#7A5A3C" strokeWidth="18" fill="none" strokeLinecap="round" />
          {[-60, -20, 20, 60, 100, 150].map((a) => (
            <path key={a} d={`M${x + 10} 480 q 70 -30 120 20`} stroke={C.leaf} strokeWidth="22" fill="none" strokeLinecap="round" transform={`rotate(${a} ${x + 10} 480)`} />
          ))}
        </g>
        </g>
      ))}
    </g>
  );
}

function Austin() {
  return (
    <g>
      <g className="fa-rise" style={d(3)}>
        <rect x="960" y="620" width="520" height="160" fill={C.cream} stroke={C.deep} strokeWidth="6" />
        <rect x="1140" y="520" width="160" height="100" fill={C.cream} stroke={C.deep} strokeWidth="6" />
        <path d="M1130 520 A 90 90 0 0 1 1310 520Z" fill={C.ochre} stroke={C.deep} strokeWidth="6" />
        <rect x="1210" y="380" width="20" height="60" fill={C.deep} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} className="fa-window" style={d(i)} x={990 + i * 68} y="660" width="30" height="80" fill={C.deep} opacity="0.7" />)}
      </g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className="fa-note" style={{ ...d(i * 4), ["--x" as string]: `${(i % 2 ? 1 : -1) * 40}px` } as CSSProperties}>
          <circle cx={900 + i * 160} cy="520" r="18" fill={C.deep} />
          <rect x={914 + i * 160} y="440" width="7" height="80" fill={C.deep} />
          <path d={`M${918 + i * 160} 440 q 34 10 30 40`} stroke={C.deep} strokeWidth="7" fill="none" />
        </g>
      ))}
    </g>
  );
}

function Seattle() {
  return (
    <g>
      <path className="fa-rise" style={d(1)} d="M640 780 L980 380 L1100 470 L1180 420 L1500 780Z" fill="#DDE7E1" />
      <path d="M980 380 L1040 450 L920 450Z" fill={C.white} />
      <g className="fa-rise" style={d(3)}>
        <path d="M1300 780 L1340 470 L1360 470 L1400 780" fill="none" stroke={C.deep} strokeWidth="10" />
        <ellipse cx="1350" cy="450" rx="110" ry="26" fill={C.cream} stroke={C.deep} strokeWidth="6" />
        <rect x="1300" y="420" width="100" height="22" fill={C.ochre} stroke={C.deep} strokeWidth="5" />
        <line x1="1350" y1="420" x2="1350" y2="300" stroke={C.deep} strokeWidth="8" />
      </g>
    </g>
  );
}

function Town() {
  const colors = [C.cream, C.ochre, C.white, C.brick, C.cream];
  return (
    <g>
      <path className="fa-rise" style={d(1)} d="M760 780 L980 520 L1120 640 L1300 470 L1600 720 L1600 780Z" fill="#5C7F6C" />
      {colors.map((c, i) => (
        <g key={i} className="fa-pop" style={d(3 + i)}>
          <rect x={960 + i * 110} y={640 - (i % 2) * 30} width="90" height={140 + (i % 2) * 30} fill={c} stroke={C.deep} strokeWidth="6" />
          <polygon points={`${950 + i * 110},${640 - (i % 2) * 30} ${1005 + i * 110},${580 - (i % 2) * 30} ${1060 + i * 110},${640 - (i % 2) * 30}`} fill={C.brick} stroke={C.deep} strokeWidth="6" strokeLinejoin="round" />
          <rect className="fa-window" style={d(i)} x={990 + i * 110} y={680 - (i % 2) * 30} width="30" height="36" fill={C.deep} opacity="0.75" />
        </g>
      ))}
    </g>
  );
}

const LANDMARK: Record<string, () => React.JSX.Element> = { uio: Oslo, ntnu: Trondheim, uib: Bergen, uit: Tromso, ucla: LosAngeles, utexas: Austin, uw: Seattle };
const WEATHER: Partial<Record<CityKey, "rain" | "aurora" | "sun">> = { uib: "rain", uw: "rain", uit: "aurora", ucla: "sun", utexas: "sun" };

/* ---------- field motifs ---------- */

function Psychology() {
  return (
    <g transform="translate(1180 470)">
      <path className="fa-draw" d="M-120 200 C -170 100 -190 -20 -120 -110 C -40 -210 120 -200 170 -90 C 200 -20 190 40 160 70 L 190 130 L 150 140 L 150 200" fill={C.cream} stroke={C.deep} strokeWidth="8" strokeLinejoin="round" />
      {[[-40, -70, 46], [40, -90, 40], [90, -30, 34], [-10, -10, 40], [-80, -10, 30]].map(([x, y, r], i) => (
        <circle key={i} className="fa-pulse" style={d(i * 2)} cx={x} cy={y} r={r} fill={i % 2 ? C.mint : C.soft} stroke={C.deep} strokeWidth="5" />
      ))}
      {[[-200, -180], [220, -160], [240, 40], [-230, 30], [0, -260]].map(([x, y], i) => (
        <circle key={`s${i}`} className="fa-spark" style={d(i * 3)} cx={x} cy={y} r="12" fill={C.ochre} />
      ))}
    </g>
  );
}

function Tech() {
  const nodes = [[860, 240], [980, 160], [1500, 200], [1540, 420], [880, 520], [1450, 640]];
  return (
    <g>
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <line className="fa-draw" style={d(i)} x1="1190" y1="440" x2={x} y2={y} stroke={C.leaf} strokeWidth="4" strokeDasharray="6 10" />
          <circle className="fa-pop" style={d(i + 3)} cx={x} cy={y} r="18" fill={C.mint} stroke={C.deep} strokeWidth="5" />
        </g>
      ))}
      <g className="fa-rise" style={d(1)}>
        <rect x="1010" y="300" width="360" height="240" rx="16" fill={C.deep} />
        <rect x="1030" y="320" width="320" height="200" rx="8" fill="#0F2219" />
        <path d="M960 560 h460 l-30 30 h-400z" fill={C.cream} stroke={C.deep} strokeWidth="6" />
        {[[0, 180], [1, 240], [2, 140], [3, 260], [4, 200]].map(([i, w]) => (
          <rect key={i} className="fa-type" style={d(i * 4)} x={1050 + (i % 2) * 24} y={340 + i * 34} width={w} height="14" rx="7" fill={i % 2 ? C.mint : C.ochre} />
        ))}
      </g>
    </g>
  );
}

function Health() {
  return (
    <g>
      <path className="fa-beat" d="M1200 620 C 980 470 1010 300 1120 300 C 1170 300 1195 340 1200 370 C 1205 340 1230 300 1280 300 C 1390 300 1420 470 1200 620Z" fill={C.brick} stroke={C.deep} strokeWidth="8" strokeLinejoin="round" />
      <path className="fa-ecg" d="M760 700 H 980 L 1010 640 L 1050 760 L 1090 600 L 1120 700 H 1560" stroke={C.deep} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Law() {
  return (
    <g>
      <rect x="1190" y="300" width="20" height="420" fill={C.deep} />
      <rect x="1100" y="710" width="200" height="30" rx="8" fill={C.deep} />
      <g className="fa-tilt" style={{ transformOrigin: "1200px 310px" }}>
        <rect x="960" y="296" width="480" height="18" rx="9" fill={C.ochre} stroke={C.deep} strokeWidth="5" />
        {[980, 1420].map((x) => (
          <g key={x}>
            <line x1={x} y1="305" x2={x - 60} y2="470" stroke={C.deep} strokeWidth="4" />
            <line x1={x} y1="305" x2={x + 60} y2="470" stroke={C.deep} strokeWidth="4" />
            <path d={`M${x - 80} 470 h160 a80 40 0 0 1 -160 0z`} fill={C.cream} stroke={C.deep} strokeWidth="5" />
          </g>
        ))}
      </g>
    </g>
  );
}

function Economics() {
  const bars = [140, 220, 180, 300, 380];
  return (
    <g>
      <line x1="900" y1="740" x2="1540" y2="740" stroke={C.deep} strokeWidth="8" strokeLinecap="round" />
      {bars.map((h, i) => (
        <rect key={i} className="fa-bar" style={{ ...d(i * 2), transformOrigin: `${960 + i * 120}px 740px` } as CSSProperties} x={930 + i * 120} y={740 - h} width="80" height={h} rx="10" fill={i % 2 ? C.mint : C.leaf} stroke={C.deep} strokeWidth="5" />
      ))}
      <path className="fa-draw" style={d(8)} d="M960 560 L1080 480 L1200 520 L1320 400 L1440 320" stroke={C.ochre} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Gear() {
  const teeth = (r: number, n: number) => Array.from({ length: n }, (_, i) => <rect key={i} x={-14} y={-r - 26} width="28" height="36" rx="6" fill="inherit" transform={`rotate(${(360 / n) * i})`} />);
  return (
    <g>
      <g transform="translate(1120 470)"><g className="fa-spin-slow" fill={C.ochre} stroke={C.deep} strokeWidth="5">{teeth(110, 10)}<circle r="112" /><circle r="36" fill={C.cream} /></g></g>
      <g transform="translate(1340 330)"><g className="fa-spin-rev" fill={C.mint} stroke={C.deep} strokeWidth="5">{teeth(70, 8)}<circle r="72" /><circle r="24" fill={C.cream} /></g></g>
      <path className="fa-draw" d="M880 760 L 1560 760 M940 760 Q 1220 560 1500 760" stroke={C.deep} strokeWidth="10" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Teach() {
  return (
    <g>
      <rect className="fa-rise" x="900" y="250" width="560" height="340" rx="14" fill="#2C4A3C" stroke={C.deep} strokeWidth="10" />
      <path className="fa-draw" style={d(3)} d="M960 330 h220 M960 390 h320 M960 450 h180" stroke={C.white} strokeWidth="10" strokeLinecap="round" />
      <path className="fa-draw" style={d(6)} d="M1300 500 a50 50 0 1 1 1 0" stroke={C.ochre} strokeWidth="8" fill="none" />
      {[0, 1, 2].map((i) => (
        <rect key={i} className="fa-pop" style={d(4 + i * 2)} x={960 + i * 150} y={650 - i * 20} width="120" height={110 + i * 20} rx="6" fill={[C.brick, C.ochre, C.mint][i]} stroke={C.deep} strokeWidth="5" />
      ))}
    </g>
  );
}

function Languages() {
  const bubbles = [[980, 300, "Hei"], [1300, 260, "Hello"], [1120, 470, "Hola"], [1400, 520, "Ciao"]] as const;
  return (
    <g>
      {bubbles.map(([x, y, w], i) => (
        <g key={w} className="fa-pop" style={d(2 + i * 3)}>
          <g className="fa-float" style={d(i * 4)}>
            <rect x={x - 110} y={y - 60} width="220" height="110" rx="40" fill={i % 2 ? C.mint : C.cream} stroke={C.deep} strokeWidth="6" />
            <path d={`M${x - 30} ${y + 48} l-24 40 l60 -40z`} fill={i % 2 ? C.mint : C.cream} stroke={C.deep} strokeWidth="6" strokeLinejoin="round" />
            <text x={x} y={y + 16} textAnchor="middle" fontSize="46" fontWeight="600" fill={C.deep} fontFamily="var(--f-text)">{w}</text>
          </g>
        </g>
      ))}
    </g>
  );
}

function History() {
  return (
    <g className="fa-rise" style={d(1)}>
      <polygon points="920,380 1200,260 1480,380" fill={C.cream} stroke={C.deep} strokeWidth="8" strokeLinejoin="round" />
      <rect x="930" y="380" width="540" height="34" fill={C.cream} stroke={C.deep} strokeWidth="8" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} className="fa-pop" style={d(3 + i)} x={960 + i * 110} y="414" width="44" height="300" fill={C.white} stroke={C.deep} strokeWidth="6" />
      ))}
      <rect x="910" y="714" width="580" height="40" fill={C.cream} stroke={C.deep} strokeWidth="8" />
    </g>
  );
}

function Science() {
  return (
    <g transform="translate(1200 480)">
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <ellipse className="fa-draw" rx="230" ry="80" fill="none" stroke={C.deep} strokeWidth="7" />
          <g className="fa-orbit" style={{ ["--s" as string]: `${3 + a / 60}s` } as CSSProperties}><circle cx="230" cy="0" r="18" fill={C.ochre} stroke={C.deep} strokeWidth="4" /></g>
        </g>
      ))}
      <circle className="fa-pulse" r="48" fill={C.brick} stroke={C.deep} strokeWidth="6" />
    </g>
  );
}

function Art() {
  return (
    <g>
      <path className="fa-rise" d="M1000 640 C 860 560 880 330 1100 300 C 1330 270 1480 380 1440 520 C 1410 610 1300 560 1260 620 C 1220 690 1120 720 1000 640Z" fill={C.cream} stroke={C.deep} strokeWidth="8" />
      {[[1060, 400, C.brick], [1180, 360, C.ochre], [1300, 410, C.leaf], [1340, 500, "#2C4A3C"], [1060, 520, C.mint]].map(([x, y, c], i) => (
        <circle key={i} className="fa-pop" style={d(3 + i * 2)} cx={x as number} cy={y as number} r="38" fill={c as string} stroke={C.deep} strokeWidth="5" />
      ))}
      <g className="fa-tilt" style={{ transformOrigin: "1450px 700px" }}>
        <rect x="1440" y="420" width="22" height="300" rx="10" fill="#7A5A3C" transform="rotate(25 1450 570)" />
        <path d="M1380 410 q 30 -60 60 0 z" fill={C.brick} transform="rotate(25 1450 570)" />
      </g>
    </g>
  );
}

function Media() {
  return (
    <g>
      <g className="fa-rise" style={d(1)}>
        <rect x="960" y="380" width="380" height="240" rx="28" fill="#2C4A3C" stroke={C.deep} strokeWidth="8" />
        <circle cx="1150" cy="500" r="86" fill={C.cream} stroke={C.deep} strokeWidth="8" />
        <circle className="fa-pulse" cx="1150" cy="500" r="46" fill={C.leaf} />
        <rect x="1000" y="340" width="90" height="40" rx="10" fill={C.ochre} stroke={C.deep} strokeWidth="6" />
        <polygon points="1340,440 1460,380 1460,620 1340,560" fill="#2C4A3C" stroke={C.deep} strokeWidth="8" strokeLinejoin="round" />
      </g>
      <circle className="fa-window" cx="1290" cy="420" r="12" fill={C.brick} />
    </g>
  );
}

function Nature() {
  return (
    <g>
      <path className="fa-water" d="M840 700 q 60 -24 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0" stroke={C.leaf} strokeWidth="10" fill="none" strokeLinecap="round" />
      <g className="fa-swim">
        <path d="M1000 600 q 90 -70 180 0 q -90 70 -180 0z" fill={C.ochre} stroke={C.deep} strokeWidth="6" />
        <polygon points="1180,600 1240,560 1240,640" fill={C.ochre} stroke={C.deep} strokeWidth="6" strokeLinejoin="round" />
        <circle cx="1040" cy="590" r="8" fill={C.deep} />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className="fa-sway" style={{ ...d(i), transformOrigin: `${1320 + i * 50}px 760px` } as CSSProperties}>
          <line x1={1320 + i * 50} y1="760" x2={1320 + i * 50} y2="420" stroke={C.leaf} strokeWidth="8" />
          <ellipse cx={1320 + i * 50} cy="410" rx="18" ry="46" fill={C.ochre} stroke={C.deep} strokeWidth="5" />
        </g>
      ))}
    </g>
  );
}

function Travel() {
  return (
    <g>
      <g className="fa-rise" style={d(1)}>
        <rect x="1000" y="400" width="320" height="320" rx="34" fill={C.brick} stroke={C.deep} strokeWidth="8" />
        <path d="M1110 400 v-60 h100 v60" stroke={C.deep} strokeWidth="14" fill="none" />
        <rect x="1000" y="520" width="320" height="30" fill={C.ochre} />
        <circle cx="1060" cy="740" r="18" fill={C.deep} /><circle cx="1260" cy="740" r="18" fill={C.deep} />
      </g>
      <Sun x={1420} y={280} r={70} />
    </g>
  );
}

const MOTIF: Record<string, () => React.JSX.Element> = {
  "Samfunn og psykologi": Psychology, "IT og informatikk": Tech, "Teknologi og ingeniør": Gear, "Helse og sosial": Health,
  "Jus og politi": Law, "Økonomi og ledelse": Economics, "Lærer og lektor": Teach, "Pedagogikk": Teach,
  "Språk og litteratur": Languages, "Historie og religion": History, "Matte og naturfag": Science, "Kunst og musikk": Art,
  "Idrett og friluftsliv": SportArt, "Media og journalistikk": Media, "Landbruk og fiskeri": Nature, "Reiseliv": Travel, "Annet": Careers,
};

/* ---------- story beats ---------- */

function Timeline({ years }: { years: number }) {
  const n = Math.min(Math.max(years, 2), 6);
  const x0 = 860, x1 = 1520, step = (x1 - x0) / (n - 1);
  return (
    <g>
      <line className="fa-draw" x1={x0} y1="560" x2={x1} y2="560" stroke={C.deep} strokeWidth="10" strokeLinecap="round" />
      {Array.from({ length: n }, (_, i) => (
        <g key={i} className="fa-pop" style={d(3 + i * 3)}>
          <circle cx={x0 + i * step} cy="560" r="30" fill={i === n - 1 ? C.ochre : C.mint} stroke={C.deep} strokeWidth="6" />
          <text x={x0 + i * step} y="640" textAnchor="middle" fontSize="34" fontWeight="600" fill={C.deep} fontFamily="var(--f-text)">År {i + 1}</text>
        </g>
      ))}
      <g className="fa-hop" style={{ ["--to" as string]: `${x1 - x0}px` } as CSSProperties}>
        <polygon points={`${x0 - 50},470 ${x0},445 ${x0 + 50},470 ${x0},495`} fill={C.deep} />
        <line x1={x0 + 40} y1="472" x2={x0 + 40} y2="510" stroke={C.ochre} strokeWidth="6" />
      </g>
    </g>
  );
}

function Careers() {
  return (
    <g>
      {[[1000, 420, 0], [1240, 330, 1], [1460, 470, 2]].map(([x, y, k]) => (
        <g key={k} className="fa-pop" style={d(2 + k * 3)}>
          <g className="fa-float" style={d(k * 5)}>
            <circle cx={x} cy={y} r="96" fill={k === 1 ? C.mint : C.tint} stroke={C.white} strokeWidth="8" />
            {k === 0 && (<><rect x={x - 46} y={y - 20} width="92" height="62" rx="10" fill={C.deep} /><path d={`M${x - 20} ${y - 20} v-14 h40 v14`} stroke={C.deep} strokeWidth="8" fill="none" /></>)}
            {k === 1 && <polygon points={`${x},${y - 52} ${x + 15},${y - 16} ${x + 52},${y - 14} ${x + 22},${y + 10} ${x + 32},${y + 48} ${x},${y + 26} ${x - 32},${y + 48} ${x - 22},${y + 10} ${x - 52},${y - 14} ${x - 15},${y - 16}`} fill={C.ochre} stroke={C.deep} strokeWidth="5" strokeLinejoin="round" />}
            {k === 2 && (<><rect x={x - 50} y={y - 36} width="100" height="62" rx="16" fill={C.deep} /><path d={`M${x - 20} ${y + 24} l-16 26 l36 -26z`} fill={C.deep} /></>)}
          </g>
        </g>
      ))}
    </g>
  );
}

function People() {
  return (
    <g>
      {Array.from({ length: 48 }, (_, i) => {
        const x = 880 + (i % 12) * 56, y = 330 + Math.floor(i / 12) * 110;
        return (
          <g key={i} className="fa-person" style={{ ["--d" as string]: `${i * 40}ms` } as CSSProperties}>
            <circle cx={x} cy={y} r="16" fill={i % 5 === 0 ? C.ochre : C.deep} />
            <path d={`M${x - 20} ${y + 64} v-22 a20 20 0 0 1 40 0 v22z`} fill={i % 5 === 0 ? C.ochre : C.deep} />
          </g>
        );
      })}
    </g>
  );
}

function Plane() {
  const path = "M780 760 C 980 480 1180 760 1300 520 S 1480 300 1520 260";
  return (
    <g>
      <path className="fa-draw" d={path} stroke={C.deep} strokeWidth="6" strokeDasharray="14 16" fill="none" strokeLinecap="round" />
      <g className="fa-rise" style={d(4)}>
        <rect x="1440" y="170" width="150" height="110" rx="8" fill={C.cream} stroke={C.deep} strokeWidth="6" />
        <path d="M1440 178 l75 56 l75 -56" stroke={C.deep} strokeWidth="6" fill="none" strokeLinejoin="round" />
      </g>
      <g className="fa-fly" style={{ offsetPath: `path("${path}")` } as CSSProperties}>
        <polygon points="-44,-18 46,0 -44,18 -26,0" fill={C.white} stroke={C.deep} strokeWidth="5" strokeLinejoin="round" />
      </g>
    </g>
  );
}

function SportArt() {
  return (
    <g>
      <rect className="fa-rise" style={d(1)} x="860" y="560" width="680" height="220" rx="110" fill="none" stroke={C.white} strokeWidth="14" />
      <line className="fa-draw" style={d(2)} x1="1200" y1="560" x2="1200" y2="780" stroke={C.white} strokeWidth="10" />
      <g className="fa-ball">
        <circle cx="1200" cy="420" r="60" fill={C.ochre} stroke={C.deep} strokeWidth="6" />
        <path d="M1140 420 h120 M1200 360 v120 M1158 378 q42 42 0 84 M1242 378 q-42 42 0 84" stroke={C.deep} strokeWidth="5" fill="none" />
      </g>
    </g>
  );
}

/** The cut-off as a mountain: the higher the limit, the higher the climb. */
function Limit({ amount }: { amount: number }) {
  const top = 720 - (amount / 100) * 540;
  const path = `M860 780 L1020 ${(780 + top) / 2 + 30} L1100 ${(780 + top) / 2 + 60} L1230 ${top}`;
  return (
    <g>
      <path className="fa-rise" style={d(1)} d={`M760 900 L1230 ${top - 30} L1660 900Z`} fill={C.mint} />
      <path className="fa-rise" style={d(2)} d={`M1230 ${top - 30} L1160 ${top + 60} L1215 ${top + 40} L1250 ${top + 80} L1290 ${top + 50} Z`} fill={C.white} />
      <path className="fa-draw" style={d(3)} d={path} stroke={C.deep} strokeWidth="6" strokeDasharray="14 16" fill="none" strokeLinecap="round" />
      <g className="fa-pop" style={d(16)}>
        <line x1="1230" y1={top - 30} x2="1230" y2={top - 130} stroke={C.deep} strokeWidth="8" strokeLinecap="round" />
        <path className="fa-sway" d={`M1234 ${top - 130} l90 26 l-90 26z`} fill={C.ochre} style={{ transformOrigin: `1234px ${top - 104}px` }} />
      </g>
      <g className="fa-fly" style={{ offsetPath: `path("${path}")`, offsetRotate: "0deg" } as CSSProperties}>
        <circle cy="-46" r="16" fill={C.brick} />
        <path d="M-16 0 v-26 a16 16 0 0 1 32 0 v26z" fill={C.brick} />
      </g>
    </g>
  );
}

/** Share who finished, as a ring that closes to that share. */
function Finish({ amount }: { amount: number }) {
  const len = 2 * Math.PI * 210;
  return (
    <g transform="translate(1180 450) rotate(-90)">
      <circle r="210" fill="none" stroke={C.soft} strokeWidth="46" />
      <circle className="fa-ring" r="210" fill="none" stroke={C.leaf} strokeWidth="46" strokeLinecap="round" strokeDasharray={len} style={{ ["--from" as string]: len, ["--to" as string]: len * (1 - amount / 100) } as CSSProperties} />
      <g transform="rotate(90)">
        <path className="fa-draw" style={d(8)} d="M-70 6 l50 52 l96 -112" fill="none" stroke={C.ochre} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
}

/* ---------- admissions film ---------- */

const T = { fontFamily: "var(--f-display)", fontWeight: 700 } as const;

/** A diploma whose grades pop in, then become points. */
function Diploma() {
  const grades = ["5", "4", "5", "6", "4", "5"];
  return (
    <g>
      <g className="fa-rise" style={d(0)}>
        <g transform="rotate(-6 1200 470)">
          <rect x="940" y="180" width="540" height="600" rx="18" fill={C.cream} />
          <rect x="1010" y="250" width="260" height="22" rx="11" fill={C.sand} />
          <rect x="1010" y="292" width="180" height="16" rx="8" fill={C.soft} />
          {grades.map((g, i) => (
            <g key={i}>
              <rect x="1000" y={360 + i * 58} width="260" height="14" rx="7" fill={C.soft} />
              <text className="fa-pop" style={d(5 + i * 2)} x="1380" y={378 + i * 58} textAnchor="middle" fontSize="44" fill={C.deep} {...T}>{g}</text>
            </g>
          ))}
          <g className="fa-pop" style={d(20)}>
            <circle cx="1380" cy="260" r="58" fill={C.brick} />
            <circle cx="1380" cy="260" r="46" fill="none" stroke={C.cream} strokeWidth="5" strokeDasharray="8 8" />
          </g>
        </g>
      </g>
    </g>
  );
}

/** Extra points stack up like coins, never higher than 4. */
function Boost() {
  const coins = ["+1", "+1", "+0,5", "+0,5", "+0,5", "+0,5"];
  return (
    <g>
      <line className="fa-draw" x1="980" y1="800" x2="1480" y2="800" stroke={C.deep} strokeWidth="8" strokeLinecap="round" />
      {coins.map((c, i) => {
        const h = c === "+1" ? 84 : 52;
        const y = 800 - coins.slice(0, i + 1).reduce((a, x) => a + (x === "+1" ? 84 : 52) + 8, 0);
        return (
          <g key={i} className="fa-drop-in" style={d(2 + i * 3)}>
            <rect x="1110" y={y} width="240" height={h} rx={h / 2} fill={i % 2 ? C.ochre : C.cream} stroke={C.deep} strokeWidth="6" />
            <text x="1230" y={y + h / 2 + 15} textAnchor="middle" fontSize="40" fill={C.deep} {...T}>{c}</text>
          </g>
        );
      })}
      <g className="fa-pop" style={d(22)}>
        <line x1="1050" y1="358" x2="1410" y2="358" stroke={C.white} strokeWidth="6" strokeDasharray="16 12" />
        <text x="1230" y="320" textAnchor="middle" fontSize="40" fill={C.white} {...T}>maks 4</text>
      </g>
    </g>
  );
}

/** Everyone in one crowd, then half the seats set aside for a first diploma. */
function Quota() {
  return (
    <g>
      {[0, 1].map((side) => (
        <g key={side}>
          <rect className="fa-rise" style={d(side * 2)} x={860 + side * 370} y="250" width="330" height="520" rx="28" fill={side ? C.cream : C.deep} opacity={side ? 0.7 : 0.9} />
          <text className="fa-pop" style={d(4 + side * 2)} x={1025 + side * 370} y="320" textAnchor="middle" fontSize="34" fill={side ? C.deep : C.cream} {...T}>{side ? "Ordinær" : "Førstegang"}</text>
          {Array.from({ length: 12 }, (_, i) => {
            const x = 925 + side * 370 + (i % 4) * 66, y = 400 + Math.floor(i / 4) * 120;
            const col = side ? C.deep : C.ochre;
            return (
              <g key={i} className="fa-person" style={{ ["--d" as string]: `${300 + side * 500 + i * 45}ms` } as CSSProperties}>
                <circle cx={x} cy={y} r="18" fill={col} />
                <path d={`M${x - 22} ${y + 70} v-24 a22 22 0 0 1 44 0 v24z`} fill={col} />
              </g>
            );
          })}
        </g>
      ))}
      <text className="fa-pop" style={d(14)} x="1210" y="230" textAnchor="middle" fontSize="36" fill={C.deep} {...T}>50 % · 50 %</text>
    </g>
  );
}

/** Applicants sorted by points; the line falls where the seats run out. */
function Rank() {
  const pts = [62, 59, 57, 55, 54, 52, 51, 50, 48, 46, 44, 41, 38];
  const seats = 8;
  const base = 800, k = 8.2;
  const cut = base - (pts[seats - 1] - 20) * k;
  return (
    <g>
      {pts.map((p, i) => {
        const h = (p - 20) * k, x = 860 + i * 54;
        const ok = i < seats;
        return (
          <rect key={i} className="fa-bar" style={{ ...d(i), transformBox: "fill-box", transformOrigin: "bottom" } as CSSProperties}
            x={x} y={base - h} width="40" height={h} rx="8" fill={ok ? C.ochre : "rgba(255,255,255,0.28)"} />
        );
      })}
      <line className="fa-draw" style={d(16)} x1="830" y1={cut} x2="1580" y2={cut} stroke={C.white} strokeWidth="6" strokeDasharray="18 12" />
      <g className="fa-pop" style={d(22)}>
        <rect x="1300" y={cut - 92} width="250" height="70" rx="35" fill={C.white} />
        <text x="1425" y={cut - 44} textAnchor="middle" fontSize="34" fill={C.deep} {...T}>Grensen: 50</text>
      </g>
    </g>
  );
}

/** A padlock that only opens once the requirement is met. */
function Lock() {
  return (
    <g>
      <g className="fa-pop" style={d(0)}>
        <path className="fa-unlock" d="M1100 420 v-90 a110 110 0 0 1 220 0 v90" fill="none" stroke={C.cream} strokeWidth="44" strokeLinecap="round" />
        <rect x="1040" y="400" width="340" height="300" rx="40" fill={C.ochre} />
        <circle cx="1210" cy="525" r="30" fill={C.deep} />
        <rect x="1196" y="535" width="28" height="80" rx="12" fill={C.deep} />
      </g>
      {[["R1", 860, 300], ["Norsk", 1440, 250], ["Matte", 1460, 640]].map(([t, x, y], i) => (
        <g key={t as string} className="fa-pop" style={d(8 + i * 3)}>
          <g className="fa-float" style={d(i * 4)}>
            <rect x={(x as number) - 90} y={(y as number) - 40} width="180" height="80" rx="40" fill="rgba(255,255,255,0.14)" stroke={C.cream} strokeWidth="4" />
            <text x={x as number} y={(y as number) + 13} textAnchor="middle" fontSize="36" fill={C.cream} {...T}>{t}</text>
          </g>
        </g>
      ))}
    </g>
  );
}

/** Four calendar pages, one for each date that matters. */
function Calendar() {
  const days = [["15", "apr"], ["1", "jul"], ["20", "jul"], ["24", "jul"]];
  return (
    <g>
      {days.map(([n, m], i) => {
        const x = 880 + (i % 2) * 330, y = 200 + Math.floor(i / 2) * 330;
        return (
          <g key={n + m} className="fa-pop" style={d(3 + i * 4)}>
            <g transform={`rotate(${[-4, 3, 2, -3][i]} ${x + 140} ${y + 140})`}>
              <rect x={x} y={y} width="280" height="290" rx="26" fill={C.cream} stroke={C.deep} strokeWidth="6" />
              <path d={`M${x} ${y + 26} a26 26 0 0 1 26 -26 h228 a26 26 0 0 1 26 26 v50 h-280z`} fill={i === 0 ? C.brick : C.leaf} />
              <text x={x + 140} y={y + 58} textAnchor="middle" fontSize="34" fill={C.cream} {...T}>{m}</text>
              <text x={x + 140} y={y + 220} textAnchor="middle" fontSize="120" fill={C.deep} {...T}>{n}</text>
            </g>
          </g>
        );
      })}
    </g>
  );
}

/* ---------- scene assembly ---------- */

export type ArtProps = { visual: Visual; city: CityKey; field?: string; years?: number; subject?: string; amount?: number; tone?: Tone };

export function sceneTone(visual: Visual, city: CityKey, subject?: string): Tone {
  if (visual === "motif" && subject && NIGHT_ART.has(subject)) return "night";
  if ((visual === "weather" || visual === "city") && WEATHER[city] === "aurora") return "night";
  if (visual === "careers" || visual === "sport") return "dark";
  if (visual === "people") return "green";
  if (visual === "motif" || visual === "timeline") return "tint";
  return "sand";
}

export function FilmArt({ visual, city, field, years = 3, subject, amount = 50, tone: toneIn }: ArtProps) {
  const Landmark = LANDMARK[city] ?? Town;
  const tone = toneIn ?? sceneTone(visual, city, subject);
  const Drawn = visual === "motif" && subject ? SUBJECT_ART[subject] : undefined;
  const dark = tone === "dark" || tone === "night";
  return (
    <svg className="fa" viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      {tone === "night" && <Stars />}
      {(visual === "city" || visual === "weather") && WEATHER[city] === "aurora" && <Aurora />}
      {!dark && visual !== "people" && <Clouds />}
      {(visual === "city" || visual === "plane") && WEATHER[city] === "sun" && city !== "ucla" && <Sun />}
      {(visual === "city" || visual === "weather") && (
        <>
          <Hills back={tone === "night" ? "#1C3A2C" : C.soft} front={tone === "night" ? "#24493A" : C.mint} />
          <Landmark />
          {WEATHER[city] === "rain" && <Rain />}
        </>
      )}
      {Drawn && (<>{!BARE_ART.has(subject!) && !NIGHT_ART.has(subject!) && <Hills />}<Drawn /></>)}
      {visual === "motif" && !Drawn && field && MOTIF[field] && (<><Hills />{MOTIF[field]()}</>)}
      {visual === "motif" && !Drawn && (!field || !MOTIF[field]) && (<><Hills /><Careers /></>)}
      {visual === "timeline" && (<><Hills /><Timeline years={years} /></>)}
      {visual === "careers" && <Careers />}
      {visual === "people" && <People />}
      {visual === "plane" && (<><Hills /><Plane /></>)}
      {visual === "sport" && <SportArt />}
      {visual === "limit" && <Limit amount={amount} />}
      {visual === "finish" && <Finish amount={amount} />}
      {visual === "diploma" && <Diploma />}
      {visual === "boost" && <Boost />}
      {visual === "quota" && <Quota />}
      {visual === "rank" && <Rank />}
      {visual === "lock" && <Lock />}
      {visual === "calendar" && <Calendar />}
    </svg>
  );
}
