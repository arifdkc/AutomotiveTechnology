import { useEffect, useState } from 'react';
import styles from './engine.module.css';

// Çizim ölçüleri (SVG birimi)
const CRANK = { x: 280, y: 500, radius: 58 };
const ROD_LENGTH = 170;
const CHAMBER_TOP = 214;
const PISTON_CROWN = 44; // piston pimi ile piston tepesi arası
const VALVE_LIFT = 13;
const DEGREES_PER_MS = 0.12;

const STROKES = [
  { name: 'Emme', desc: 'Emme supabı açık. Piston aşağı inerken silindire taze dolgu girer.', color: '#cfe3ee' },
  { name: 'Sıkıştırma', desc: 'İki supap da kapalı. Piston yukarı çıkarken dolguyu sıkıştırır.', color: '#93bcd3' },
  { name: 'Yanma', desc: 'Buji ateşler, genişleyen gaz pistonu aşağı iter. İşin üretildiği zaman budur.', color: '#f3a48f' },
  { name: 'Egzoz', desc: 'Egzoz supabı açık. Yukarı çıkan piston yanmış gazı dışarı atar.', color: '#c4c8c8' },
];

const LABELS = [
  { text: 'Buji', x: 280, y: 44, anchor: 'middle', line: 'M280 52V92' },
  { text: 'Emme supabı', x: 118, y: 92, anchor: 'end', line: 'M126 87H228' },
  { text: 'Egzoz supabı', x: 442, y: 92, anchor: 'start', line: 'M434 87H332' },
  { text: 'Silindir', x: 442, y: 330, anchor: 'start', line: 'M434 325H368' },
  { text: 'Biyel kolu', x: 442, y: 470, anchor: 'start', line: 'M434 465H400L306 430' },
  { text: 'Krank mili', x: 442, y: 560, anchor: 'start', line: 'M434 555H400L294 508' },
];

const round = (value) => Math.round(value * 100) / 100;

const Valve = ({ x, lift }) => (
  <g transform={`translate(0 ${round(lift)})`}>
    <path d={`M${x} 88V205`} strokeWidth="7" />
    <path d={`M${x - 19} 214L${x - 5} 203H${x + 5}L${x + 19} 214Z`} className={styles.ink} stroke="none" />
    <path d={`M${x - 13} 88H${x + 13}`} strokeWidth="6" />
  </g>
);

