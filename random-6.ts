interface Coordinate {
  x: number;
  y: number;
}

function distance(a: Coordinate, b: Coordinate): number {
  return Math.sqrt((b.x - a.x) ** 2 + (b.y - a.y) ** 2);
}

const p1: Coordinate = { x: 3, y: 4 };
const p2: Coordinate = { x: 7, y: 1 };
console.log(`Distance: ${distance(p1, p2)}`);
