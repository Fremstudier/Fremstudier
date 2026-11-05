// One drawn scene per subject, so a film about ships shows a ship. Same rules as
// FilmArt: flat shapes in the site's palette, motion in film.css. The art sits in
// the right half of the 1600 × 900 stage; the words sit on the left.

import type { CSSProperties, JSX } from "react";
import { C, d } from "./filmKit";

const S = { stroke: C.deep, strokeWidth: 6, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const pivot = (x: number, y: number): CSSProperties => ({ transformOrigin: `${x}px ${y}px` });

function Ship() {
  return (
    <g>
      <circle className="fa-pop" cx="1450" cy="210" r="70" fill={C.ochre} />
      <path className="fa-water" d="M-120 660 q60 -30 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 V900 H-120Z" fill={C.mint} />
      <g className="fa-rock" style={pivot(1180, 680)}>
        <g className="fa-rise" style={d(1)}>
          {[0, 1, 2].map((i) => <circle key={i} className="fa-smoke" style={d(i * 9)} cx="1320" cy="330" r="26" fill={C.white} />)}
          <rect x="1285" y="350" width="74" height="110" fill={C.brick} {...S} />
          <rect x="1210" y="440" width="220" height="130" rx="10" fill={C.cream} {...S} />
          {[0, 1, 2, 3].map((i) => <rect key={i} className="fa-window" style={d(i * 3)} x={1232 + i * 46} y="470" width="30" height="34" rx="4" fill={C.ochre} />)}
          {[[900, 500, C.brick], [990, 500, C.ochre], [1080, 500, C.mint], [945, 440, C.leaf], [1035, 440, C.brick]].map(([x, y, c], i) => (
            <rect key={i} className="fa-pop" style={d(4 + i * 2)} x={x as number} y={y as number} width="86" height="60" fill={c as string} {...S} />
          ))}
          <path d="M840 560 H1500 L1420 700 H920Z" fill={C.deep} {...S} />
          <path d="M866 604 H1474" stroke={C.white} strokeWidth="10" />
        </g>
      </g>
      <path className="fa-water alt" d="M-180 720 q60 -30 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 V900 H-180Z" fill={C.leaf} />
    </g>
  );
}

function Fish() {
  const fish = (x: number, y: number, s: number, c: string, i: number) => (
    <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="fa-swim" style={d(i * 7)}>
        <path d="M-100 0 C -50 -56 50 -56 100 0 C 50 56 -50 56 -100 0Z" fill={c} {...S} />
        <path d="M92 0 L160 -46 L146 0 L160 46Z" fill={c} {...S} />
        <circle cx="-54" cy="-10" r="10" fill={C.white} /><circle cx="-54" cy="-10" r="4" fill={C.deep} />
      </g>
    </g>
  );
  return (
    <g>
      <rect width="1600" height="900" fill="#9FD8C8" opacity="0.5" />
      {[[1000, 900], [1280, 900], [1500, 900]].map(([x, y], i) => (
        <path key={i} className="fa-sway" style={{ ...d(i * 4), ...pivot(x, y) }} d={`M${x} ${y} q-50 -100 0 -200 t0 -190`} fill="none" stroke={C.leaf} strokeWidth="26" strokeLinecap="round" />
      ))}
      {fish(1000, 300, 1.1, C.ochre, 0)}{fish(1340, 470, 1.5, C.brick, 1)}{fish(980, 620, 0.9, C.cream, 2)}
      {Array.from({ length: 7 }, (_, i) => (
        <circle key={i} className="fa-bubble" style={d(i * 6)} cx={880 + i * 100} cy="860" r={8 + (i % 3) * 7} fill="none" stroke={C.white} strokeWidth="4" />
      ))}
    </g>
  );
}

function Vet() {
  return (
    <g className="fa-rise" style={d(1)}>
      <g className="fa-tilt fast" style={pivot(1420, 500)}><path d="M1420 500 q70 -40 60 -130" fill="none" stroke={C.brick} strokeWidth="30" strokeLinecap="round" /></g>
      <path d="M1080 500 h340 a50 50 0 0 1 50 50 v210 h-70 v-120 h-260 v120 h-70z" fill={C.brick} {...S} />
      <circle cx="1040" cy="430" r="110" fill={C.brick} {...S} />
      <path className="fa-sway" style={pivot(1120, 360)} d="M1110 350 q70 20 56 130 q-60 -30 -70 -100z" fill={C.deep} />
      <circle cx="1000" cy="410" r="12" fill={C.deep} />
      <ellipse cx="946" cy="456" rx="26" ry="20" fill={C.deep} />
      <path d="M1120 510 q-30 90 -130 60" fill="none" stroke={C.cream} strokeWidth="12" />
      <path className="fa-beat" d="M1240 300 c-40 -60 -120 -10 -80 50 l80 70 l80 -70 c40 -60 -40 -110 -80 -50z" fill={C.ochre} {...S} />
    </g>
  );
}

function Vehicle({ police = false }) {
  return (
    <g>
      <rect y="770" width="1600" height="130" fill={C.deep} />
      <g className="fa-road">{Array.from({ length: 13 }, (_, i) => <rect key={i} x={i * 170} y="828" width="100" height="12" rx="6" fill={C.white} />)}</g>
      <g className="fa-rumble">
        <path d={police ? "M880 700 l60 -130 h300 l110 130 h110 v90 H880z" : "M880 790 v-290 h400 l150 170 v120z"} fill={police ? C.white : C.cream} {...S} />
        {police ? <path d="M880 730 H1460 v-30 H880z" fill={C.leaf} /> : <path d="M880 650 H1430" stroke={C.brick} strokeWidth="26" />}
        {!police && <path d="M1060 545 h40 v40 h40 v40 h-40 v40 h-40 v-40 h-40 v-40 h40z" fill={C.brick} />}
        <path d={police ? "M1010 600 h100 v90 h-130z M1130 600 h100 l74 90 h-174z" : "M1300 530 l100 120 h-120 v-120z"} fill={C.deep} />
        {[1000, 1340].map((x) => <g key={x}><circle cx={x} cy="790" r="48" fill={C.ink} /><circle className="fa-spin-fast" style={pivot(x, 790)} cx={x} cy="790" r="20" fill={C.soft} strokeDasharray="8 8" stroke={C.deep} strokeWidth="6" /></g>)}
        <rect className="fa-flash" x={police ? 1040 : 1120} y={police ? 540 : 470} width="50" height="30" rx="8" fill={C.brick} />
        <rect className="fa-flash alt" x={police ? 1100 : 1180} y={police ? 540 : 470} width="50" height="30" rx="8" fill="#3D7FD9" />
      </g>
    </g>
  );
}

function Heart() {
  return (
    <g>
      <rect className="fa-rise" x="880" y="240" width="640" height="420" rx="26" fill={C.deep} />
      <path className="fa-ecg" d="M910 470 h170 l30 -80 l50 180 l40 -220 l44 170 l26 -50 h300" fill="none" stroke={C.mint} strokeWidth="9" strokeLinejoin="round" />
      <path className="fa-beat" d="M1200 380 c-60 -90 -190 -10 -120 90 l120 110 l120 -110 c70 -100 -60 -180 -120 -90z" fill={C.brick} opacity="0.9" style={pivot(1200, 480)} />
      <rect x="1160" y="660" width="80" height="80" fill={C.deep} />
    </g>
  );
}

function Doctor() {
  return (
    <g>
      <rect className="fa-rise" x="920" y="170" width="520" height="620" rx="30" fill={C.deep} />
      <circle cx="1180" cy="280" r="58" fill="none" stroke={C.mint} strokeWidth="10" />
      <path d="M1180 340 V680" stroke={C.mint} strokeWidth="14" strokeDasharray="20 10" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} className="fa-draw" style={d(i * 3)} d={`M1180 ${390 + i * 50} q-${150 - i * 10} -20 -${160 - i * 10} 40 M1180 ${390 + i * 50} q${150 - i * 10} -20 ${160 - i * 10} 40`} fill="none" stroke={C.soft} strokeWidth="10" strokeLinecap="round" />)}
      <path className="fa-pulse" d="M1150 500 c-34 -50 -106 -6 -66 50 l66 60 l66 -60 c40 -56 -32 -100 -66 -50z" transform="translate(30 -20)" fill={C.brick} />
      <rect className="fa-scan" x="940" y="190" width="480" height="12" rx="6" fill={C.ochre} opacity="0.9" />
    </g>
  );
}

