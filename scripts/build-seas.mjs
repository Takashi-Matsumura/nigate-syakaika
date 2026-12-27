// app/data/seas.json を作り直すためのスクリプト(ふだんは実行不要)。
//
// 元データ: dataofjapan/land の japan.topojson(出典: 地球地図日本)
//   https://github.com/dataofjapan/land
// 依存(アプリ本体では使わないため package.json には入れていない):
//   npm i --no-save topojson-client@3 topojson-server@3 topojson-simplify@3
// 使い方: node scripts/build-seas.mjs <japan.topojson> <出力先.json>
//
// 海・湾・海峡と、半島のつけ根の線は、公的に決められた形のデータがないため、
// 地図を見て決めた「およその範囲」。海の形は陸の下にかくので、陸にかかっていてよい。
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

const require = createRequire(join(process.cwd(), "_"));
const { feature, merge } = require("topojson-client");
const { topology } = require("topojson-server");
const { presimplify, simplify } = require("topojson-simplify");

const [src, out] = process.argv.slice(2);

// 東西南北のはしの島まで、別わくを使わずに1枚に入れる
const WIDTH = 1000;
const [WEST, EAST, NORTH, SOUTH] = [121, 155.5, 47.5, 19.6];
const SCALE = WIDTH / (EAST - WEST);
const mercator = (lat) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
const HEIGHT = Math.round((mercator(NORTH) - mercator(SOUTH)) * SCALE);
const project = ([lon, lat]) => [(lon - WEST) * SCALE, (mercator(NORTH) - mercator(lat)) * SCALE];

const area = (ring) => {
  let sum = 0;
  for (let i = 0; i < ring.length; i++) {
    const [a, b] = [ring[i], ring[(i + 1) % ring.length]];
    sum += a[0] * b[1] - b[0] * a[1];
  }
  return Math.abs(sum / 2);
};
const boxOf = (points) => {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};
// 大きく見せる小さな島だけ、こまかく残す
const pathOf = (rings) =>
  rings
    .map((r) => {
      const digits = area(r) < 10 ? 2 : 1;
      return "M" + r.map((p) => p.map((v) => +v.toFixed(digits)).join(",")).join("L") + "Z";
    })
    .join("");

// 角をまるめて、およその範囲らしく見せる
const smoothPath = (ring) => {
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const f = (p) => p.map((v) => +v.toFixed(1)).join(",");
  return ring.reduce(
    (d, p, i) => d + `Q${f(p)} ${f(mid(p, ring[(i + 1) % ring.length]))}`,
    "M" + f(mid(ring.at(-1), ring[0])),
  ) + "Z";
};

const raw = JSON.parse(readFileSync(src, "utf8"));
const land = merge(raw, raw.objects.japan.geometries).coordinates;

// 島を選ぶための、島の中か、すぐ近くの地点(経度, 緯度)
const ISLANDS = {
  601: [[138.5, 36.5]],
  602: [[143, 43.3]],
  603: [[131, 32.8]],
  604: [[133.4, 33.7]],
  605: [[147.8, 45]],
  606: [[145.9, 44.1]],
  607: [[131.865, 37.24], [131.87, 37.24]],
  608: [[123.47, 25.74], [123.68, 25.92], [123.55, 25.73], [124.56, 25.92]],
  609: [[138.4, 38]],
  610: [[134.85, 34.4]],
  611: [[134.25, 34.5]],
  612: [[129.3, 34.35], [129.4, 34.6]],
  613: [[131, 30.6]],
  614: [[130.5, 30.35]],
  615: [[129.4, 28.3]],
  616: [[128.2, 26.72]],
  617: [[142.2, 27.08], [142.22, 27.12], [142.16, 26.65]],
  618: [[122.98, 24.45]],
  619: [[153.98, 24.29]],
  620: [],
};
// 元のデータにない沖ノ鳥島は、国土地理院の「日本の東西南北端点の経度緯度」の位置に印だけを置く
const POINTS = { 620: [136 + 4 / 60 + 11 / 3600, 20 + 25 / 60 + 31 / 3600] };

const inside = ([x, y], ring) => {
  let hit = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = [ring[i], ring[j]];
    if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) hit = !hit;
  }
  return hit;
};
const near = ([x, y], ring) => {
  const [x1, y1, x2, y2] = boxOf(ring);
  return x2 - x1 < 0.3 && x > x1 - 0.03 && x < x2 + 0.03 && y > y1 - 0.03 && y < y2 + 0.03;
};
const partsAt = (points) =>
  land.flatMap((polygon, i) => (points.some((p) => inside(p, polygon[0]) || near(p, polygon[0])) ? [i] : []));

const islandParts = Object.fromEntries(Object.entries(ISLANDS).map(([id, points]) => [id, partsAt(points)]));
const chosen = new Set(Object.values(islandParts).flat());

