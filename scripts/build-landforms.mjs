// app/data/landforms.json を作り直すためのスクリプト(ふだんは実行不要)。
//
// 元データ: 「地球地図日本」(国土地理院) https://www.gsi.go.jp/kankyochiri/gm_jpn.html
//   水系 第2版   gm-jpn-hydro_u_2.zip の riverl_jpn.shp / .dbf
//   標高 第1.1版 gm-jpn-el_u_1_1.zip の el.tif
// 使い方: node scripts/build-landforms.mjs <riverl_jpn.shp> <riverl_jpn.dbf> <el.tif> <出力先.json>
//
// 川は、河口から水源までの通り道を、水系データの上でたどる。
// 山地・平野・盆地の範囲は元データにない。下の表のおおよその囲みと標高から、およその形を作る。
import { readFileSync, writeFileSync } from "node:fs";

const [shpPath, dbfPath, tifPath, out] = process.argv.slice(2);

// 投影は build-map.mjs と同じ。変えるときは両方を直す
const WEST = 128.1;
const NORTH = 45.7;
const SCALE = 1000 / (149.1 - WEST);
const mercator = (lat) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
const project = ([lon, lat]) => [(lon - WEST) * SCALE, (mercator(NORTH) - mercator(lat)) * SCALE];

// ---- 川: 河口から水源へ、通る場所 [経度, 緯度] ----
const RIVERS = {
  101: [[141.357, 43.26], [141.75, 43.33], [142.36, 43.77], [142.95, 43.73], [143.0, 43.6]], // 石狩川
  102: [[141.47, 38.58], [141.15, 38.93], [141.15, 39.7], [141.2, 40.0]], // 北上川
  103: [[139.82, 38.92], [140.25, 38.75], [140.35, 38.4], [140.1, 37.92], [140.1, 37.78]], // 最上川
  104: [[139.06, 37.95], [138.84, 37.45], [138.75, 37.13], [138.25, 36.64], [138.25, 36.4], [138.47, 36.25], [138.68, 35.97]], // 信濃川
  105: [[140.85, 35.74], [140.07, 35.89], [139.7, 36.14], [139.06, 36.39], [139.03, 36.64], [139.1, 36.95]], // 利根川
  106: [[138.64, 35.11], [138.44, 35.37], [138.46, 35.55], [138.44, 35.7], [138.25, 35.85]], // 富士川
  107: [[137.79, 34.65], [137.8, 35.09], [137.85, 35.5], [138.05, 36.05]], // 天竜川
  108: [[136.73, 35.03], [136.94, 35.39], [137.5, 35.5], [137.69, 35.84], [137.75, 35.98]], // 木曽川
  109: [[135.42, 34.68], [135.64, 34.81], [135.81, 34.89], [135.91, 34.97]], // 淀川
  110: [[134.6, 34.08], [133.8, 34.03], [133.77, 33.88], [133.59, 33.76], [133.2, 33.78]], // 吉野川
  111: [[132.99, 32.93], [132.79, 33.17], [133.13, 33.21], [133.07, 33.38]], // 四万十川
  112: [[130.35, 33.14], [130.5, 33.33], [130.93, 33.32], [131.05, 33.1]], // 筑後川
  113: [[130.56, 32.5], [130.76, 32.21], [131.0, 32.4]], // 球磨川
};