function Tooth() {
  return (
    <g>
      <g className="fa-float">
        <path className="fa-rise" d="M1040 300 c70 -60 130 -20 170 0 c40 -20 100 -60 170 0 c70 60 20 200 -10 280 c-20 70 -30 170 -70 170 c-50 0 -30 -160 -90 -160 c-60 0 -40 160 -90 160 c-40 0 -50 -100 -70 -170 c-30 -80 -80 -220 -10 -280z" fill={C.white} {...S} />
      </g>
      {[[960, 250, 0], [1480, 300, 4], [1450, 620, 8], [980, 600, 12]].map(([x, y, i]) => (
        <path key={i} className="fa-spark" style={d(i)} d={`M${x} ${y - 34} q6 28 34 34 q-28 6 -34 34 q-6 -28 -34 -34 q28 -6 34 -34z`} fill={C.ochre} />
      ))}
    </g>
  );
}

function Pills() {
  return (
    <g>
      <g className="fa-rise" style={d(1)}>
        <path d="M1000 420 h420 l-40 300 q-6 40 -50 40 h-240 q-44 0 -50 -40z" fill={C.cream} {...S} />
        <path d="M1090 590 h50 v-50 h60 v50 h50 v60 h-50 v50 h-60 v-50 h-50z" fill={C.leaf} transform="translate(30 -60)" />
      </g>
      {[[1060, 0], [1180, 4], [1310, 8]].map(([x, i]) => (
        <g key={i} className="fa-drop" style={d(i * 2)}>
          <g transform={`translate(${x} 240) rotate(${30 + i * 8})`}>
            <rect x="-60" y="-26" width="120" height="52" rx="26" fill={C.ochre} {...S} />
            <path d="M0 -26 h34 a26 26 0 0 1 0 52 h-34z" fill={C.brick} {...S} />
          </g>
        </g>
      ))}
    </g>
  );
}

