import type { CSSProperties, ReactNode } from "react";

/* Line drawings for the "How I work" section. They follow the theme through
   the colour tokens in globals.css: ink is the text colour, data is blue,
   go is green, warn is yellow and stop is red. All of them are decoration;
   the text beside each one says the same thing. */

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

function Drawing({
  box = "0 0 640 360",
  className = "h-auto w-full",
  children,
}: {
  box?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={box}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/* ── The loop: what happens to one change ─────────────────────── */

/** Step 1 is the list of tests, step 3 is the same list with its results */
function TestSheet({ checked }: { checked?: boolean }) {
  return (
    <g>
      <path d="M-38 -54 H20 L38 -36 V54 H-38 Z" className="fill-panel" />
      <path d="M20 -54 V-36 H38" />
      {[-18, 8, 34].map((y, i) => (
        <g key={y}>
          <rect x={-26} y={y - 8} width={16} height={16} rx={3} className="stroke-soft" strokeWidth={2.5} />
          <path d={`M0 ${y} H${[24, 16, 24][i]}`} className="stroke-rule" />
          {checked && (
            <path
              d={`M-23 ${y} l4 5 l9 -12`}
              className="loop-pop stroke-go"
              strokeWidth={4}
              style={at([3.3, 3.6, 6.6][i])}
            />
          )}
        </g>
      ))}
      {checked && (
        <path d="M-24 28 l12 12 M-12 28 l-12 12" className="loop-cross stroke-stop" strokeWidth={4} />
      )}
    </g>
  );
}

function CodeWindow() {
  return (
    <g>
      <rect x={-60} y={-42} width={120} height={84} rx={10} className="fill-panel" />
      <path d="M-44 -24 l9 7 l-9 7" className="stroke-go" />
      <path d="M-24 -17 H12" pathLength={1} className="loop-type" style={at(1.4)} />
      <path d="M-44 4 H-10 M2 4 H34" pathLength={1} className="loop-type" style={at(1.8)} />
      <path d="M-44 24 H4" pathLength={1} className="loop-type stroke-rule" style={at(2.2)} />
      <path d="M18 24 H40" pathLength={1} className="loop-type stroke-go" style={at(5.2)} />
    </g>
  );
}

/** The second AI model. It wears glasses, because it is there to read. */
function Reviewer() {
  return (
    <g transform="translate(50 26)">
      <path d="M0 -20 V-30" />
      <circle cy={-33} r={3} fill="currentColor" stroke="none" />
      <rect x={-26} y={-20} width={52} height={40} rx={12} className="fill-panel" />
      <circle cx={-10} r={7.5} strokeWidth={2.5} />
      <circle cx={10} r={7.5} strokeWidth={2.5} />
      <path d="M-2.5 -1 h5" strokeWidth={2.5} />
    </g>
  );
}

function Decider() {
  return (
    <g>
      <path d="M-40 54 C-40 -24 40 -24 40 54 Z" className="fill-panel" />
      <circle cy={-34} r={20} className="fill-panel" />
      <g className="loop-pop" style={at(7.4)}>
        <circle cx={36} cy={24} r={16} className="fill-go stroke-panel" />
        <path d="M29 24 l5 6 l10 -12" className="stroke-panel" strokeWidth={4} />
      </g>
    </g>
  );
}

/** The product: every accepted change is one more layer */
function Product() {
  return (
    <g>
      {[44, 22, 0].map((y) => (
        <rect key={y} x={-44} y={y - 8} width={88} height={16} rx={6} className="fill-panel" />
      ))}
      <rect x={-44} y={-30} width={88} height={16} rx={6} className="loop-land fill-go stroke-go" style={at(8.2)} />
    </g>
  );
}

export const stepDrawings: ReactNode[] = [
  <TestSheet key="tests" />,
  <CodeWindow key="code" />,
  <g key="check">
    <TestSheet checked />
    <Reviewer />
  </g>,
  <Decider key="person" />,
];

/** One step on its own, for phones */
export function StepDrawing({ step }: { step: number }) {
  return (
    <Drawing box="-64 -60 148 120" className="relative h-auto w-24">
      {stepDrawings[step]}
    </Drawing>
  );
}

/** All four steps in one line, for wide screens. The columns of text below
    start at 0, 275, 550 and 825. */
export function LoopDrawing() {
  return (
    <Drawing box="0 0 1100 214">
      <path d="M44 150 H1010" className="stroke-rule" />
      {/* Not good enough: back to step 2 */}
      <path d="M592 86 C592 18 336 18 336 96" className="stroke-stop" strokeDasharray="9 9" />
      <path d="M326 86 L336 98 L346 86" className="stroke-stop" />
      <g className="fill-soft font-light" stroke="none" fontSize={18} textAnchor="middle">
        <text x={464} y={76}>Not good enough?</text>
        <text x={464} y={98}>Back it goes.</text>
      </g>
      <circle r={9} className="loop-token" stroke="none" />
      {[42, 336, 590, 868].map((x, step) => (
        <g key={x} transform={`translate(${x} 150)`}>
          {stepDrawings[step]}
        </g>
      ))}
      <g transform="translate(1050 150)">
        <Product />
      </g>
    </Drawing>
  );
}

/* ── One drawing for each claim ───────────────────────────────── */

const Server = ({ x, y, w = 104, h = 64, dashed }: { x: number; y: number; w?: number; h?: number; dashed?: boolean }) => (
  <g className={dashed ? "stroke-soft" : undefined}>
    <rect x={x} y={y} width={w} height={h} rx={10} className="fill-panel" strokeDasharray={dashed ? "8 8" : undefined} />
    <circle cx={x + 20} cy={y + h / 2} r={6} className={dashed ? "fill-soft" : "fill-go"} stroke="none" />
    <path d={`M${x + 38} ${y + h / 2 - 9} H${x + w - 18} M${x + 38} ${y + h / 2 + 9} H${x + w - 32}`} className="stroke-rule" />
  </g>
);

/** The site keeps working while its internet connection is cut */
export const UptimeDrawing = () => (
  <Drawing>
    <path d="M44 312 V132 L108 84 V132 L172 84 V132 L236 84 V132 H436 V312 Z" />
    <rect x={76} y={176} width={48} height={30} rx={7} />
    <path d="M124 186 l18 -9 v28 l-18 -9 M98 206 v16 H78" />
    <path d="M152 191 H206" className="draw-flow stroke-data" />
    <Server x={212} y={160} />
    <path d="M324 191 H350" className="draw-flow stroke-data" />
    <rect x={356} y={168} width={56} height={42} rx={6} />
    <path d="M368 196 l10 -10 l8 6 l14 -14 M384 210 v12 M372 222 h24" />
    <path d="M264 226 V248" className="stroke-soft" strokeDasharray="6 8" />
    <Server x={212} y={250} h={44} dashed />
    <path d="M436 191 H478 M520 191 H562 V152" className="stroke-rule" />
    <path d="M489 181 l20 20 M509 181 l-20 20" className="stroke-stop" strokeWidth={5} />
    <path d="M522 150 a25 25 0 0 1 2 -50 a38 38 0 0 1 72 -8 a29 29 0 0 1 6 58 Z" />
  </Drawing>
);

/** One line from the machine to the screen, through everything between */
export const NetworkDrawing = () => (
  <Drawing>
    <path d="M462 44 V320" className="stroke-rule" strokeDasharray="4 12" />
    <path d="M86 190 V118 Q86 106 98 106 H346 Q358 106 358 118 V236 Q358 248 370 248 H536 Q548 248 548 236 V160" className="draw-flow stroke-data" strokeWidth={4} />
    <rect x={36} y={214} width={100} height={64} rx={12} className="fill-panel" />
    <path d="M58 228 v36 M76 228 v36 M94 228 v36 M112 228 v36" className="stroke-rule" />
    <path d="M136 246 h22 M52 278 v14 h68 v-14" />
    <circle cx={86} cy={200} r={14} className="fill-panel" />
    <path d="M86 200 l6 -6" />
    <rect x={176} y={80} width={108} height={52} rx={10} className="fill-panel" />
    {[194, 214, 234, 254].map((x) => (
      <rect key={x} x={x} y={100} width={12} height={12} rx={2} strokeWidth={2.5} />
    ))}
    <Server x={306} y={214} />
    <path d="M453 238 v-8 a9 9 0 0 1 18 0 v8" />
    <rect x={445} y={238} width={34} height={28} rx={5} fill="#F2BD42" />
    <rect x={494} y={72} width={112} height={82} rx={10} className="fill-panel" />
    <path d="M494 92 H606" />
    <path d="M510 136 l18 -18 l16 10 l24 -22 l20 12" className="stroke-go" />
  </Drawing>
);

/** The laptop is closed and the small computers still have work */
export const NightDrawing = () => (
  <Drawing>
    <path d="M168 74 a46 46 0 1 0 38 72 a38 38 0 0 1 -38 -72 Z" className="stroke-warn" />
    <path d="M92 84 v12 M86 90 h12 M232 92 v12 M226 98 h12 M96 178 v10 M91 183 h10" className="stroke-soft" strokeWidth={2.5} />
    <rect x={76} y={260} width={164} height={16} rx={8} />
    <path d="M44 280 H272" />
    <path d="M252 262 H316 M316 96 V272 M316 96 H348 M316 184 H348 M316 272 H348" className="stroke-rule" strokeDasharray="6 9" />
    {[96, 184, 272].map((y, i) => (
      <g key={y}>
        <rect x={354} y={y - 32} width={246} height={64} rx={14} className="fill-panel" />
        <circle cx={382} cy={y} r={7} className="draw-pulse fill-go" stroke="none" style={at(i * 0.5)} />
        <path d={`M412 ${y} H572`} className="stroke-rule opacity-40" strokeWidth={9} />
        <path
          d={`M412 ${y} H572`}
          pathLength={1}
          className="draw-work"
          strokeWidth={9}
          style={{ strokeDashoffset: [0.25, 0.6, 0.4][i], animationDuration: `${[7, 11, 9][i]}s` }}
        />
      </g>
    ))}
  </Drawing>
);

/** LogPup's workload bars: yellow from 80 %, red above 100 % */
export const WorkloadDrawing = () => (
  <Drawing>
    <path d="M496 44 V316" strokeDasharray="4 10" className="stroke-soft" />
    {[
      { width: 210, colour: "" },
      { width: 268, colour: "" },
      { width: 334, colour: "stroke-warn" },
      { width: 448, colour: "stroke-stop" },
    ].map(({ width, colour }, i) => {
      const y = 78 + i * 68;
      return (
        <g key={width}>
          <circle cx={64} cy={y - 9} r={10} />
          <path d={`M44 ${y + 20} c0 -22 40 -22 40 0 Z`} />
          <path d={`M120 ${y + 4} H496`} className="stroke-rule opacity-40" strokeWidth={18} />
          <path d={`M120 ${y + 4} h${width}`} pathLength={1} className={`draw-grow ${colour}`} strokeWidth={18} style={at(i * 0.12)} />
        </g>
      );
    })}
  </Drawing>
);

/** A tangle goes into the explanation and three simple parts come out */
export const TeachingDrawing = () => (
  <Drawing>
    <path
      d="M24 206 C40 96 158 92 152 176 C146 252 46 250 66 176 C86 104 204 128 188 206 C174 268 92 262 108 200 C122 146 190 158 236 178"
      pathLength={1}
      className="draw-grow"
    />
    <path d="M404 178 H606" pathLength={1} className="draw-grow stroke-go" style={at(0.7)} />
    <path d="M256 92 H384 Q408 92 408 116 V226 Q408 250 384 250 H316 L284 286 V250 H256 Q232 250 232 226 V116 Q232 92 256 92 Z" className="fill-panel" />
    <path d="M262 136 H378 M262 170 H378 M262 204 H332" className="stroke-rule" />
    {[456, 526, 596].map((x) => (
      <rect key={x} x={x - 20} y={158} width={40} height={40} rx={9} className="fill-panel stroke-go" />
    ))}
  </Drawing>
);

/** Two servers with a Raspberry Pi as the third vote, a robot and a lamp */
export const HobbyDrawing = () => (
  <Drawing>
    <path d="M156 112 H270" className="draw-flow stroke-data" />
    <path d="M100 150 V262 H156 M326 150 V262 H270" className="stroke-rule" strokeDasharray="6 9" />
    <Server x={44} y={82} w={112} />
    <Server x={270} y={82} w={112} />
    <rect x={158} y={230} width={112} height={68} rx={8} className="fill-panel" />
    <path d="M174 244 h56" strokeDasharray="1 9" />
    <rect x={186} y={258} width={26} height={26} rx={3} />
    <path d="M250 246 h28 v14 h-28 Z M250 270 h28 v14 h-28 Z" className="fill-panel" />
    <path d="M206 206 l7 8 l13 -16" className="stroke-go" strokeWidth={5} />
    <path d="M556 24 V62" />
    <path d="M540 62 h32 v14 h-32 Z" />
    <path d="M540 78 a30 30 0 1 0 32 0 Z" className="draw-pulse" fill="#F2BD42" />
    <path d="M502 104 h-14 M610 104 h14 M514 140 l-10 10 M598 140 l10 10" className="stroke-warn" />
    <path d="M500 188 v-14" />
    <circle cx={500} cy={170} r={4} fill="currentColor" stroke="none" />
    <rect x={446} y={188} width={108} height={74} rx={20} className="fill-panel" />
    <circle cx={480} cy={224} r={8} className="fill-go" stroke="none" />
    <circle cx={520} cy={224} r={8} className="fill-go" stroke="none" />
    <path d="M462 262 v16 h76 v-16" />
    <circle cx={470} cy={296} r={16} className="fill-panel" />
    <circle cx={530} cy={296} r={16} className="fill-panel" />
  </Drawing>
);