const Drawing = ({ angle, stroke }) => {
  const theta = (angle * Math.PI) / 180;
  const pinX = CRANK.x + CRANK.radius * Math.sin(theta);
  const pinY = CRANK.y - CRANK.radius * Math.cos(theta);
  const pistonY = pinY - Math.sqrt(ROD_LENGTH ** 2 - (pinX - CRANK.x) ** 2);
  const rodAngle = (-Math.atan2(pinX - CRANK.x, pinY - pistonY) * 180) / Math.PI;
  const lift = VALVE_LIFT * Math.sin(((angle % 180) * Math.PI) / 180);

  return (
    <svg viewBox="-20 20 600 610" role="img" aria-label="Dört zamanlı motorun kesit çizimi" className={styles.drawing}>
      <defs>
        <pattern id="motor-tarama" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="9" height="9" fill="#fff" />
          <path d="M0 0V9" stroke="#14202b" strokeWidth="2" />
        </pattern>
      </defs>
      <g stroke="#14202b" strokeWidth="2.5" fill="#fff">
        <path d="M280 60V620M150 500H410" strokeWidth="1" strokeDasharray="18 5 4 5" opacity=".55" />
        <path d="M205 214H355V430H205Z" stroke="none" />
        <path d="M185 400V430C150 445 172 470 170 500A110 110 0 0 0 390 500C388 470 410 445 375 430V400" />
        <rect
          x="207" y={CHAMBER_TOP} width="146"
          height={round(Math.max(0, pistonY - PISTON_CROWN - CHAMBER_TOP))}
          fill={STROKES[stroke].color} stroke="none"
        />
        <g fill="url(#motor-tarama)">
          <path d="M181 214H205V420H181ZM355 214H379V420H355Z" />
          <path d="M170 214V130H228C230 165 226 190 223 214ZM390 214V130H332C330 165 334 190 337 214ZM264 214C262 190 256 165 254 130H306C304 165 298 190 296 214Z" />
        </g>
        <path d="M273 96H287V150H292V204H268V150H273Z" />
        <path d="M280 204V216" />
        <Valve x={243.5} lift={stroke === 0 ? lift : 0} />
        <Valve x={316.5} lift={stroke === 3 ? lift : 0} />
        <path
          d="M262 500L266 442A15 15 0 0 1 294 442L298 500L334 520A62 62 0 0 1 226 520Z"
          transform={`rotate(${round(angle)} ${CRANK.x} ${CRANK.y})`} fill="#d3dcdd"
        />
        <g transform={`translate(${CRANK.x} ${round(pistonY)})`}>
          <path d="M-73 -44H73V34H30C26 10 -26 10 -30 34H-73Z" fill="#e2401b" />
          <path d="M-73 -32H73M-73 -22H73M-73 -12H73" />
        </g>
        <g transform={`translate(${CRANK.x} ${round(pistonY)}) rotate(${round(rodAngle)})`}>
          <path d="M-10 0L-15 170H15L10 0Z" />
          <circle r="17" />
          <circle r="8" className={styles.ink} stroke="none" />
          <circle cy={ROD_LENGTH} r="25" />
          <circle cy={ROD_LENGTH} r="13" fill="#d3dcdd" />
        </g>
        <circle cx={CRANK.x} cy={CRANK.y} r="16" />
        <circle cx={CRANK.x} cy={CRANK.y} r="4" className={styles.ink} stroke="none" />
      </g>
      <g className={styles.labels}>
        {LABELS.map(({ text, x, y, anchor, line }) => (
          <g key={text}>
            <path d={line} />
            <text x={x} y={y} textAnchor={anchor}>{text}</text>
          </g>
        ))}
        <path d="M100 228H176M100 344H176M112 228V344M108 236L112 228L116 236M108 336L112 344L116 336" />
        <text x="98" y="291" textAnchor="end">Strok</text>
      </g>
    </svg>
  );
};

// Krank açısıyla çalışan dört zamanlı motor kesiti.
// detailed: adım düğmesi ve hız ayarı da gösterilir (simülasyon sayfası)
const Engine = ({ detailed = false }) => {
  const [angle, setAngle] = useState(420);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const stroke = Math.floor(angle / 180);

  useEffect(() => {
    if (!running) return;
    let frame;
    let last = performance.now();
    const step = (now) => {
      const elapsed = Math.max(0, Math.min(50, now - last));
      last = now;
      setAngle((current) => (current + elapsed * DEGREES_PER_MS * speed) % 720);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [running, speed]);

  const stopAt = (next) => {
    setRunning(false);
    setAngle(next);
  };

  return (
    <div className={detailed ? `${styles.engine} ${styles.detailed}` : styles.engine}>
      <Drawing angle={angle} stroke={stroke} />

      <div className={styles.panel}>
        <div className={styles.strokes} role="group" aria-label="Motor zamanı">
          {STROKES.map(({ name }, index) => (
            <button key={name} type="button" aria-pressed={index === stroke} onClick={() => stopAt(index * 180 + 60)}>
              {name}
            </button>
          ))}
        </div>
        <div className={styles.controls}>
          <p className={styles.desc}>{STROKES[stroke].desc}</p>
          <div className={styles.row}>
            <button type="button" className={styles.play} onClick={() => setRunning(!running)}>
              {running ? 'Durdur' : 'Çalıştır'}
            </button>
            <input
              type="range" min="0" max="719" aria-label="Krank açısı"
              value={Math.floor(angle)} onChange={(e) => stopAt(Number(e.target.value))}
            />
            <output className={styles.angle}>{Math.floor(angle)}°</output>
          </div>
          {detailed && (
            <div className={styles.row}>
              <button type="button" className={styles.play} onClick={() => stopAt((angle + 15) % 720)}>+15° ilerlet</button>
              <label className={styles.speed}>
                Hız
                <input
                  type="range" min="0.25" max="4" step="0.25"
                  value={speed} onChange={(e) => setSpeed(Number(e.target.value))}
                />
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Engine;