function Runner() {
  return (
    <g>
      <rect y="700" width="1600" height="200" fill={C.brick} />
      <g className="fa-road">{Array.from({ length: 13 }, (_, i) => <rect key={i} x={i * 170} y="770" width="100" height="10" fill={C.white} />)}</g>
      <g transform="translate(1160 420)">
        <circle cx="10" cy="-150" r="50" fill={C.deep} />
        <path d="M0 -96 L-20 60" stroke={C.deep} strokeWidth="56" strokeLinecap="round" />
        <g className="fa-swing" style={pivot(0, -70)}><path d="M0 -70 L-90 -20 L-50 50" fill="none" stroke={C.deep} strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" /></g>
        <g className="fa-swing alt" style={pivot(0, -70)}><path d="M0 -70 L90 -10 L130 -70" fill="none" stroke={C.deep} strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" /></g>
        <g className="fa-swing alt" style={pivot(-20, 60)}><path d="M-20 60 L80 120 L40 240" fill="none" stroke={C.deep} strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" /></g>
        <g className="fa-swing" style={pivot(-20, 60)}><path d="M-20 60 L-100 150 L-210 150" fill="none" stroke={C.deep} strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" /></g>
      </g>
      <g transform="translate(1440 220)">
        <circle className="fa-pop" r="80" fill={C.white} {...S} /><rect x="-14" y="-108" width="28" height="26" fill={C.deep} />
        <line className="fa-spin-fast" x2="0" y2="-58" stroke={C.brick} strokeWidth="8" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Detective() {
  return (
    <g>
      <g className="fa-rise" style={d(1)}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <ellipse key={i} className="fa-draw" style={d(i * 2)} cx="1150" cy="440" rx={30 + i * 34} ry={46 + i * 46} fill="none" stroke={C.deep} strokeWidth="9" strokeLinecap="round" strokeDasharray={i % 2 ? "150 26 300 40" : undefined} />
        ))}
      </g>
      <g className="fa-search">
        <circle cx="1270" cy="400" r="130" fill={C.white} fillOpacity="0.35" stroke={C.brick} strokeWidth="26" />
        <path d="M1364 494 L1500 630" stroke={C.brick} strokeWidth="40" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Flipbook() {
  const frames = [[0, 0], [24, -40], [52, -90], [84, -110], [112, -80], [136, -30], [160, 0], [190, -8]];
  return (
    <g>
      <g className="fa-rise" style={d(1)}>
        <path d="M900 640 L980 280 H1460 L1400 640Z" fill={C.white} {...S} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${892 - i * 8} ${650 + i * 10} H${1404 - i * 8}`} stroke={C.deep} strokeWidth="5" />)}
        <path className="fa-draw" d="M980 560 H1380" stroke={C.soft} strokeWidth="10" />
      </g>
      {frames.map(([x, y], i) => (
        <g key={i} className="fa-frame" style={{ ["--d" as string]: `${i * 140}ms` } as CSSProperties}>
          <circle cx={1040 + x} cy={510 + y} r="36" fill={C.brick} stroke={C.deep} strokeWidth="5" />
          <circle cx={1052 + x} cy={502 + y} r="8" fill={C.white} />
        </g>
      ))}
      <g className="fa-tilt" style={pivot(1500, 700)}>
        <path d="M1500 720 L1460 500 l44 -8 l40 220z" fill={C.ochre} {...S} />
        <path d="M1460 500 l10 -40 l34 32z" fill={C.deep} />
      </g>
    </g>
  );
}

function Game() {
  return (
    <g>
      {[[1500, 180], [1320, 120], [980, 200]].map(([x, y], i) => <circle key={i} className="fa-star" style={{ ["--o" as string]: `${i * 0.4}s` } as CSSProperties} cx={x} cy={y} r="6" fill={C.white} />)}
      <text className="fa-pop" x="1500" y="110" textAnchor="end" fontSize="46" fontWeight="600" fill={C.ochre} fontFamily="var(--f-text)">1UP</text>
      <g className="fa-road slow">
        {Array.from({ length: 14 }, (_, i) => i % 5 === 3 ? null : <rect key={i} x={560 + i * 120} y="640" width="112" height="112" fill={i % 2 ? C.leaf : C.mint} stroke={C.deep} strokeWidth="6" />)}
        {[860, 1340, 1820].map((x) => <rect key={x} className="fa-coin" x={x} y="430" width="44" height="56" rx="22" fill={C.ochre} {...S} />)}
        {[1040, 1520].map((x) => <rect key={x} x={x} y="470" width="330" height="50" fill={C.brick} stroke={C.deep} strokeWidth="6" />)}
      </g>
      <g className="fa-jump">
        <rect x="1080" y="540" width="90" height="100" rx="14" fill={C.ochre} {...S} />
        <rect x="1136" y="564" width="20" height="24" fill={C.deep} />
      </g>
    </g>
  );
}

function Film() {
  return (
    <g>
      <path className="fa-fade" d="M1000 400 L140 150 L140 760Z" fill={C.white} opacity="0.06" />
      <g className="fa-rise" style={d(1)}>
        {[[1110, 290, 92], [1310, 290, 92]].map(([x, y, r], i) => (
          <g key={i} className="fa-spin-med" style={pivot(x, y)}>
            <circle cx={x} cy={y} r={r} fill={C.cream} {...S} />
            {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={x} cy={y - 52} r="18" fill={C.deep} transform={`rotate(${a} ${x} ${y})`} />)}
          </g>
        ))}
        <rect x="1000" y="380" width="430" height="230" rx="20" fill={C.leaf} {...S} />
        <path d="M1000 450 L880 400 V590 L1000 540z" fill={C.soft} {...S} />
        <circle className="fa-flash" cx="1385" cy="420" r="14" fill={C.brick} />
        <path d="M1150 610 L1060 860 M1270 610 L1370 860 M1210 610 V860" stroke={C.cream} strokeWidth="16" strokeLinecap="round" />
      </g>
      <g transform="translate(1470 690)" className="fa-pop" style={d(8)}>
        <rect x="-90" y="0" width="180" height="120" fill={C.ink} stroke={C.white} strokeWidth="6" />
        <g className="fa-clap"><rect x="-90" y="-34" width="180" height="34" fill={C.white} stroke={C.ink} strokeWidth="4" /><path d="M-60 -34 l24 34 M-10 -34 l24 34 M40 -34 l24 34" stroke={C.ink} strokeWidth="14" /></g>
      </g>
    </g>
  );
}

function Stage() {
  return (
    <g>
      <path d="M0 780 H1600 V900 H0z" fill={C.brick} />
      <g className="fa-tilt" style={pivot(960, 0)}><path d="M960 0 L820 780 H1180Z" fill={C.ochre} opacity="0.32" /></g>
      <g className="fa-tilt rev" style={pivot(1460, 0)}><path d="M1460 0 L1220 780 H1620Z" fill={C.mint} opacity="0.3" /></g>
      <g className="fa-rise" style={d(3)}>
        <circle cx="1200" cy="470" r="56" fill={C.cream} />
        <path d="M1130 790 l20 -210 a50 50 0 0 1 100 0 l20 210z" fill={C.cream} />
        <path className="fa-sway" style={pivot(1150, 590)} d="M1150 590 L1030 480" stroke={C.cream} strokeWidth="32" strokeLinecap="round" />
        <path className="fa-sway" style={pivot(1250, 590)} d="M1250 590 L1370 480" stroke={C.cream} strokeWidth="32" strokeLinecap="round" />
      </g>
      <path className="fa-curtain" d="M760 0 H900 C 900 300 860 560 800 800 H760z" fill={C.brick} />
      <path className="fa-curtain alt" d="M1640 0 H1500 C 1500 300 1540 560 1600 800 H1640z" fill={C.brick} />
    </g>
  );
}

function Music() {
  return (
    <g>
      {Array.from({ length: 13 }, (_, i) => (
        <rect key={i} className="fa-eq" style={{ ["--d" as string]: `${(i * 137) % 700}ms`, ["--s" as string]: `${0.7 + (i % 4) * 0.18}s`, transformOrigin: `0 780px` } as CSSProperties} x={850 + i * 54} y="300" width="34" height="480" rx="10" fill={i % 3 === 1 ? C.ochre : C.mint} />
      ))}
      {[[920, -60], [1180, 40], [1420, -40]].map(([x, o], i) => (
        <g key={i} className="fa-note" style={{ ...d(i * 12), ["--x" as string]: `${o}px` } as CSSProperties}>
          <ellipse cx={x} cy="400" rx="26" ry="20" fill={C.white} />
          <path d={`M${x + 24} 400 V300 l50 16`} fill="none" stroke={C.white} strokeWidth="8" />
        </g>
      ))}
    </g>
  );
}

function News() {
  return (
    <g>
      <rect y="690" width="1600" height="90" fill={C.brick} />
      <g className="fa-road slow">{Array.from({ length: 11 }, (_, i) => <rect key={i} x={40 + i * 200} y="722" width={110 + (i * 47) % 60} height="24" rx="12" fill={C.white} />)}</g>
      <g className="fa-rise" style={d(1)}>
        <rect x="1110" y="190" width="170" height="290" rx="85" fill={C.deep} {...S} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1="1130" x2="1260" y1={250 + i * 46} y2={250 + i * 46} stroke={C.mint} strokeWidth="8" />)}
        <path d="M1060 400 a135 135 0 0 0 270 0" fill="none" stroke={C.deep} strokeWidth="16" />
        <path d="M1195 535 V690" stroke={C.deep} strokeWidth="20" />
      </g>
      {[0, 1, 2].map((i) => <path key={i} className="fa-ping" style={d(i * 7)} d={`M${1400 + i * 44} ${240 - i * 20} a${120 + i * 44} ${120 + i * 44} 0 0 1 0 ${200 + i * 40}`} fill="none" stroke={C.ochre} strokeWidth="12" strokeLinecap="round" />)}
    </g>
  );
}

function Blueprint() {
  return (
    <g>
      <rect x="800" y="130" width="760" height="680" rx="12" fill={C.deep} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${880 + i * 90} 130 V810 M800 ${210 + i * 90} H1560`} stroke={C.white} strokeOpacity="0.1" strokeWidth="3" />)}
      <path className="fa-draw" d="M920 700 V440 L1180 260 L1440 440 V700Z M920 440 H1440" fill="none" stroke={C.white} strokeWidth="7" strokeLinejoin="round" />
      <path className="fa-draw" style={d(8)} d="M1120 700 V560 H1240 V700 M980 500 h90 v90 h-90z M1290 500 h90 v90 h-90z" fill="none" stroke={C.mint} strokeWidth="6" />
      <path className="fa-draw" style={d(16)} d="M920 750 H1440 M920 738 v24 M1440 738 v24" fill="none" stroke={C.ochre} strokeWidth="5" />
    </g>
  );
}

