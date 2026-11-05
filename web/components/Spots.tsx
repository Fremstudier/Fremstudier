// Drawn scenes for the pages, in the same cut-paper style as the landscape on the
// front page: flat shapes, earth tones, faceless people. They carry no information,
// so every one is hidden from screen readers.

import type { ReactNode } from "react";

const P = {
  sage: "#7FA398", pale: "#A9C4BD", mint: "#CFE0D4", pine: "#3F6A5C", deep: "#2F574E", leaf: "#6C8F55", moss: "#8AA060",
  brick: "#B5523A", coral: "#C8553D", ochre: "#D9A441", sun: "#EFA84E", cream: "#F6EFE0", sand: "#E6D9BE", tan: "#C9B48F",
  ink: "#2F3631", ink2: "#3A413C", bark: "#4A3A2C", wood: "#7A5238", white: "#FFFDF8",
};
const SKIN = { a: "#E2B48F", b: "#B9805A", c: "#7E5238", d: "#EFC9A8" };
const HAIR = { dark: "#3B2A20", black: "#23211F", red: "#9A4631", blond: "#C99A4B" };

type HairKind = "short" | "bob" | "bun" | "curly" | "long";

function Limb({ d, w = 18, c }: { d: string; w?: number; c: string }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
}

function Head({ x, y, skin = SKIN.a, hair = HAIR.dark, kind = "short", r = 25, flip = false }: { x: number; y: number; skin?: string; hair?: string; kind?: HairKind; r?: number; flip?: boolean }) {
  const s = r / 25;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <rect x="-9" y="16" width="18" height="24" rx="8" fill={skin} />
      {kind === "long" && <path d="M-27 -6 C-34 22 -30 44 -22 50 L-6 44 L-8 0Z" fill={hair} />}
      {kind === "bob" && <path d="M-27 -6 C-33 16 -29 28 -20 31 L-10 24 L-10 -2Z" fill={hair} />}
      <circle r="25" fill={skin} />
      {kind === "curly"
        ? [[-20, -10, 11], [-12, -21, 12], [2, -25, 13], [15, -19, 11], [22, -8, 9], [-23, 2, 8]].map(([cx, cy, cr]) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={cr} fill={hair} />)
        : <path d="M-26 -3 C-30 -36 24 -42 27 -8 C28 -2 26 3 24 6 C20 -12 2 -16 -14 -10 C-20 -8 -24 -7 -26 -3Z" fill={hair} />}
      {kind === "bun" && <circle cx="-10" cy="-31" r="11" fill={hair} />}
    </g>
  );
}

function Pine({ x, y, s = 1, c = P.pine }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="-14" width="8" height="16" fill={P.bark} />
      <path d="M0 -92 L22 -58 H11 L30 -30 H15 L36 -8 H-36 L-15 -30 H-30 L-11 -58 H-22Z" fill={c} />
    </g>
  );
}

function Cloud({ x, y, s = 1, c = P.white }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
      <circle cx="-26" cy="0" r="16" /><circle cx="0" cy="-10" r="22" /><circle cx="28" cy="-2" r="15" />
      <rect x="-42" y="-2" width="86" height="16" rx="8" />
    </g>
  );
}

// Parts that move go in `over`, outside the rough-edge filter: animating inside it
// would make the browser redraw the whole filter on every frame.
function Frame({ children, over, blob = 0 }: { children: ReactNode; over?: ReactNode; blob?: 0 | 1 | 2 }) {
  const shape = [
    "M64 70 C130 10 300 2 396 44 C468 76 486 190 446 262 C410 326 250 350 130 330 C40 314 -6 250 8 170 C14 130 34 96 64 70Z",
    "M40 110 C74 30 210 -6 318 20 C430 46 492 124 468 216 C446 298 340 350 214 340 C96 332 4 288 6 196 C8 160 24 142 40 110Z",
    "M92 40 C190 -6 372 6 436 88 C494 164 470 280 382 322 C284 366 118 352 52 288 C-10 226 -2 86 92 40Z",
  ][blob];
  return (
    <svg className="spot" viewBox="0 0 480 360" aria-hidden="true" focusable="false" suppressHydrationWarning>
      <path d={shape} fill="var(--wash)" />
      <g filter="url(#edge)">{children}</g>
      {over}
    </svg>
  );
}