// ---- 山地・平野・盆地: およその囲みと、標高(m)の範囲 ----
const AREAS = {
  // 山脈・山地
  201: { min: 400, ring: [[142.5, 43.1], [143, 43.1], [143.1, 42.6], [143.35, 42], [143.2, 41.92], [142.9, 42.15], [142.55, 42.6]] }, // 日高山脈
  202: { min: 300, ring: [[140.6, 40.75], [140.55, 40.2], [140.6, 39.6], [140.5, 39], [140.4, 38.5], [140.3, 38.1], [140, 37.75], [139.8, 37.1], [140.1, 37], [140.35, 37.6], [140.6, 38.1], [140.8, 38.6], [141, 39.1], [141.05, 39.6], [141.15, 40.1], [141, 40.7]] }, // 奥羽山脈
  203: { min: 300, ring: [[141.3, 40.3], [141.8, 40.3], [141.98, 39.6], [141.9, 39.1], [141.5, 38.7], [141.25, 38.8], [141.25, 39.4], [141.3, 39.9]] }, // 北上高地
  204: { min: 250, ring: [[140.2, 40.3], [140.5, 40.3], [140.5, 40], [140.4, 39.4], [140.2, 39], [140.25, 38.6], [140.2, 38.25], [139.8, 38.3], [139.9, 38.7], [139.95, 39.1], [140.1, 39.4], [140.2, 39.9]] }, // 出羽山地
  205: { min: 500, ring: [[139.55, 38.15], [139.95, 38.1], [139.75, 37.6], [139.5, 37.2], [139.4, 36.9], [138.95, 36.7], [138.7, 36.75], [138.85, 37], [139.1, 37.3], [139.3, 37.7]] }, // 越後山脈
  206: { min: 500, ring: [[138.55, 36.2], [139, 36.2], [139.25, 36], [139.25, 35.6], [139.2, 35.4], [138.9, 35.45], [138.7, 35.65], [138.5, 35.9]] }, // 関東山地
  207: { min: 1200, ring: [[137.6, 36.95], [137.85, 36.95], [137.85, 36.5], [137.75, 36], [137.5, 35.85], [137.35, 35.85], [137.45, 36.2], [137.5, 36.6]] }, // 飛騨山脈
  208: { min: 1000, ring: [[137.9, 36.05], [137.98, 35.95], [137.9, 35.6], [137.75, 35.4], [137.55, 35.4], [137.7, 35.75], [137.75, 36]] }, // 木曽山脈
  209: { min: 1000, ring: [[138.15, 35.95], [138.35, 35.85], [138.4, 35.5], [138.35, 35.15], [138.05, 35.1], [137.95, 35.35], [138.05, 35.7]] }, // 赤石山脈
  210: { min: 400, ring: [[135.3, 34.25], [136, 34.4], [136.35, 34.4], [136.35, 34.1], [136, 33.7], [135.6, 33.6], [135.3, 33.95]] }, // 紀伊山地
  211: { min: 450, ring: [[131.8, 34.45], [132.4, 34.95], [133.2, 35.25], [134, 35.45], [134.6, 35.45], [134.6, 35.15], [133.8, 35.05], [133, 34.85], [132.3, 34.4], [131.9, 34.25]] }, // 中国山地
  212: { min: 450, ring: [[132.6, 33.55], [133.2, 33.9], [133.8, 34], [134.3, 34], [134.45, 33.85], [134.1, 33.6], [133.5, 33.6], [133, 33.3], [132.7, 33.3]] }, // 四国山地
  213: { min: 450, ring: [[130.9, 32.9], [131.3, 32.95], [131.8, 32.9], [131.6, 32.6], [131.35, 32.3], [130.95, 32.05], [130.7, 32.15], [130.6, 32.35], [130.8, 32.65]] }, // 九州山地
  // 平野・台地
  301: { max: 60, ring: [[141.2, 43.3], [141.5, 43.4], [141.85, 43.6], [142, 43.55], [141.8, 43.1], [141.75, 42.6], [141.5, 42.6], [141.4, 42.95], [141.2, 43.1]] }, // 石狩平野
  302: { max: 250, ring: [[142.8, 43.3], [143.3, 43.35], [143.7, 43.1], [143.75, 42.7], [143.4, 42.4], [143.1, 42.4], [142.85, 42.8]] }, // 十勝平野
  303: { max: 200, ring: [[144.3, 43.5], [144.9, 43.75], [145.4, 43.4], [145.3, 43.15], [144.7, 42.95], [144.4, 43], [144.35, 43.2]] }, // 根釧台地
  304: { max: 50, ring: [[139.75, 39.07], [139.95, 39.07], [140, 38.85], [139.95, 38.65], [139.75, 38.65]] }, // 庄内平野
  305: { max: 50, ring: [[140.9, 38.75], [141.35, 38.75], [141.4, 38.4], [141, 38.2], [140.95, 37.9], [140.8, 37.95], [140.8, 38.3]] }, // 仙台平野
  306: { max: 150, ring: [[139.05, 36.4], [139.5, 36.4], [139.9, 36.75], [140.2, 36.5], [140.6, 36.4], [140.9, 35.7], [140.4, 35.35], [140, 35.3], [139.6, 35.35], [139.3, 35.3], [139.25, 35.7], [139.15, 36.1]] }, // 関東平野
  307: { max: 40, ring: [[138.7, 37.5], [139.05, 38], [139.5, 38.2], [139.5, 38], [139.3, 37.75], [138.95, 37.35], [138.75, 37.35]] }, // 越後平野
  308: { max: 60, ring: [[136.5, 35.4], [136.8, 35.5], [137.05, 35.35], [137.05, 35.05], [136.85, 35], [136.65, 35.05]] }, // 濃尾平野
  309: { max: 50, ring: [[135.35, 34.75], [135.65, 34.87], [135.68, 34.6], [135.55, 34.5], [135.35, 34.4], [135.3, 34.5]] }, // 大阪平野
  310: { max: 50, ring: [[133.35, 33.6], [133.8, 33.68], [133.8, 33.5], [133.4, 33.42]] }, // 高知平野
  311: { max: 50, ring: [[130, 33.35], [130.5, 33.4], [130.85, 33.4], [130.65, 33.1], [130.45, 33], [130.1, 33.15]] }, // 筑紫平野
  312: { max: 90, ring: [[131.35, 32.25], [131.6, 32.35], [131.55, 31.8], [131.3, 31.8], [131.3, 32]] }, // 宮崎平野
  // 盆地
  401: { max: 220, ring: [[142.25, 43.95], [142.55, 43.95], [142.6, 43.7], [142.4, 43.65], [142.25, 43.7]] }, // 上川盆地
  402: { max: 230, ring: [[140.25, 38.6], [140.45, 38.6], [140.42, 38.2], [140.2, 38.2]] }, // 山形盆地
  403: { max: 300, ring: [[139.75, 37.75], [139.97, 37.75], [140, 37.4], [139.78, 37.4]] }, // 会津盆地
  404: { max: 450, ring: [[138.35, 35.78], [138.75, 35.78], [138.75, 35.55], [138.4, 35.5]] }, // 甲府盆地
  405: { max: 420, ring: [[138.05, 36.75], [138.35, 36.8], [138.3, 36.6], [138.1, 36.5]] }, // 長野盆地
  406: { max: 110, ring: [[135.65, 35.07], [135.82, 35.07], [135.82, 34.85], [135.65, 34.88]] }, // 京都盆地
  407: { max: 120, ring: [[135.7, 34.72], [135.87, 34.72], [135.87, 34.45], [135.68, 34.45]] }, // 奈良盆地
};