function Pen() {
  const curve = "M880 640 C 980 260 1240 260 1300 450 S 1460 680 1540 300";
  return (
    <g>
      {[C.brick, C.ochre, C.leaf, C.deep].map((c, i) => <rect key={c} className="fa-pop" style={d(10 + i * 2)} x={920 + i * 96} y="730" width="80" height="80" rx="16" fill={c} />)}
      <path className="fa-draw" d={curve} fill="none" stroke={C.deep} strokeWidth="12" strokeLinecap="round" />
      {[[880, 640], [1300, 450], [1540, 300]].map(([x, y], i) => <rect key={i} className="fa-pop" style={d(i * 6)} x={x - 16} y={y - 16} width="32" height="32" fill={C.white} {...S} />)}
      <path className="fa-draw" style={d(6)} d="M1180 330 L1420 570" stroke={C.brick} strokeWidth="5" fill="none" />
      <g className="fa-fly slow" style={{ offsetPath: `path("${curve}")`, offsetRotate: "0deg" } as CSSProperties}>
        <path d="M0 0 l-14 -60 l14 -30 l14 30z" fill={C.ochre} {...S} />
      </g>
    </g>
  );
}

function Robot() {
  return (
    <g>
      <rect className="fa-rise" x="940" y="720" width="280" height="60" rx="12" fill={C.deep} />
      <rect className="fa-pop" style={d(8)} x="1370" y="640" width="130" height="130" fill={C.ochre} {...S} />
      <g className="fa-arm-a" style={pivot(1080, 690)}>
        <rect x="1050" y="400" width="60" height="310" rx="30" fill={C.leaf} {...S} />
        <circle cx="1080" cy="690" r="46" fill={C.cream} {...S} />
        <g className="fa-arm-b" style={pivot(1080, 420)}>
          <rect x="1060" y="392" width="330" height="56" rx="28" fill={C.mint} {...S} />
          <circle cx="1080" cy="420" r="38" fill={C.cream} {...S} />
          <path d="M1390 420 v60 l-34 34 M1390 480 l34 34" fill="none" stroke={C.deep} strokeWidth="14" strokeLinecap="round" />
          <circle className="fa-window" cx="1240" cy="420" r="10" fill={C.brick} />
        </g>
      </g>
    </g>
  );
}