// 小さい島は間引くと消えるので、問題に出す島と、ほかの島とを分けてあつかう
const simplified = (polygons, weight) => {
  const topo = simplify(
    presimplify(topology({ a: { type: "MultiPolygon", coordinates: polygons } })),
    weight,
  );
  return feature(topo, topo.objects.a).geometry.coordinates.map((p) => p.map((r) => r.slice(0, -1)));
};
const projected = land.map((polygon) => polygon.map((ring) => ring.map(project)));
const shapes2d = projected.map((polygon, i) => {
  const size = area(polygon[0]);
  if (size < 0.15 && !chosen.has(i)) return null;
  const rings = polygon.filter((r, k) => k === 0 || area(r) > 0.15);
  const result = simplified([rings], Math.min(0.06, size / 400))[0].filter((r) => new Set(r.map(String)).size > 2);
  return result.length ? result : null;
});

// 半島: 陸のうち、この多角形(どの角も外向き)の中にある部分。多角形の辺が、つけ根の線になる
const PENINSULAS = {
  701: [602, [[144.72, 43.93], [145.0, 44.45], [145.45, 44.45], [145.45, 43.9], [145.12, 43.66]]],
  702: [602, [[139.4, 42.85], [140.22, 42.8], [141.3, 41.95], [141.3, 41.2], [139.4, 41.2]]],
  703: [601, [[140.75, 41.65], [141.6, 41.65], [141.6, 40.9], [141.15, 40.87], [140.75, 41.15]]],
  704: [601, [[140.1, 41.3], [140.73, 41.3], [140.71, 40.84], [140.25, 40.78], [140.1, 40.85]]],
  705: [601, [[139.6, 40.05], [139.9, 40.05], [139.96, 39.82], [139.6, 39.75]]],
  706: [601, [[139.755, 35.4], [140.05, 35.62], [140.5, 35.6], [140.6, 34.8], [139.755, 34.8]]],
  707: [601, [[138.7, 35.07], [139.15, 35.13], [139.25, 34.5], [138.7, 34.5]]],
  708: [601, [[136.5, 37.6], [137.5, 37.6], [137.45, 37.2], [137.05, 36.87], [136.5, 36.9]]],
  709: [601, [[134.9, 34.26], [136.4, 34.5], [137.0, 34.52], [137.0, 33.3], [134.9, 33.3]]],
  710: [603, [[130.0, 31.75], [130.56, 31.75], [130.7, 31.1], [130.0, 31.1]]],
  711: [603, [[130.74, 31.66], [130.95, 31.62], [131.2, 31.45], [131.2, 30.9], [130.62, 30.9]]],
};
const clip = (ring, polygon) => {
  const turn = Math.sign(polygon.reduce((s, a, i) => {
    const b = polygon[(i + 1) % polygon.length];
    return s + a[0] * b[1] - b[0] * a[1];
  }, 0));
  return polygon.reduce((points, a, i) => {
    const b = polygon[(i + 1) % polygon.length];
    const side = (p) => turn * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]));
    return points.flatMap((p, k) => {
      const q = points[(k + 1) % points.length];
      const [s, t] = [side(p), side(q)];
      const cross = [p[0] + ((q[0] - p[0]) * s) / (s - t), p[1] + ((q[1] - p[1]) * s) / (s - t)];
      return [...(s >= 0 ? [p] : []), ...(s >= 0 !== t >= 0 ? [cross] : [])];
    });
  }, ring);
};