const SCENES = {
  // Grade check: someone at a desk with their grades, mountains out of the window.
  desk: () => (
    <Frame>
      <rect x="262" y="40" width="166" height="128" fill={P.mint} />
      <circle cx="384" cy="82" r="20" fill={P.sun} />
      <path d="M262 168 V136 L306 92 L340 124 L372 98 L428 150 V168Z" fill={P.sage} />
      <path d="M306 92 L290 108 L304 106 L314 114 L322 106Z" fill={P.white} />
      <path d="M262 168 V150 Q340 124 428 158 V168Z" fill={P.pine} />
      <path d="M345 40 V168 M262 104 H428" stroke={P.cream} strokeWidth="6" />
      <rect x="262" y="40" width="166" height="128" fill="none" stroke={P.cream} strokeWidth="9" />
      <Limb d="M90 164 L100 268" w={12} c={P.wood} />
      <Limb d="M92 276 H170 M110 280 L100 338 M160 280 L170 338" w={11} c={P.wood} />
      <path d="M116 158 C134 142 166 142 178 160 C190 186 180 236 174 268 H112 C104 232 104 182 116 158Z" fill={P.coral} />
      <Limb d="M136 268 H214 V330" w={24} c={P.ink2} />
      <path d="M198 342 q0 -14 16 -14 h26 q6 10 2 14Z" fill={P.bark} />
      <Head x={160} y={112} kind="bob" hair={HAIR.dark} skin={SKIN.a} flip />
      <Limb d="M152 172 L192 204 L244 200" c={P.brick} />
      <circle cx="250" cy="199" r="10" fill={SKIN.a} />
      <rect x="164" y="214" width="290" height="13" fill={P.bark} />
      <Limb d="M196 228 V340 M432 228 V340" w={10} c={P.bark} />
      <path d="M236 214 L250 196 H330 L322 214Z" fill={P.white} />
      <path d="M262 202 H312 M258 207 H300" stroke={P.sage} strokeWidth="3" />
      <rect x="352" y="196" width="88" height="18" rx="2" fill={P.pine} />
      <rect x="360" y="180" width="74" height="16" rx="2" fill={P.ochre} />
      <rect x="350" y="164" width="84" height="16" rx="2" fill={P.brick} />
      <path d="M340 214 h-2 v-22 h22 v22Z" fill={P.cream} opacity="0" />
    </Frame>
  ),

  // Inspiration: lying in the grass, flying a kite, thinking.
  clouds: () => (
    <Frame blob={1} over={
      <>
        <g className="drift"><Cloud x={120} y={84} s={1.1} /></g>
        <g className="sway">
          <path d="M326 28 L374 78 L332 128 L286 80Z" fill={P.brick} />
          <path d="M326 28 L332 128 M286 80 H374" stroke={P.cream} strokeWidth="4" />
          <path d="M332 128 C312 170 270 170 262 204 C252 226 236 222 214 226" fill="none" stroke={P.ink2} strokeWidth="2.5" />
          <path d="M344 142 l14 -10 l2 16Z M328 162 l-12 -12 l18 -2Z" fill={P.ochre} />
        </g>
      </>
    }>
      <Cloud x={352} y={148} s={0.75} />
      <Pine x={420} y={258} s={0.9} c={P.pine} />
      <Pine x={378} y={268} s={0.6} c={P.deep} />
      <path d="M0 292 C70 228 190 226 280 256 C350 278 420 262 480 276 V330 C380 362 110 362 18 330Z" fill={P.leaf} />
      <path d="M0 312 C110 278 280 296 480 300 V330 C380 362 110 362 18 330Z" fill={P.pine} />
      <Limb d="M172 248 H262" w={40} c={P.ochre} />
      <Limb d="M262 256 L312 206 L348 262" w={22} c={P.deep} />
      <path d="M336 268 q0 -12 14 -12 h26 q6 10 0 14Z" fill={P.bark} />
      <Head x={136} y={232} kind="curly" hair={HAIR.black} skin={SKIN.c} r={24} />
      <Limb d="M184 238 L212 226" w={15} c={P.ochre} />
      <circle cx="216" cy="225" r="9" fill={SKIN.c} />
      {[[60, 288], [92, 276], [414, 286], [448, 280], [236, 284]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill={i % 2 ? P.ochre : P.cream} />)}
    </Frame>
  ),

  // Explore: a signpost with several ways on.
  signpost: () => (
    <Frame blob={2}>
      <path d="M0 262 C90 214 170 240 240 226 C320 212 400 214 480 246 V330 C380 362 110 362 18 330Z" fill={P.moss} />
      <Pine x={70} y={238} s={1.05} />
      <Pine x={420} y={234} s={0.9} c={P.deep} />
      <path d="M190 340 C210 296 260 286 268 262 C272 248 262 240 250 232 L262 232 C286 244 296 258 288 274 C276 300 268 318 280 340Z" fill={P.sand} />
      <rect x="229" y="54" width="14" height="214" fill={P.wood} />
      <path d="M236 70 H368 L392 90 L368 110 H236Z" fill={P.ochre} />
      <path d="M236 122 H112 L88 142 L112 162 H236Z" fill={P.sage} />
      <path d="M236 174 H342 L364 192 L342 210 H236Z" fill={P.brick} />
      <Limb d="M122 322 L126 262 M150 322 L156 262" w={20} c={P.ink2} />
      <path d="M108 332 q0 -12 14 -12 h18 q4 10 0 14Z M138 332 q0 -12 14 -12 h20 q4 10 0 14Z" fill={P.bark} />
      <path d="M116 190 C126 176 156 176 168 190 C178 214 176 248 170 274 H110 C106 248 106 212 116 190Z" fill={P.deep} />
      <path d="M112 196 C92 202 88 250 104 264 L122 258 L124 192Z" fill={P.ochre} />
      <Limb d="M160 202 L192 176 L200 148" w={15} c={P.pine} />
      <circle cx="201" cy="142" r="9" fill={SKIN.b} />
      <Head x={144} y={150} kind="short" hair={HAIR.black} skin={SKIN.b} />
    </Frame>
  ),

  // Admissions explained: a blackboard and someone pointing at it.
  board: () => (
    <Frame blob={1} over={
      <g fill="none" stroke={P.ochre} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path className="draw" pathLength={1} d="M278 188 L318 146 L334 162 L392 96" />
        <path className="draw late" pathLength={1} d="M372 96 h20 v20" />
      </g>
    }>
      <rect x="150" y="46" width="290" height="190" fill={P.deep} />
      <rect x="150" y="46" width="290" height="190" fill="none" stroke={P.wood} strokeWidth="10" />
      <g fill="none" stroke={P.cream} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M186 96 h46 M209 74 v44" />
        <path d="M262 74 h44 l-30 24 q30 -2 28 16 q-4 16 -32 8" />
        <path d="M186 168 h60 M196 182 h40" opacity=".75" />
      </g>
      <rect x="150" y="238" width="290" height="9" fill={P.tan} />
      <Limb d="M178 246 V338 M412 246 V338" w={9} c={P.wood} />
      <Limb d="M78 334 L84 262 M112 334 L114 262" w={20} c={P.ink2} />
      <path d="M62 344 q0 -12 14 -12 h20 q4 10 0 14Z M98 344 q0 -12 14 -12 h20 q4 10 0 14Z" fill={P.bark} />
      <path d="M68 170 C80 156 112 156 122 170 C134 204 130 244 124 276 H66 C60 244 60 204 68 170Z" fill={P.ochre} />
      <Limb d="M112 182 L152 158 L188 138" w={15} c={P.sun} />
      <circle cx="194" cy="134" r="9" fill={SKIN.d} />
      <Limb d="M76 186 L60 226 L80 248" w={15} c={P.sun} />
      <Head x={98} y={124} kind="bun" hair={HAIR.red} skin={SKIN.d} flip />
    </Frame>
  ),

  // Sport: mid-stride on a track.
  run: () => (
    <Frame blob={2} over={
      <g className="arrive">
          <Limb d="M204 198 L262 226 L240 296" w={23} c={SKIN.c} />
          <path d="M222 310 q0 -14 16 -14 h30 q6 10 2 14Z" fill={P.ochre} />
          <Limb d="M202 200 L146 236 L92 214" w={23} c={SKIN.c} />
          <path d="M84 224 q-14 -2 -12 -18 l6 -22 q10 2 12 10 l-4 24Z" fill={P.ochre} />
          <path d="M186 188 L228 196 L236 226 L196 236 L170 222Z" fill={P.ink} />
          <path d="M204 92 C226 94 244 108 246 124 C240 156 226 186 218 204 L172 196 C176 158 186 112 204 92Z" fill={P.pine} />
          <rect x="196" y="132" width="36" height="28" fill={P.cream} transform="rotate(10 214 146)" />
          <Limb d="M226 110 L272 146 L306 118" w={16} c={SKIN.c} />
          <Limb d="M198 112 L152 136 L130 176" w={16} c={SKIN.c} />
          <Head x={238} y={62} kind="curly" hair={HAIR.black} skin={SKIN.c} />
      </g>
    }>
      <path d="M0 214 L80 138 L140 186 L212 116 L300 192 L362 146 L480 222 V250 H0Z" fill={P.sage} />
      <path d="M212 116 L188 140 L206 136 L218 146 L232 134Z M80 138 L64 153 L80 150 L92 158 L100 154Z" fill={P.white} />
      <path d="M0 240 Q240 206 480 240 V344 Q240 366 0 344Z" fill={P.brick} />
      <g fill="none" stroke={P.cream} strokeWidth="4"><path d="M0 268 Q240 238 480 268" /><path d="M0 306 Q240 280 480 306" /></g>
      <g stroke={P.white} strokeWidth="8" strokeLinecap="round" fill="none"><path d="M388 196 H448 M396 196 V272 M440 196 V272" /></g>
      <path d="M388 186 h60 v14 h-60Z" fill={P.ochre} />
    </Frame>
  ),

  // Schools: a campus building with a tower and friends on the steps.
  campus: () => (
    <Frame>
      <Pine x={66} y={268} s={1.25} />
      <Pine x={424} y={268} s={1.1} c={P.deep} />
      <rect x="196" y="48" width="84" height="130" fill={P.sand} />
      <path d="M186 52 L238 12 L290 52Z" fill={P.brick} />
      <circle cx="238" cy="88" r="24" fill={P.cream} stroke={P.bark} strokeWidth="5" />
      <path d="M238 72 V88 L250 96" stroke={P.ink} strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="84" y="128" width="312" height="136" fill={P.cream} />
      <path d="M70 134 L238 88 L410 134Z" fill={P.brick} opacity="0" />
      <path d="M72 132 H408 L396 112 H84Z" fill={P.brick} />
      {[108, 160, 282, 334].map((x) => (
        <g key={x}>
          <rect x={x} y="146" width="38" height="46" fill={P.pale} />
          <rect x={x} y="206" width="38" height="44" fill={P.pale} />
          <path d={`M${x + 19} 146 v46 M${x + 19} 206 v44`} stroke={P.cream} strokeWidth="4" />
        </g>
      ))}
      <path d="M212 264 V190 q26 -30 54 0 V264Z" fill={P.deep} />
      <path d="M60 262 H420 L442 288 H38Z" fill={P.tan} />
      <path d="M38 288 H442 L462 316 H18Z" fill={P.sand} />
      <path d="M0 316 H480 V330 C380 362 110 362 18 330Z" fill={P.moss} />
      <Limb d="M136 306 L142 276 L170 276" w={17} c={P.ink2} />
      <path d="M116 234 C126 224 150 224 156 236 C162 252 156 268 150 280 H118 C112 264 110 248 116 234Z" fill={P.coral} />
      <Head x={136} y={206} kind="long" hair={HAIR.dark} r={21} />
      <Limb d="M344 306 L338 276 L308 276" w={17} c={P.deep} />
      <path d="M330 234 C340 224 364 224 368 238 C372 254 368 268 362 280 H330 C324 264 324 248 330 234Z" fill={P.ochre} />
      <Head x={348} y={206} kind="short" skin={SKIN.b} hair={HAIR.black} r={21} />
    </Frame>
  ),

  // Other roads: friends and a guitar by a tent.
  camp: () => (
    <Frame blob={1} over={
      <g className="flicker">
        <path d="M240 312 C214 296 226 268 238 248 C242 268 262 276 258 298 C256 308 250 312 240 312Z" fill={P.sun} />
        <path d="M241 310 C228 300 234 284 240 274 C244 288 252 292 250 302Z" fill={P.ochre} />
      </g>
    }>
      <circle cx="378" cy="72" r="28" fill={P.sun} />
      <Pine x={100} y={212} s={1.5} c={P.pine} />
      <Pine x={34} y={224} s={1} c={P.deep} />
      <Pine x={438} y={214} s={1.3} c={P.deep} />
      <path d="M0 232 Q240 196 480 232 V330 C380 362 110 362 18 330Z" fill={P.leaf} />
      <path d="M270 232 L366 106 L454 232Z" fill={P.ochre} />
      <path d="M366 106 L454 232 H400Z" fill={P.sun} />
      <path d="M366 106 L334 232 H392Z" fill={P.bark} />
      <Limb d="M94 322 L142 300 L170 318" w={19} c={P.ink2} />
      <path d="M62 236 C72 222 100 222 112 234 C122 258 118 292 114 316 H62 C56 292 54 262 62 236Z" fill={P.brick} />
      <Head x={88} y={192} kind="bun" skin={SKIN.d} hair={HAIR.blond} flip />
      <g transform="rotate(-20 110 280)">
        <ellipse cx="96" cy="280" rx="36" ry="27" fill={P.wood} />
        <circle cx="100" cy="280" r="9" fill={P.bark} />
        <rect x="128" y="274" width="88" height="12" fill={P.bark} />
      </g>
      <Limb d="M100 244 L132 268 L168 256" w={15} c={P.coral} />
      <path d="M216 332 L262 306 M214 306 L262 332" stroke={P.wood} strokeWidth="11" strokeLinecap="round" />
      <Limb d="M360 324 L314 304 L292 322" w={19} c={P.deep} />
      <path d="M332 236 C342 222 372 222 382 236 C392 258 390 292 386 318 H336 C328 292 326 262 332 236Z" fill={P.sage} />
      <Head x={358} y={192} kind="curly" skin={SKIN.c} hair={HAIR.black} />
      <Limb d="M340 250 L316 276 L290 266" w={15} c={P.sage} />
    </Frame>
  ),

  // Jobs: three people on their way to work.
  trio: () => (
    <Frame blob={2}>
      <path d="M36 322 Q240 300 444 322 C400 352 90 352 36 322Z" fill={P.moss} />
      <Worker x={120} coat={P.sage} legs={P.sage} skin={SKIN.c} hair={HAIR.black} kind="bun" />
      <path d="M112 164 C104 200 108 214 122 216 C136 214 140 200 132 164" fill="none" stroke={P.ink} strokeWidth="4" />
      <circle cx="122" cy="220" r="6" fill={P.ink} />
      <Worker x={354} coat={P.white} legs={P.ink2} skin={SKIN.a} hair={HAIR.red} kind="short" />
      <path d="M326 84 C306 72 318 46 338 54 C342 30 370 32 374 54 C394 46 404 72 384 84 L380 104 H330Z" fill={P.white} />
      <path d="M332 94 H378" stroke={P.sand} strokeWidth="4" />
      <path d="M348 170 v84 M362 170 v84" stroke={P.sand} strokeWidth="4" />
      <Worker x={238} coat={P.ochre} legs={P.deep} skin={SKIN.d} hair={HAIR.blond} kind="long" y={-6} />
      <path d="M212 110 C208 66 268 66 264 110Z" fill={P.sun} />
      <rect x="204" y="106" width="68" height="9" rx="4" fill={P.sun} />
      <path d="M212 188 H264 M209 216 H267" stroke={P.cream} strokeWidth="7" />
    </Frame>
  ),

  // Advisors: two at a table, with one sheet of paper between them.
  advisor: () => (
    <Frame>
      <path d="M380 216 C374 168 388 132 402 104 C420 138 428 176 420 216Z" fill={P.leaf} />
      <path d="M402 216 C392 170 348 158 330 150 C336 184 354 208 384 216Z" fill={P.pine} />
      <path d="M376 214 H426 L420 262 H382Z" fill={P.brick} />
      <Limb d="M108 330 L112 262 H154" w={22} c={P.ink2} />
      <path d="M78 176 C92 160 128 162 138 178 C146 204 144 238 138 268 H82 C72 238 70 204 78 176Z" fill={P.pine} />
      <Limb d="M118 192 L160 226 L206 220" w={16} c={P.leaf} />
      <circle cx="212" cy="219" r="9" fill={SKIN.b} />
      <Head x={112} y={126} kind="bob" hair={HAIR.black} skin={SKIN.b} flip />
      <Limb d="M348 330 L346 268 H300" w={22} c={P.deep} />
      <path d="M322 190 C334 176 362 178 372 190 C380 214 378 244 372 272 H322 C312 244 312 214 322 190Z" fill={P.ochre} />
      <Limb d="M336 204 L300 230 L262 222" w={16} c={P.sun} />
      <circle cx="256" cy="221" r="9" fill={SKIN.a} />
      <Head x={348} y={144} kind="curly" hair={HAIR.red} skin={SKIN.a} r={23} />
      <rect x="130" y="232" width="244" height="12" fill={P.bark} />
      <Limb d="M164 244 V340 M340 244 V340" w={9} c={P.bark} />
      <path d="M186 232 L200 214 H272 L264 232Z" fill={P.white} />
      <path d="M210 220 H256 M206 226 H244" stroke={P.sage} strokeWidth="3" />
      <path d="M186 62 h100 a16 16 0 0 1 16 16 v34 a16 16 0 0 1 -16 16 h-40 l-20 22 v-22 h-40 a16 16 0 0 1 -16 -16 v-34 a16 16 0 0 1 16 -16Z" fill={P.cream} />
      <path d="M198 86 H274 M198 104 H250" stroke={P.sage} strokeWidth="6" strokeLinecap="round" />
    </Frame>
  ),

  // Saved: a packed backpack.
  saved: () => (
    <Frame blob={1}>
      <path d="M90 322 Q240 300 390 322 C350 346 130 346 90 322Z" fill={P.moss} />
      <path d="M186 96 C186 60 294 60 294 96" fill="none" stroke={P.bark} strokeWidth="12" />
      <path d="M150 124 C154 84 326 84 330 124 L346 300 C346 324 134 324 134 300Z" fill={P.coral} />
      <path d="M150 124 C176 98 304 98 330 124 L330 176 C300 196 180 196 150 176Z" fill={P.brick} />
      <rect x="176" y="222" width="128" height="76" fill={P.ochre} />
      <path d="M176 246 H304" stroke={P.bark} strokeWidth="5" />
      <rect x="230" y="168" width="20" height="36" fill={P.cream} />
      <path d="M340 180 C390 186 390 300 348 300" fill="none" stroke={P.bark} strokeWidth="12" />
      <path d="M268 88 L268 34 L322 34 L322 96 L295 78Z" fill={P.pine} />
      <rect x="196" y="48" width="56" height="58" fill={P.white} transform="rotate(-10 224 76)" />
      <path d="M208 66 L238 60 M210 80 L240 74" stroke={P.sage} strokeWidth="5" />
      <path d="M100 306 L96 244 H128 L124 306Z" fill={P.pale} />
      <path d="M128 256 q20 4 16 26 q-4 10 -18 10" fill="none" stroke={P.pale} strokeWidth="7" />
    </Frame>
  ),

  // Top of the list: on the summit, arms up.
  summit: () => (
    <Frame blob={2} over={
      <g transform="translate(48 70) scale(.8)"><g className="drift"><Cloud x={84} y={96} s={0.9} /><Cloud x={402} y={70} s={0.7} /></g></g>
    }>
      <g transform="translate(48 70) scale(.8)">
        <path d="M0 330 L120 190 L168 232 L238 118 L330 226 L374 188 L480 330 C400 356 80 356 0 330Z" fill={P.sage} />
        <path d="M238 118 L200 180 L224 170 L242 190 L262 168 L284 178Z" fill={P.white} />
        <path d="M0 330 L70 270 L150 300 L220 256 L310 304 L400 262 L480 330 C400 356 80 356 0 330Z" fill={P.pine} />
        <Pine x={118} y={322} s={0.7} c={P.deep} />
        <Pine x={350} y={326} s={0.8} c={P.deep} />
        <Limb d="M224 116 L222 74 M246 116 L252 74" w={15} c={P.ink2} />
        <path d="M216 34 C224 24 248 24 256 34 C262 52 258 68 254 82 H218 C214 68 210 52 216 34Z" fill={P.coral} />
        <Limb d="M224 34 L196 8 L188 -22" w={13} c={P.brick} />
        <Limb d="M248 34 L276 8 L284 -22" w={13} c={P.brick} />
        <Head x={236} y={2} kind="long" hair={HAIR.dark} skin={SKIN.b} r={20} />
      </g>
    </Frame>
  ),

  // Lånekassen: a jar of coins with something growing out of it.
  jar: () => (
    <Frame over={
      <g className="leaves">
        <path d="M240 120 C200 120 174 98 168 66 C208 64 236 84 240 120Z" fill={P.leaf} />
        <path d="M240 86 C262 62 298 50 328 62 C318 96 276 110 240 96Z" fill={P.pine} />
      </g>
    }>
      <path d="M90 318 Q240 298 390 318 C350 344 130 344 90 318Z" fill={P.moss} />
      <path d="M170 108 H310 C318 128 346 136 346 170 V288 C346 318 134 318 134 288 V170 C134 136 162 128 170 108Z" fill={P.pale} opacity=".65" />
      {[[182, 296], [236, 300], [290, 296], [206, 274], [262, 274], [176, 252], [232, 252], [296, 252], [204, 230], [262, 228]].map(([x, y], i) => (
        <g key={i}><ellipse cx={x} cy={y} rx="30" ry="12" fill={i % 3 ? P.ochre : P.sun} /><ellipse cx={x} cy={y - 3} rx="20" ry="6" fill="none" stroke={P.tan} strokeWidth="3" /></g>
      ))}
      <path d="M240 228 C238 170 240 120 240 54" fill="none" stroke={P.pine} strokeWidth="9" strokeLinecap="round" />
      <rect x="158" y="96" width="164" height="20" fill={P.white} opacity=".85" />
      <path d="M150 180 C146 212 148 248 152 276" fill="none" stroke={P.white} strokeWidth="7" strokeLinecap="round" opacity=".7" />
      <ellipse cx="404" cy="306" rx="30" ry="12" fill={P.ochre} />
      <ellipse cx="404" cy="290" rx="30" ry="12" fill={P.sun} />
      <ellipse cx="82" cy="308" rx="28" ry="11" fill={P.sun} />
    </Frame>
  ),

  // About: a small boat setting out.
  boat: () => (
    <Frame blob={1} over={
      <g className="bob">
        <path d="M232 58 V236" stroke={P.ink} strokeWidth="7" />
        <path d="M242 70 C308 120 334 176 342 218 H242Z" fill={P.cream} />
        <path d="M222 92 C182 136 164 180 156 218 H222Z" fill={P.ochre} />
        <path d="M134 232 H358 L320 280 H172Z" fill={P.brick} />
        <path d="M150 252 H342" stroke={P.cream} strokeWidth="5" />
      </g>
    }>
      <circle cx="120" cy="96" r="34" fill={P.sun} />
      <Cloud x={366} y={92} s={0.85} />
      <path d="M0 238 Q240 216 480 238 V330 C380 362 110 362 18 330Z" fill={P.sage} />
      <path d="M0 268 C140 250 340 284 480 262 V330 C380 362 110 362 18 330Z" fill={P.pine} />
      <g fill="none" stroke={P.cream} strokeWidth="4" strokeLinecap="round"><path d="M56 296 h60 M348 306 h70 M120 322 h44 M270 330 h60" /></g>
    </Frame>
  ),
};