function Neural() {
  const layers = [[880, [240, 450, 660]], [1120, [170, 350, 550, 730]], [1360, [240, 450, 660]], [1540, [450]]] as const;
  const links = layers.slice(0, -1).flatMap(([x, ys], l) => ys.flatMap((y) => layers[l + 1][1].map((y2) => `M${x} ${y} L${layers[l + 1][0]} ${y2}`)));
  return (
    <g>
      {links.map((p, i) => <path key={i} className="fa-draw" style={d(i % 8)} d={p} stroke={C.leaf} strokeOpacity="0.7" strokeWidth="3" fill="none" />)}
      {links.filter((_, i) => i % 3 === 0).map((p, i) => (
        <circle key={i} className="fa-signal" r="9" fill={C.ochre} style={{ offsetPath: `path("${p}")`, ["--d" as string]: `${i * 240}ms` } as CSSProperties} />
      ))}
      {layers.flatMap(([x, ys], l) => ys.map((y, i) => <circle key={`${l}${i}`} className="fa-pop fa-pulse-soft" style={d(l * 4 + i)} cx={x} cy={y} r="30" fill={l === 3 ? C.ochre : C.mint} stroke={C.white} strokeWidth="5" />))}
    </g>
  );
}

function Lock() {
  return (
    <g>
      {Array.from({ length: 24 }, (_, i) => <text key={i} className="fa-star" style={{ ["--o" as string]: `${(i * 0.37) % 2}s` } as CSSProperties} x={840 + (i % 6) * 130} y={190 + Math.floor(i / 6) * 170} fontSize="44" fontWeight="600" fill={C.mint} fillOpacity="0.5" fontFamily="var(--f-text)">{(i * 7) % 3 ? 1 : 0}</text>)}
      <g className="fa-rise" style={d(2)}>
        <path d="M1190 170 L1470 260 V470 C1470 620 1330 720 1190 780 C1050 720 910 620 910 470 V260Z" fill={C.leaf} stroke={C.white} strokeWidth="8" strokeLinejoin="round" />
        <rect x="1085" y="430" width="210" height="170" rx="20" fill={C.cream} />
        <path className="fa-shackle" d="M1125 430 V360 a65 65 0 0 1 130 0 V430" fill="none" stroke={C.cream} strokeWidth="26" />
        <circle cx="1190" cy="500" r="24" fill={C.deep} /><rect x="1178" y="505" width="24" height="56" rx="8" fill={C.deep} />
      </g>
      <rect className="fa-scan" x="850" y="170" width="680" height="10" rx="5" fill={C.ochre} />
    </g>
  );
}

