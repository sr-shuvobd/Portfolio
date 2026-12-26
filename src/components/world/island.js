// Coordinates are percentages of the illustrated playfield, measured at the player's feet.
export const spawn = { x: 50, y: 66 };
export const places = [
  { id: "frontend", name: "Frontend", x: 32, y: 56 },
  { id: "backend", name: "Backend", x: 70, y: 56 },
  { id: "languages", name: "Languages", x: 33, y: 79 },
  { id: "tools", name: "Tools", x: 68, y: 79 },
];

export const controls = {
  arrowup: [0, -1], w: [0, -1],
  arrowdown: [0, 1], s: [0, 1],
  arrowleft: [-1, 0], a: [-1, 0],
  arrowright: [1, 0], d: [1, 0],
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

export function onGround(x, y) {
  // Keep the avatar inside the island, clear of the roofs and front cliff.
  const width = clamp(11 + (y - 49) * 1.5, 10, 20);
  return { x: clamp(x, 50 - width, 50 + width), y: clamp(y, 49, 81) };
}

export function nearPlace(point) {
  return places.find(({ x, y }) => Math.hypot((point.x - x) * 1.2, point.y - y) < 10);
}

export function movePlayer(point, keys, target, seconds, ratio) {
  let dx = 0, dy = 0;
  if (target) {
    dx = (target.x - point.x) * ratio;
    dy = target.y - point.y;
  } else {
    for (const key of keys) {
      dx += controls[key][0];
      dy += controls[key][1];
    }
  }
  const distance = Math.hypot(dx, dy);
  const step = (target ? 65 : 32) * Math.min(1, ratio) * seconds;
  if (target && distance <= step) return { x: target.x, y: target.y, arrived: true };
  if (!distance) return point;
  return onGround(point.x + dx / distance * step / ratio, point.y + dy / distance * step);
}