function Worker({ x, y = 0, coat, legs, skin, hair, kind }: { x: number; y?: number; coat: string; legs: string; skin: string; hair: string; kind: HairKind }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Limb d="M-14 268 V318 M14 268 V318" w={22} c={legs} />
      <path d="M-30 330 q0 -12 14 -12 h16 q4 10 0 14Z M2 330 q0 -12 14 -12 h16 q4 10 0 14Z" fill={P.bark} />
      <path d="M-30 158 C-20 144 20 144 30 158 C40 192 38 240 34 276 H-34 C-38 240 -40 192 -30 158Z" fill={coat} />
      <Limb d="M-30 170 L-40 216 L-34 254" w={16} c={coat} />
      <Limb d="M30 170 L40 216 L34 254" w={16} c={coat} />
      <circle cx="-34" cy="262" r="9" fill={skin} />
      <circle cx="34" cy="262" r="9" fill={skin} />
      <Head x={0} y={110} skin={skin} hair={hair} kind={kind} />
    </g>
  );
}

export type SpotName = keyof typeof SCENES;

export function Spot({ name }: { name: SpotName }) {
  const Scene = SCENES[name];
  return <Scene />;
}

// Small objects for lists and tiles: one thing that says what the group is about.
function Tile({ children }: { children: ReactNode }) {
  return (
    <svg className="mini" viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <path d="M22 44 C52 6 142 0 176 30 C204 56 202 118 164 136 C120 154 44 148 18 116 C2 94 6 66 22 44Z" fill="var(--wash)" />
      {children}
    </svg>
  );
}