function Jet() {
  return (
    <g>
      <path className="fa-draw" d="M520 700 C 800 680 1000 560 1200 400" fill="none" stroke={C.white} strokeWidth="26" strokeLinecap="round" />
      <g className="fa-float">
        <g transform="translate(1260 350) rotate(-30)">
          <g className="fa-rise" style={d(2)}>
            <path d="M-260 0 Q-100 -56 200 -36 Q300 -20 330 0 Q300 26 200 36 Q-100 46 -260 0Z" fill={C.white} {...S} />
            <path d="M-60 16 L-200 200 H-110 L80 26Z" fill={C.leaf} {...S} />
            <path d="M-60 -30 L-150 -130 H-90 L60 -36Z" fill={C.mint} {...S} />
            <path d="M-230 -10 L-300 -120 H-240 L-150 -30Z" fill={C.brick} {...S} />
            {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={-60 + i * 50} cy="-12" r="9" fill={C.deep} />)}
            <path d="M250 -24 q44 6 66 24 h-66z" fill={C.deep} />
          </g>
        </g>
      </g>
    </g>
  );
}

function Rocket() {
  return (
    <g>
      {Array.from({ length: 22 }, (_, i) => <circle key={i} className="fa-star" style={{ ["--o" as string]: `${(i * 0.31) % 2}s` } as CSSProperties} cx={760 + ((i * 197) % 840)} cy={60 + ((i * 113) % 760)} r={3 + (i % 3) * 2} fill={C.white} />)}
      <circle className="fa-pop" cx="1460" cy="710" r="170" fill={C.ochre} />
      <path d="M1320 640 q130 50 290 -20 M1296 720 q160 60 330 -10" stroke={C.brick} strokeWidth="26" fill="none" />
      <g className="fa-orbit" style={{ ...pivot(1460, 710), ["--s" as string]: "9s" } as CSSProperties}><circle cx="1460" cy="460" r="22" fill={C.soft} /></g>
      <g className="fa-launch">
        <g transform="translate(1130 430) rotate(24)">
          <path className="fa-flame" d="M-40 170 Q0 330 40 170Z" fill={C.ochre} style={pivot(0, 170)} />
          <path d="M-60 90 L-120 200 H-40z M60 90 L120 200 H40z" fill={C.brick} {...S} />
          <path d="M0 -220 C 90 -120 90 80 56 170 H-56 C -90 80 -90 -120 0 -220Z" fill={C.cream} {...S} />
          <circle cy="-50" r="38" fill={C.mint} {...S} />
        </g>
      </g>
    </g>
  );
}

function Volcano() {
  return (
    <g>
      <path className="fa-rise" d="M820 800 L1120 300 H1280 L1580 800Z" fill={C.brick} {...S} />
      <path className="fa-rise" style={d(2)} d="M712 900 L820 720 H1580 L1690 900Z" fill={C.sand} {...S} />
      <path className="fa-rise" style={d(3)} d="M640 900 L700 810 H1700 V900Z" fill={C.ochre} {...S} />
      <path className="fa-beat" d="M1130 310 h140 l-30 90 l-40 -30 l-40 50 l-30 -80z" fill={C.ochre} style={pivot(1200, 330)} />
      {Array.from({ length: 6 }, (_, i) => <circle key={i} className="fa-lava" style={{ ...d(i * 5), ["--x" as string]: `${(i - 2.5) * 70}px` } as CSSProperties} cx="1200" cy="290" r={10 + (i % 3) * 5} fill={i % 2 ? C.brick : C.ochre} />)}
    </g>
  );
}

function Tent() {
  return (
    <g>
      <path className="fa-rise" d="M820 700 L1060 260 L1250 560 L1360 400 L1590 700Z" fill={C.leaf} />
      <path className="fa-rise" style={d(1)} d="M1060 260 L1000 370 L1060 350 L1110 400 L1130 370z" fill={C.white} />
      <g className="fa-rise" style={d(3)}>
        <path d="M980 780 L1180 470 L1380 780Z" fill={C.ochre} {...S} />
        <path d="M1180 470 L1120 780 H1240Z" fill={C.deep} />
      </g>
      <g transform="translate(1460 760)">
        <path d="M-60 24 l120 -24 M-60 0 l120 24" stroke={C.deep} strokeWidth="18" strokeLinecap="round" />
        <path className="fa-flame" d="M-40 0 C-60 -60 -10 -80 0 -130 C 30 -90 60 -60 40 0Z" fill={C.brick} style={pivot(0, 0)} />
        <path className="fa-flame alt" d="M-20 0 C-30 -30 -4 -40 0 -66 C 16 -44 30 -30 20 0Z" fill={C.ochre} style={pivot(0, 0)} />
      </g>
    </g>
  );
}

