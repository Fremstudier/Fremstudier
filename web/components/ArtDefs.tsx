// Shared SVG filters for the watercolour texture used by every illustration.
export function ArtDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="wc" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves={3} seed={7} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={38} result="d" />
          <feGaussianBlur in="d" stdDeviation={1.6} result="b" />
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={3} result="g" />
          <feColorMatrix in="g" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.5 1.2" result="gm" />
          <feComposite in="b" in2="gm" operator="in" result="sp" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="sp" />
          </feMerge>
        </filter>
        <filter id="edge" x="-3%" y="-3%" width="106%" height="106%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={5} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={5} />
        </filter>
        <filter id="soft" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation={14} />
        </filter>
        <filter id="wave" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="turbulence" baseFrequency="0.004 0.08" numOctaves={1} seed={2} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={22} />
          <feGaussianBlur stdDeviation={1.2} />
        </filter>
      </defs>
    </svg>
  );
}