/** 地形図の色を変える高さ(m) */
const RELIEF = [200, 600, 1200, 2000];

// ---- 標高: 約1kmごとの点。1バイトで、1000mまでは10m、その上は50mきざみ ----
const COLS = 4199;
const ROWS = 3600;
const STEP = 1 / 120;
const LON0 = 120.004166;
const LAT0 = 49.995833;
const tif = readFileSync(tifPath);
const elevation = tif.subarray(tif.readUInt32LE(260));
const heightAt = (col, row) => {
  if (col < 0 || row < 0 || col >= COLS || row >= ROWS) return 0;
  const v = elevation[row * COLS + col];
  return v <= 100 ? v * 10 : 1000 + (v - 100) * 50;
};

/** たて横それぞれ、となりとならして、なめらかにする */
function blur(grid, width, height, radius, times) {
  for (let n = 0; n < times; n++)
    for (const [length, count, step, stride] of [[width, height, 1, width], [height, width, width, 1]])
      for (let line = 0; line < count; line++) {
        const row = Float32Array.from({ length }, (_, i) => grid[line * stride + i * step]);
        for (let i = 0; i < length; i++) {
          let sum = 0;
          for (let k = -radius; k <= radius; k++) sum += row[Math.min(length - 1, Math.max(0, i + k))];
          grid[line * stride + i * step] = sum / (2 * radius + 1);
        }
      }
}