function Forest() {
  const tree = (x: number, s: number, i: number) => (
    <g key={i} className="fa-rise" style={d(i * 2)}>
      <g className="fa-sway" style={{ ...d(i * 3), ...pivot(x, 780) }}>
        <rect x={x - 12 * s} y={700} width={24 * s} height="90" fill={C.deep} />
        {[0, 1, 2].map((k) => <path key={k} d={`M${x} ${760 - 150 * s - k * 90 * s} l${(120 - k * 26) * s} ${160 * s} h-${(240 - k * 52) * s}z`} fill={k % 2 ? C.leaf : C.deep} />)}
      </g>
    </g>
  );
  return <g>{tree(920, 0.9, 0)}{tree(1120, 1.2, 1)}{tree(1290, 0.8, 2)}{tree(1460, 1.1, 3)}</g>;
}

function Turbine() {
  const mill = (x: number, y: number, s: number, i: number) => (
    <g key={i} className="fa-rise" style={d(i * 2)}>
      <path d={`M${x - 10 * s} 820 L${x - 4 * s} ${y} H${x + 4 * s} L${x + 10 * s} 820Z`} fill={C.white} stroke={C.deep} strokeWidth="4" />
      <g className="fa-spin-med" style={pivot(x, y)}>
        {[0, 120, 240].map((a) => <path key={a} d={`M${x} ${y} q${14 * s} ${-90 * s} 0 ${-200 * s} q${-14 * s} ${110 * s} 0 ${200 * s}z`} fill={C.white} stroke={C.deep} strokeWidth="4" transform={`rotate(${a} ${x} ${y})`} />)}
        <circle cx={x} cy={y} r={12 * s} fill={C.deep} />
      </g>
    </g>
  );
  return <g>{mill(960, 450, 1, 0)}{mill(1210, 330, 1.3, 1)}{mill(1470, 480, 0.9, 2)}</g>;
}

function Crane() {
  return (
    <g>
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i} className="fa-pop" style={d(i * 4)}>
          <rect x="1230" y={700 - i * 76} width="260" height="76" fill={i % 2 ? C.cream : C.sand} {...S} />
          {[0, 1, 2].map((k) => <rect key={k} className="fa-window" style={d(k + i)} x={1252 + k * 80} y={722 - i * 76} width="50" height="36" fill={C.ochre} />)}
        </g>
      ))}
      <g className="fa-rise" style={d(1)}>
        <path d="M980 790 V200 M1020 790 V200 M980 790 L1020 700 L980 610 L1020 520 L980 430 L1020 340 L980 250" fill="none" stroke={C.ochre} strokeWidth="12" />
        <path d="M840 200 H1460 M1000 130 L840 200 M1000 130 L1460 200" fill="none" stroke={C.ochre} strokeWidth="12" />
        <rect x="960" y="210" width="80" height="70" fill={C.brick} {...S} />
      </g>
      <g className="fa-hoist">
        <line x1="1360" y1="200" x2="1360" y2="300" stroke={C.deep} strokeWidth="6" />
        <rect x="1250" y="300" width="220" height="60" fill={C.sand} {...S} />
      </g>
    </g>
  );
}

function Circuit() {
  const traces = ["M1200 450 H900 V220", "M1200 450 H960 V720", "M1200 450 V170 H1500", "M1200 450 H1520 V640", "M1200 450 V760 H1420", "M1200 450 L1450 240"];
  return (
    <g>
      {traces.map((p, i) => (
        <g key={i}>
          <path className="fa-draw" style={d(i * 2)} d={p} fill="none" stroke={C.mint} strokeWidth="9" strokeLinejoin="round" />
          <circle className="fa-signal" r="12" fill={C.ochre} style={{ offsetPath: `path("${p}")`, ["--d" as string]: `${i * 320}ms` } as CSSProperties} />
        </g>
      ))}
      <rect className="fa-pop" x="1070" y="320" width="260" height="260" rx="22" fill={C.leaf} stroke={C.white} strokeWidth="7" />
      <rect className="fa-pulse-soft" x="1130" y="380" width="140" height="140" rx="10" fill={C.deep} />
    </g>
  );
}

function Atom() {
  const orbits = [0, 60, 120];
  return (
    <g transform="translate(1180 450)">
      {orbits.map((a) => <ellipse key={a} className="fa-draw" rx="340" ry="120" fill="none" stroke={C.mint} strokeWidth="6" transform={`rotate(${a})`} />)}
      {orbits.map((a, i) => (
        <g key={a} transform={`rotate(${a})`}>
          <circle className="fa-electron" style={{ offsetPath: 'path("M-340 0 A340 120 0 1 1 340 0 A340 120 0 1 1 -340 0")', ["--s" as string]: `${2.2 + i * 0.7}s` } as CSSProperties} r="20" fill={C.ochre} />
        </g>
      ))}
      <circle className="fa-pulse" r="60" fill={C.brick} />
      <circle className="fa-pulse" style={d(5)} cx="-20" cy="-16" r="26" fill={C.ochre} />
    </g>
  );
}

function Flask() {
  return (
    <g>
      <path className="fa-rise" d="M1120 200 h140 v190 l170 340 q20 50 -40 50 h-400 q-60 0 -40 -50 l170 -340z" fill={C.white} {...S} />
      <path className="fa-rise" style={d(3)} d="M1056 520 h268 l104 214 q16 40 -36 40 h-404 q-52 0 -36 -40z" fill={C.mint} />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} className="fa-fizz" style={d(i * 5)} cx={1070 + i * 34} cy="740" r={7 + (i % 3) * 6} fill={C.white} />)}
      {[0, 1, 2].map((i) => <circle key={i} className="fa-smoke" style={d(i * 9)} cx="1190" cy="180" r="30" fill={C.ochre} />)}
    </g>
  );
}