const MINIS = {
  game: () => (
    <Tile>
      <path d="M58 56 H142 C164 56 176 92 176 112 C176 128 158 130 148 116 L136 100 H64 L52 116 C42 130 24 128 24 112 C24 92 36 56 58 56Z" fill={P.pine} />
      <path d="M62 72 V94 M51 83 H73" stroke={P.cream} strokeWidth="7" strokeLinecap="round" />
      <circle cx="132" cy="90" r="7" fill={P.ochre} /><circle cx="148" cy="74" r="7" fill={P.coral} />
      <path d="M100 42 q-12 -14 -2 -22 q10 -6 14 -18" fill="none" stroke={P.ink2} strokeWidth="4" strokeLinecap="round" opacity="0" />
    </Tile>
  ),
  film: () => (
    <Tile>
      <rect x="44" y="66" width="112" height="66" fill={P.ink2} />
      <path d="M40 40 L150 22 L156 50 L46 68Z" fill={P.cream} />
      <path d="M62 37 L76 62 M92 32 L106 57 M122 27 L136 52" stroke={P.ink2} strokeWidth="11" />
      <path d="M58 86 H142 M58 104 H116" stroke={P.ochre} strokeWidth="6" strokeLinecap="round" />
    </Tile>
  ),
  robot: () => (
    <Tile>
      <path d="M100 18 V36" stroke={P.ink2} strokeWidth="6" /><circle cx="100" cy="16" r="8" fill={P.coral} />
      <rect x="58" y="36" width="84" height="60" rx="12" fill={P.sage} />
      <circle cx="82" cy="64" r="11" fill={P.cream} /><circle cx="118" cy="64" r="11" fill={P.cream} />
      <circle cx="84" cy="64" r="5" fill={P.ink} /><circle cx="120" cy="64" r="5" fill={P.ink} />
      <rect x="70" y="102" width="60" height="34" fill={P.pine} />
      <Limb d="M70 110 L46 124 M130 110 L154 124" w={10} c={P.ink2} />
    </Tile>
  ),
  tent: () => (
    <Tile>
      <Pine x={154} y={118} s={0.9} />
      <path d="M26 128 L92 40 L158 128Z" fill={P.ochre} />
      <path d="M92 40 L72 128 H112Z" fill={P.bark} />
      <path d="M20 128 H176" stroke={P.leaf} strokeWidth="8" strokeLinecap="round" />
    </Tile>
  ),
  ship: () => (
    <Tile>
      <rect x="86" y="30" width="28" height="40" fill={P.brick} />
      <rect x="62" y="62" width="88" height="30" fill={P.cream} />
      <path d="M36 88 H168 L148 122 H56Z" fill={P.deep} />
      <path d="M30 128 q18 -10 36 0 t36 0 t36 0 t36 0" fill="none" stroke={P.sage} strokeWidth="6" strokeLinecap="round" />
    </Tile>
  ),
  dog: () => (
    <Tile>
      <path d="M74 132 C66 96 76 72 96 64 L132 72 C146 96 146 116 142 132Z" fill={P.ochre} />
      <path d="M142 118 q28 -6 26 -32" fill="none" stroke={P.ochre} strokeWidth="11" strokeLinecap="round" />
      <path d="M58 42 C72 26 104 28 114 44 C120 62 108 76 90 78 C70 80 52 62 58 42Z" fill={P.sun} />
      <path d="M64 42 C52 44 46 62 54 74 C64 72 68 58 70 44Z" fill={P.wood} />
      <path d="M110 40 C122 44 126 60 118 72 C110 70 106 56 104 42Z" fill={P.wood} />
      <circle cx="96" cy="66" r="6" fill={P.ink} /><circle cx="76" cy="52" r="3.5" fill={P.ink} /><circle cx="98" cy="50" r="3.5" fill={P.ink} />
      <path d="M78 90 H124" stroke={P.coral} strokeWidth="9" />
    </Tile>
  ),
  ambulance: () => (
    <Tile>
      <path d="M26 54 H124 V118 H26Z" fill={P.white} />
      <path d="M124 70 H152 L174 94 V118 H124Z" fill={P.cream} />
      <path d="M134 78 H150 L162 92 H134Z" fill={P.pale} />
      <path d="M26 96 H174" stroke={P.coral} strokeWidth="8" />
      <path d="M74 64 V90 M61 77 H87" stroke={P.coral} strokeWidth="8" />
      <rect x="62" y="42" width="24" height="12" fill={P.ochre} />
      <circle cx="58" cy="120" r="14" fill={P.ink} /><circle cx="142" cy="120" r="14" fill={P.ink} />
      <circle cx="58" cy="120" r="5" fill={P.sand} /><circle cx="142" cy="120" r="5" fill={P.sand} />
    </Tile>
  ),
  ball: () => (
    <Tile>
      <circle cx="94" cy="76" r="52" fill={P.white} stroke={P.ink2} strokeWidth="4" />
      <path d="M94 54 L115 70 L107 94 H81 L73 70Z" fill={P.ink2} />
      <path d="M94 54 V26 M115 70 L142 60 M107 94 L124 118 M81 94 L64 118 M73 70 L46 60" stroke={P.ink2} strokeWidth="4" />
      <path d="M154 134 L166 92 L178 134Z" fill={P.coral} />
      <path d="M149 134 H183" stroke={P.coral} strokeWidth="6" strokeLinecap="round" />
    </Tile>
  ),
  design: () => (
    <Tile>
      <path d="M36 128 V40 L124 128Z" fill={P.ochre} />
      <path d="M52 112 V78 L86 112Z" fill="var(--wash)" />
      <g transform="rotate(38 130 74)">
        <rect x="118" y="14" width="26" height="92" fill={P.coral} />
        <rect x="118" y="14" width="26" height="14" fill={P.ink2} />
        <path d="M118 106 H144 L131 132Z" fill={P.sand} />
      </g>
    </Tile>
  ),
  pot: () => (
    <Tile>
      <path d="M78 44 q-10 -12 0 -22 M102 44 q-10 -12 0 -22 M126 44 q-10 -12 0 -22" fill="none" stroke={P.sage} strokeWidth="6" strokeLinecap="round" />
      <path d="M48 62 H152 V112 C152 130 48 130 48 112Z" fill={P.brick} />
      <rect x="40" y="54" width="120" height="13" rx="5" fill={P.ink2} />
      <path d="M48 80 H26 M152 80 H174" stroke={P.ink2} strokeWidth="9" strokeLinecap="round" />
    </Tile>
  ),
  heart: () => (
    <Tile>
      <path d="M100 130 C50 96 34 74 42 50 C50 26 86 24 100 50 C114 24 150 26 158 50 C166 74 150 96 100 130Z" fill={P.coral} />
      <path d="M100 58 V96 M81 77 H119" stroke={P.cream} strokeWidth="11" />
    </Tile>
  ),
  house: () => (
    <Tile>
      <path d="M50 76 H150 V130 H50Z" fill={P.cream} />
      <path d="M36 80 L100 26 L164 80Z" fill={P.brick} />
      <path d="M100 118 C80 104 72 96 76 88 C80 80 94 80 100 90 C106 80 120 80 124 88 C128 96 120 104 100 118Z" fill={P.coral} />
    </Tile>
  ),
  apple: () => (
    <Tile>
      <rect x="46" y="118" width="108" height="14" fill={P.pine} />
      <rect x="56" y="104" width="88" height="14" fill={P.ochre} />
      <path d="M100 48 C72 30 50 50 58 80 C64 100 80 106 100 98 C120 106 136 100 142 80 C150 50 128 30 100 48Z" fill={P.coral} />
      <path d="M100 48 C100 36 106 28 116 24 M102 40 C112 30 124 34 128 40 C118 48 108 46 102 40Z" fill={P.leaf} stroke={P.bark} strokeWidth="3" />
    </Tile>
  ),
  gear: () => (
    <Tile>
      <g transform="translate(100 76)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <rect key={r} x="-11" y="-60" width="22" height="26" fill={P.sage} transform={`rotate(${r})`} />)}
        <circle r="44" fill={P.sage} /><circle r="19" fill="var(--wash)" />
      </g>
      <circle cx="154" cy="118" r="17" fill={P.ochre} /><circle cx="154" cy="118" r="7" fill="var(--wash)" />
    </Tile>
  ),
  laptop: () => (
    <Tile>
      <rect x="50" y="36" width="100" height="72" fill={P.ink2} />
      <rect x="58" y="44" width="84" height="56" fill={P.deep} />
      <path d="M68 58 h24 M68 72 h44 M68 86 h30" stroke={P.ochre} strokeWidth="5" strokeLinecap="round" />
      <path d="M32 112 H168 L176 126 H24Z" fill={P.tan} />
    </Tile>
  ),
  flask: () => (
    <Tile>
      <path d="M84 24 H116 V62 L150 122 C154 132 148 136 140 136 H60 C52 136 46 132 50 122 L84 62Z" fill={P.pale} />
      <path d="M68 96 H132 L150 122 C154 132 148 136 140 136 H60 C52 136 46 132 50 122Z" fill={P.moss} />
      <rect x="78" y="18" width="44" height="11" rx="4" fill={P.ink2} />
      <circle cx="88" cy="114" r="6" fill={P.cream} /><circle cx="114" cy="106" r="4" fill={P.cream} />
    </Tile>
  ),
  chart: () => (
    <Tile>
      <rect x="44" y="92" width="26" height="40" fill={P.sage} />
      <rect x="86" y="68" width="26" height="64" fill={P.pine} />
      <rect x="128" y="40" width="26" height="92" fill={P.ochre} />
      <path d="M40 76 L90 44 L120 30" fill="none" stroke={P.coral} strokeWidth="6" strokeLinecap="round" />
    </Tile>
  ),
  scales: () => (
    <Tile>
      <path d="M100 22 V126 M68 130 H132 M44 42 H156" stroke={P.bark} strokeWidth="8" strokeLinecap="round" />
      <path d="M44 42 L22 92 M44 42 L66 92 M156 42 L134 92 M156 42 L178 92" stroke={P.bark} strokeWidth="3" />
      <path d="M18 92 H70 C68 114 20 114 18 92Z" fill={P.ochre} />
      <path d="M130 92 H182 C180 114 132 114 130 92Z" fill={P.ochre} />
    </Tile>
  ),
  talk: () => (
    <Tile>
      <path d="M36 34 H124 V90 H74 L52 112 V90 H36Z" fill={P.sage} />
      <path d="M92 66 H168 V116 H154 V136 L134 116 H92Z" fill={P.ochre} />
      <path d="M52 52 H108 M52 70 H90" stroke={P.cream} strokeWidth="6" strokeLinecap="round" />
    </Tile>
  ),
  book: () => (
    <Tile>
      <path d="M100 48 C80 32 50 32 28 40 V122 C50 114 80 114 100 130 C120 114 150 114 172 122 V40 C150 32 120 32 100 48Z" fill={P.cream} />
      <path d="M100 48 V130" stroke={P.tan} strokeWidth="5" />
      <path d="M46 62 C60 58 74 60 86 66 M46 82 C60 78 74 80 86 86 M154 62 C140 58 126 60 114 66 M154 82 C140 78 126 80 114 86" fill="none" stroke={P.sage} strokeWidth="5" strokeLinecap="round" />
      <path d="M28 122 C50 114 80 114 100 130 C120 114 150 114 172 122 V132 C150 124 120 124 100 140 C80 124 50 124 28 132Z" fill={P.brick} />
    </Tile>
  ),
  column: () => (
    <Tile>
      <path d="M38 34 L100 12 L162 34 V44 H38Z" fill={P.sand} />
      {[52, 92, 132].map((x) => <rect key={x} x={x} y="46" width="16" height="72" fill={P.cream} />)}
      <rect x="34" y="120" width="132" height="14" fill={P.tan} />
    </Tile>
  ),
  note: () => (
    <Tile>
      <path d="M78 106 V40 L148 26 V94" fill="none" stroke={P.ink2} strokeWidth="9" />
      <path d="M78 58 L148 44" stroke={P.ink2} strokeWidth="13" />
      <ellipse cx="60" cy="108" rx="24" ry="19" fill={P.coral} />
      <ellipse cx="130" cy="96" rx="24" ry="19" fill={P.ochre} />
    </Tile>
  ),
  leaf: () => (
    <Tile>
      <path d="M44 124 C34 66 84 26 162 26 C168 96 118 136 44 124Z" fill={P.leaf} />
      <path d="M36 138 C62 100 96 72 132 54 M84 88 V62 M84 88 L118 96" fill="none" stroke={P.deep} strokeWidth="6" strokeLinecap="round" />
    </Tile>
  ),
  suitcase: () => (
    <Tile>
      <path d="M76 52 V32 H124 V52" fill="none" stroke={P.bark} strokeWidth="8" />
      <rect x="36" y="52" width="128" height="78" fill={P.brick} />
      <path d="M62 52 V130 M138 52 V130" stroke={P.bark} strokeWidth="8" />
      <circle cx="100" cy="90" r="16" fill={P.ochre} />
    </Tile>
  ),
  wrench: () => (
    <Tile>
      <g transform="rotate(42 100 76)">
        <rect x="88" y="42" width="24" height="98" fill={P.sage} />
        <path d="M80 10 C70 22 70 44 84 52 H116 C130 44 130 22 120 10 V30 H80Z" fill={P.sage} />
      </g>
      <g transform="rotate(-42 100 76)">
        <rect x="92" y="10" width="16" height="74" fill={P.tan} />
        <rect x="84" y="84" width="32" height="50" fill={P.brick} />
      </g>
    </Tile>
  ),
};

export type MiniName = keyof typeof MINIS;

export function Mini({ name }: { name: MiniName }) {
  const Art = MINIS[name];
  return <Art />;
}

export const THEME_MINI: Record<string, MiniName> = {
  spill: "game", film: "film", framtid: "robot", ute: "tent", hav: "ship", dyr: "dog", beredskap: "ambulance", sport: "ball", design: "design", mat: "pot",
};

export const SECTION_MINI: Record<string, MiniName> = {
  "Helse": "heart", "Omsorg og sosialt arbeid": "house", "Lærer og pedagogikk": "apple", "Teknologi og ingeniør": "gear", "IT og data": "laptop", "Realfag": "flask",
  "Økonomi og ledelse": "chart", "Jus og politi": "scales", "Samfunn": "talk", "Språk og litteratur": "book", "Historie, religion og filosofi": "column",
  "Kunst, musikk og scene": "note", "Film, medier og design": "film", "Idrett og friluftsliv": "ball", "Natur, landbruk og hav": "leaf", "Reiseliv": "suitcase", "Fagskole": "wrench",
};