/** 値が level をこえる所を囲む線(マーチングスクエア法)。まわりの点は level より小さいこと */
function contours(grid, width, height, level) {
  const at = (x, y) => grid[y * width + x];
  const next = new Map();
  const points = new Map();
  const edge = (x, y, vertical) => {
    const id = (y * width + x) * 2 + (vertical ? 1 : 0);
    if (!points.has(id)) {
      const a = at(x, y);
      const b = vertical ? at(x, y + 1) : at(x + 1, y);
      const t = (level - a) / (b - a);
      points.set(id, vertical ? [x, y + t] : [x + t, y]);
    }
    return id;
  };
  for (let y = 0; y < height - 1; y++)
    for (let x = 0; x < width - 1; x++) {
      const code =
        (at(x, y) > level ? 8 : 0) | (at(x + 1, y) > level ? 4 : 0) |
        (at(x + 1, y + 1) > level ? 2 : 0) | (at(x, y + 1) > level ? 1 : 0);
      if (code === 0 || code === 15) continue;
      const top = () => edge(x, y, false);
      const bottom = () => edge(x, y + 1, false);
      const left = () => edge(x, y, true);
      const right = () => edge(x + 1, y, true);
      // 高いほうを右手に見て進む向きにそろえる
      const lines = {
        1: [[bottom, left]], 2: [[right, bottom]], 3: [[right, left]], 4: [[top, right]],
        5: [[top, left], [bottom, right]], 6: [[top, bottom]], 7: [[top, left]], 8: [[left, top]],
        9: [[bottom, top]], 10: [[left, bottom], [right, top]], 11: [[right, top]], 12: [[left, right]],
        13: [[bottom, right]], 14: [[left, bottom]],
      }[code];
      for (const [from, to] of lines) next.set(from(), to());
    }
  const rings = [];
  while (next.size) {
    const [start] = next.keys();
    const ring = [];
    for (let id = start; next.has(id); ) {
      ring.push(points.get(id));
      const to = next.get(id);
      next.delete(id);
      id = to;
    }
    rings.push([...ring, ring[0]]);
  }
  return rings;
}

const signedArea = (ring) => {
  let sum = 0;
  for (let i = 0; i < ring.length - 1; i++) sum += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
  return sum / 2;
};

/** 外がわの線なら正、中にあいた穴なら負 */
const outerArea = (ring) => -signedArea(ring);