function Dna() {
  return (
    <g transform="translate(1180 120)">
      {Array.from({ length: 13 }, (_, i) => (
        <g key={i} transform={`translate(0 ${i * 56})`}>
          <g className="fa-helix" style={{ ["--d" as string]: `${i * 130}ms` } as CSSProperties}>
            <line x1="-160" x2="160" stroke={i % 2 ? C.ochre : C.leaf} strokeWidth="10" />
            <circle cx="-160" r="20" fill={C.deep} />
            <circle cx="160" r="20" fill={C.brick} />
          </g>
        </g>
      ))}
    </g>
  );
}

function Graph() {
  return (
    <g>
      <path className="fa-draw" d="M860 760 H1540 M860 760 V180" fill="none" stroke={C.deep} strokeWidth="8" strokeLinecap="round" />
      <path className="fa-draw" style={d(4)} d="M860 620 C 960 200 1040 200 1120 480 S 1280 760 1380 460 S 1500 200 1540 220" fill="none" stroke={C.brick} strokeWidth="10" strokeLinecap="round" />
      <path className="fa-draw" style={d(8)} d="M860 730 C 1100 720 1320 600 1540 260" fill="none" stroke={C.leaf} strokeWidth="10" strokeLinecap="round" />
      {[[980, 300], [1240, 620], [1460, 300]].map(([x, y], i) => <circle key={i} className="fa-pop" style={d(14 + i * 3)} cx={x} cy={y} r="18" fill={C.ochre} {...S} />)}
    </g>
  );
}

function Plate() {
  return (
    <g>
      <circle className="fa-rise" cx="1190" cy="470" r="280" fill={C.white} {...S} />
      <circle className="fa-rise" style={d(1)} cx="1190" cy="470" r="210" fill={C.cream} stroke={C.soft} strokeWidth="6" />
      <path className="fa-pop" style={d(4)} d="M1110 330 c-90 0 -130 120 -70 190 c50 -10 120 -70 120 -150 q-20 -40 -50 -40z" fill={C.leaf} {...S} />
      <circle className="fa-pop" style={d(7)} cx="1270" cy="400" r="74" fill={C.brick} {...S} />
      <path className="fa-pop" style={d(10)} d="M1090 560 q100 -70 220 0 q-30 70 -110 70 q-80 0 -110 -70z" fill={C.ochre} {...S} />
      <path className="fa-rise" style={d(5)} d="M830 220 v130 q0 40 30 50 V740 M800 220 v120 M860 220 v120" fill="none" stroke={C.deep} strokeWidth="14" strokeLinecap="round" />
      <path className="fa-rise" style={d(6)} d="M1540 220 q-50 90 -30 240 h30z M1540 460 V740" fill={C.deep} stroke={C.deep} strokeWidth="14" strokeLinecap="round" />
    </g>
  );
}

function Blackboard() {
  return (
    <g>
      <rect className="fa-rise" x="860" y="180" width="660" height="430" rx="10" fill={C.deep} stroke={C.brick} strokeWidth="18" />
      <path className="fa-draw" style={d(3)} d="M930 300 q40 -50 60 0 q20 50 60 0 M1100 280 h60 M1100 310 h60 M1210 260 l30 -20 v110 M1290 350 h60 M1320 240 v110" fill="none" stroke={C.white} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path className="fa-draw" style={d(9)} d="M940 480 C 1040 400 1130 540 1230 460 S 1400 420 1450 480" fill="none" stroke={C.mint} strokeWidth="9" strokeLinecap="round" />
      <g className="fa-pop" style={d(16)}>
        <circle cx="1500" cy="700" r="56" fill={C.brick} {...S} />
        <path d="M1500 646 q10 -40 44 -46" fill="none" stroke={C.deep} strokeWidth="8" strokeLinecap="round" />
      </g>
    </g>
  );
}

export const SUBJECT_ART: Record<string, () => JSX.Element> = {
  ship: Ship, fish: Fish, vet: Vet, ambulance: () => <Vehicle />, police: () => <Vehicle police />, heart: Heart, doctor: Doctor,
  tooth: Tooth, pills: Pills, runner: Runner, sport: Runner, detective: Detective, flipbook: Flipbook, game: Game, film: Film,
  stage: Stage, music: Music, news: News, blueprint: Blueprint, pen: Pen, robot: Robot, neural: Neural, lock: Lock, jet: Jet,
  rocket: Rocket, volcano: Volcano, tent: Tent, forest: Forest, turbine: Turbine, crane: Crane, circuit: Circuit, atom: Atom,
  flask: Flask, dna: Dna, graph: Graph, plate: Plate, teach: Blackboard,
};

/** Dark scenes, with no hills: stage lights, space, screens. */
export const NIGHT_ART = new Set(["game", "film", "stage", "music", "neural", "lock", "rocket", "circuit", "atom"]);
/** Light scenes that bring their own ground. */
export const BARE_ART = new Set(["ship", "fish", "ambulance", "police", "runner", "sport", "news", "blueprint", "volcano"]);
