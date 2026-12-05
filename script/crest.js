import { Star } from '../src/shapes/star.js';
import { Path } from '../src/path.js';
import { Anchor } from '../src/anchor.js';

function n(x) {
  const v = Math.abs(x) < 1e-9 ? 0 : x;
  return v.toFixed(3);
}

const star = new Star(0, 0, 40, 100, 5);
star.closed = true;
star.curved = true;
star.plot();

const inner = star.vertices[0];
const outer = star.vertices[1];
const last = star.vertices[star.vertices.length - 1];

console.log(
  'tip ' + n(Math.hypot(inner.x, inner.y)) + ' ' + n(Math.hypot(outer.x, outer.y))
);
console.log(
  'handle ' +
    n(inner.controls.left.x) +
    ' ' +
    n(inner.controls.left.y) +
    ' ' +
    n(inner.controls.right.x) +
    ' ' +
    n(inner.controls.right.y)
);
console.log('close ' + n(last.x) + ' ' + n(last.y));

const frame = new Path(
  [
    new Anchor(-50, -30),
    new Anchor(50, -30),
    new Anchor(50, 30),
    new Anchor(-50, 30),
  ],
  true,
  false,
  true
);
frame.closed = true;
frame.curved = true;
frame.plot();
const f = frame.vertices[0];
console.log(
  'frame ' +
    n(f.controls.left.x) +
    ' ' +
    n(f.controls.left.y) +
    ' ' +
    n(f.controls.right.x) +
    ' ' +
    n(f.controls.right.y)
);