/** 形がほとんど変わらない点を省く(ダグラス・ポイカー法) */
function simplify(line, tolerance) {
  const keep = new Uint8Array(line.length);
  keep[0] = keep[line.length - 1] = 1;
  const stack = [[0, line.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [dx, dy] = [line[b][0] - line[a][0], line[b][1] - line[a][1]];
    const length = Math.hypot(dx, dy);
    let far = 0;
    let index = -1;
    for (let i = a + 1; i < b; i++) {
      const [px, py] = [line[i][0] - line[a][0], line[i][1] - line[a][1]];
      const d = length ? Math.abs(dx * py - dy * px) / length : Math.hypot(px, py);
      if (d > far) [far, index] = [d, i];
    }
    if (far > tolerance) {
      keep[index] = 1;
      stack.push([a, index], [index, b]);
    }
  }
  return line.filter((_, i) => keep[i]);
}

const inRing = ([x, y], ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [[xi, yi], [xj, yj]] = [ring[i], ring[j]];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};

const toPath = (lines, digits, close) =>
  lines.map((line) => "M" + (close ? line.slice(0, -1) : line).map((p) => p.map((v) => +v.toFixed(digits)).join(",")).join("L") + (close ? "Z" : "")).join("");

const boxOf = (points) => {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map((v) => +v.toFixed(1));
};

function areaShape({ ring, min = 1, max = Infinity }) {
  const margin = 8;
  const col = (lon) => Math.round((lon - LON0) / STEP);
  const row = (lat) => Math.round((LAT0 - lat) / STEP);
  const x0 = col(Math.min(...ring.map((p) => p[0]))) - margin;
  const y0 = row(Math.max(...ring.map((p) => p[1]))) - margin;
  const width = col(Math.max(...ring.map((p) => p[0]))) + margin - x0;
  const height = row(Math.min(...ring.map((p) => p[1]))) + margin - y0;
  const grid = new Float32Array(width * height);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const h = heightAt(x0 + x, y0 + y);
      const inside = inRing([LON0 + (x0 + x) * STEP, LAT0 - (y0 + y) * STEP], ring);
      grid[y * width + x] = inside && h >= min && h <= max ? 1 : 0;
    }
  // 小さい盆地は、ならしすぎると消えてしまう
  blur(grid, width, height, Math.min(width, height) > 60 ? 2 : 1, 2);
  const rings = contours(grid, width, height, 0.5);
  const biggest = Math.max(...rings.map(outerArea));
  const lines = rings
    .filter((r) => outerArea(r) > biggest * 0.12)
    .map((r) => simplify(r.map(([x, y]) => project([LON0 + (x0 + x) * STEP, LAT0 - (y0 + y) * STEP])), 0.18));
  return { d: toPath(lines, 1, true), box: boxOf(lines.flat()) };
}

// ---- 川 ----
function readRivers() {
  const shp = readFileSync(shpPath);
  const dbf = readFileSync(dbfPath);
  const lines = [];
  for (let o = 100; o < shp.length; ) {
    const c = o + 8;
    o = c + shp.readUInt32BE(o + 4) * 2;
    if (shp.readUInt32LE(c) === 0) continue;
    const parts = shp.readUInt32LE(c + 36);
    const count = shp.readUInt32LE(c + 40);
    const starts = Array.from({ length: parts }, (_, i) => shp.readUInt32LE(c + 44 + 4 * i)).concat(count);
    const at = (i) => c + 44 + 4 * parts + 16 * i;
    for (let i = 0; i < parts; i++)
      lines.push(Array.from({ length: starts[i + 1] - starts[i] }, (_, k) => [shp.readDoubleLE(at(starts[i] + k)), shp.readDoubleLE(at(starts[i] + k) + 8)]));
  }
  console.log(`川の線: ${lines.length}本、名前の行: ${dbf.readUInt32LE(4)}`);
  return lines;
}

const distance = ([ax, ay], [bx, by]) => Math.hypot((ax - bx) * Math.cos((ay * Math.PI) / 180), ay - by);