const SEAS = {
  501: [[122.5, 19], [122.8, 24], [124.5, 24.4], [127.9, 26.4], [129.5, 28.3], [130.8, 30.6], [131.2, 31.8], [131.7, 32.9], [133, 33.5], [134, 33.8], [135.8, 34], [137, 34.9], [139, 35.4], [140.1, 35.8], [140.6, 37.5], [141.5, 39.5], [141.2, 40.8], [141.7, 42.6], [143, 43], [145.2, 43.4], [147, 44.3], [148.7, 45.4], [152, 46.8], [156, 48], [156, 19]],
  502: [[129.6, 34.6], [130, 36], [129.1, 38.3], [128.4, 39.3], [130.2, 40.8], [131.3, 42.2], [133.4, 42.5], [136.2, 44], [138.7, 46.1], [140.4, 47.3], [141.8, 47.2], [141.9, 45.4], [142, 43.5], [140.9, 42.3], [140.4, 41.4], [140.6, 40.5], [140.3, 39], [139, 37], [137, 36.2], [135, 35.4], [132.5, 34.7], [131, 34.1]],
  503: [[142.2, 45.6], [143.4, 45.8], [144.4, 47.3], [151, 47.3], [149.3, 45.8], [147.4, 44.8], [145.8, 44], [145, 43.6], [143.5, 43.8], [142.4, 44.6]],
  504: [[122.3, 25.2], [121.9, 28], [122.8, 31.2], [125, 33], [127.5, 33.1], [129.6, 33.4], [130.4, 32.5], [130.5, 31.4], [130.5, 30.4], [129.3, 28.3], [127.9, 26.4], [124.4, 24.4], [122.9, 24.4]],
};
const WATERS = {
  505: [[130.94, 33.95], [131.5, 34.1], [132.2, 34.25], [132.6, 34.5], [133.3, 34.6], [134, 34.8], [134.7, 34.9], [135.4, 34.9], [135.6, 34.6], [135.25, 34.27], [134.95, 34.27], [134.7, 34.24], [134.6, 34.22], [134.2, 34.15], [133.6, 34], [133.2, 33.85], [132.8, 33.75], [132.6, 33.5], [132.2, 33.38], [132.02, 33.34], [131.9, 33.26], [131.6, 33.15], [131.3, 33.4], [130.9, 33.7]],
  801: [[140.55, 41], [140.65, 41.2], [140.82, 41.2], [141.1, 41.35], [141.4, 41.25], [141.35, 40.85], [140.9, 40.76], [140.6, 40.75]],
  802: [[139.6, 35.2], [139.68, 35.14], [139.76, 34.98], [139.95, 35], [140, 35.3], [140.2, 35.6], [140.1, 35.75], [139.7, 35.75], [139.55, 35.4]],
  803: [[138.1, 34.65], [138.23, 34.59], [138.84, 34.6], [138.95, 34.8], [139, 35.15], [138.6, 35.25], [138.2, 34.95]],
  804: [[136.85, 34.45], [137.02, 34.58], [136.96, 34.7], [136.93, 34.9], [136.95, 35.12], [136.7, 35.12], [136.4, 34.8], [136.5, 34.5]],
  805: [[135.1, 35.7], [135.22, 35.78], [135.96, 35.98], [136.2, 35.8], [136.15, 35.55], [135.5, 35.35], [135.2, 35.45]],
  806: [[137.1, 37.3], [137.33, 37.45], [137.65, 37.03], [137.5, 36.8], [137.2, 36.65], [136.9, 36.75], [136.95, 37]],
  807: [[130.5, 31.2], [130.6, 31.15], [130.72, 31.08], [130.85, 31.25], [130.9, 31.5], [130.85, 31.78], [130.6, 31.78], [130.45, 31.6]],
  808: [[140.18, 41.42], [140.33, 41.24], [140.65, 41.2], [140.85, 41.2], [140.95, 41.4], [141.46, 41.42], [141.18, 41.82], [140.7, 41.9], [140.3, 41.6]],
  809: [[130.87, 33.84], [130.84, 33.95], [130.95, 33.99], [131.03, 33.98], [131.02, 33.92], [130.95, 33.86]],
  810: [[134.96, 34.59], [134.98, 34.67], [135.06, 34.65], [135.05, 34.57]],
  811: [[134.6, 34.21], [134.6, 34.26], [134.7, 34.28], [134.7, 34.21]],
};

/** 問題のときに見せる広さ。まわりの陸が見えないと分からない島は、広く見せる */
const VIEW = { 605: 260, 606: 260, 607: 330, 608: 420, 618: 420, 617: WIDTH, 619: WIDTH, 620: WIDTH, 616: 330, 615: 330 };

const shapes = {};
const add = (id, d, box) => {
  const size = Math.max(box[2] - box[0], box[3] - box[1]);
  shapes[id] = {
    d,
    center: [(box[0] + box[2]) / 2, (box[1] + box[3]) / 2].map((v) => +v.toFixed(1)),
    view: Math.round(id < 505 ? WIDTH : Math.min(VIEW[id] ?? Math.max(size * 1.8, 110), WIDTH)),
    small: size < 14,
  };
};
for (const [id, ring] of Object.entries(SEAS)) {
  const points = ring.map(project);
  add(id, smoothPath(points), boxOf(points));
}
// 太平洋は広すぎるので、印は日本の南東の海に置く
shapes[501].center = project([146, 32]).map((v) => +v.toFixed(1));
for (const [id, ring] of Object.entries(WATERS)) {
  const points = ring.map(project);
  add(id, pathOf([points]), boxOf(points));
}
for (const [id, parts] of Object.entries(islandParts)) {
  if (POINTS[id]) {
    const [x, y] = project(POINTS[id]);
    add(id, "", [x, y, x, y]);
    continue;
  }
  const rings = parts.flatMap((i) => shapes2d[i] ?? []);
  if (!rings.length) throw new Error(`島が見つからない: ${id}`);
  add(id, pathOf(rings), boxOf(rings.flat()));
}
for (const [id, [island, polygon]] of Object.entries(PENINSULAS)) {
  const main = islandParts[island].map((i) => shapes2d[i][0]).sort((a, b) => area(b) - area(a))[0];
  const ring = clip(main, polygon.map(project));
  if (area(ring) < 1) throw new Error(`半島が見つからない: ${id}`);
  add(id, pathOf([ring]), boxOf(ring));
}

// 小笠原諸島は、小さな島が広くちらばっている
shapes[617].small = true;

const base = shapes2d.filter(Boolean).flat();
writeFileSync(out, JSON.stringify({ width: WIDTH, height: HEIGHT, land: pathOf(base), shapes }) + "\n");
console.log({ WIDTH, HEIGHT, 島の数: base.length });
