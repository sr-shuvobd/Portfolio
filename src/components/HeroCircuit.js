import styles from "./HeroCircuit.module.css";

// Each trace starts under the portrait and ends at a small contact point.
const traces = [
  ["M290 196 V124 L256 90 H172", 172, 90],
  ["M364 193 V82 L406 40", 406, 40],
  ["M494 195 V140 L534 100 H635", 635, 100],
  ["M592 302 H696 L742 256 V190", 742, 190],
  ["M600 406 H732", 732, 406],
  ["M592 474 H678 L724 520 V598", 724, 598],
  ["M528 564 V631 L571 674 H642", 642, 674],
  ["M408 560 V706", 408, 706],
  ["M338 565 V632 L304 666 H212", 212, 666],
  ["M206 463 H106 L58 511", 58, 511],
  ["M206 366 H76", 76, 366],
  ["M210 300 H138 L96 258 V191", 96, 191],
];

export default function HeroCircuit() {
  return (
    <svg aria-hidden="true" viewBox="0 0 800 760" className={styles.circuit}>
      {traces.map(([path, x, y], index) => (
        <g key={path} style={{ animationDelay: `-${(index * 1.7) % 6}s` }}>
          <path d={path} opacity=".21" />
          <path d={path} pathLength="1" className={styles.signal} />
          <circle cx={x} cy={y} r="3.5" fill="#070e24" opacity=".65" />
          <circle cx={x} cy={y} r="3" className={styles.node} />
        </g>
      ))}
    </svg>
  );
}