/** 点と点をつないだ網の上で、通る場所を順にいちばん短く結ぶ */
function riverTracer(lines) {
  const nodes = new Map();
  const key = (p) => p.map((v) => v.toFixed(4)).join();
  const nodeOf = (p) => {
    const k = key(p);
    if (!nodes.has(k)) nodes.set(k, { p, links: new Map() });
    return nodes.get(k);
  };
  for (const line of lines)
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [nodeOf(line[i - 1]), nodeOf(line[i])];
      const d = distance(a.p, b.p);
      a.links.set(b, d);
      b.links.set(a, d);
    }
  // ダム湖などで線が切れている所は、近い端どうしを結ぶ。遠回りより選ばれないよう、重くする
  const ends = [...new Set(lines.flatMap((line) => [nodeOf(line[0]), nodeOf(line.at(-1))]))];
  for (const a of ends)
    for (const b of ends) {
      const d = distance(a.p, b.p);
      if (a !== b && d < 0.08 && !a.links.has(b)) a.links.set(b, d * 10);
    }
  const all = [...nodes.values()];
  const nearest = (p) => all.reduce((best, n) => (distance(n.p, p) < distance(best.p, p) ? n : best));

  const shortest = (from, to) => {
    const cost = new Map([[from, 0]]);
    const back = new Map();
    const queue = [[0, from]];
    while (queue.length) {
      const [c, node] = queue.shift();
      if (node === to) break;
      if (c > cost.get(node)) continue;
      for (const [link, d] of node.links) {
        if (c + d >= (cost.get(link) ?? Infinity)) continue;
        cost.set(link, c + d);
        back.set(link, node);
        let lo = 0;
        let hi = queue.length;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (queue[mid][0] < c + d) lo = mid + 1;
          else hi = mid;
        }
        queue.splice(lo, 0, [c + d, link]);
      }
    }
    if (!back.has(to)) return null;
    const path = [to];
    while (path[0] !== from) path.unshift(back.get(path[0]));
    return path;
  };

  return (id, stops) => {
    const snapped = stops.map(nearest);
    snapped.forEach((n, i) => {
      const gap = distance(n.p, stops[i]) * 111;
      if (gap > 8) console.warn(`${id}: ${stops[i]} の近くに川がない(${gap.toFixed(1)}km)`);
    });
    const path = [snapped[0]];
    for (let i = 1; i < snapped.length; i++) {
      const leg = shortest(snapped[i - 1], snapped[i]);
      if (!leg) console.warn(`${id}: ${stops[i - 1]} から ${stops[i]} へつながっていない`);
      else path.push(...leg.slice(1));
    }
    const km = path.slice(1).reduce((sum, n, i) => sum + distance(n.p, path[i].p) * 111, 0);
    console.log(`${id}: ${Math.round(km)}km`);
    return path.map((n) => project(n.p));
  };
}

const shapes = {};
const trace = riverTracer(readRivers());
for (const [id, stops] of Object.entries(RIVERS)) {
  const line = simplify(trace(id, stops), 0.12);
  shapes[id] = { d: toPath([line], 1, false), box: boxOf(line) };
}
for (const [id, area] of Object.entries(AREAS)) shapes[id] = areaShape(area);

// ---- 地形図の色分け: 3点ごとにまとめて、ならす ----
const BLOCK = 3;
const [left, top] = [Math.round((128.1 - LON0) / STEP), Math.round((LAT0 - 45.7) / STEP)];
const width = Math.round((18.2 * 120) / BLOCK);
const height = Math.round((15.6 * 120) / BLOCK);
const coarse = new Float32Array(width * height);
for (let y = 1; y < height - 1; y++)
  for (let x = 1; x < width - 1; x++) {
    let sum = 0;
    for (let j = 0; j < BLOCK; j++) for (let i = 0; i < BLOCK; i++) sum += heightAt(left + x * BLOCK + i, top + y * BLOCK + j);
    coarse[y * width + x] = sum / BLOCK ** 2;
  }
blur(coarse, width, height, 1, 1);
const relief = RELIEF.map((level) =>
  toPath(
    contours(coarse, width, height, level)
      .filter((r) => Math.abs(signedArea(r)) > 10)
      .map((r) => simplify(r.map(([x, y]) => project([LON0 + (left + x * BLOCK + 1) * STEP, LAT0 - (top + y * BLOCK + 1) * STEP])), 0.35)),
    1,
    true,
  ),
);

writeFileSync(out, JSON.stringify({ relief, shapes }) + "\n");
console.log({ relief: relief.map((d) => d.length), shapes: JSON.stringify(shapes).length });
