// app/data/map.json を作り直すためのスクリプト(ふだんは実行不要)。
//
// 元データ: dataofjapan/land の japan.topojson(出典: 地球地図日本)
//   https://github.com/dataofjapan/land
// 琵琶湖: Natural Earth の ne_10m_lakes.geojson(パブリックドメイン)
//   https://github.com/nvkelso/natural-earth-vector
// 依存(アプリ本体では使わないため package.json には入れていない):
//   npm i --no-save topojson-client@3 topojson-server@3 topojson-simplify@3
// 使い方: node scripts/build-map.mjs <japan.topojson> <ne_10m_lakes.geojson> <出力先.json>
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

const require = createRequire(join(process.cwd(), "_"));
const { feature } = require("topojson-client");
const { topology } = require("topojson-server");
const { presimplify, simplify } = require("topojson-simplify");

const [src, lakesSrc, out] = process.argv.slice(2);

const WIDTH = 1000;
const WEST = 128.1;
const EAST = 149.1;
const NORTH = 45.7;
const SOUTH = 30.1;
const SCALE = WIDTH / (EAST - WEST);
const mercator = (lat) =>
  (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
const HEIGHT = Math.round((mercator(NORTH) - mercator(SOUTH)) * SCALE);
const main = ([lon, lat]) => [
  (lon - WEST) * SCALE,
  (mercator(NORTH) - mercator(lat)) * SCALE,
];

// 沖縄・奄美は左上の別わくに、少し大きくして置く
const INSET = { west: 122.8, north: 28.7, south: 24, east: 130.1, zoom: 1.35, x: 14, y: 14 };
const inset = ([lon, lat]) => [
  INSET.x + (lon - INSET.west) * SCALE * INSET.zoom,
  INSET.y + (mercator(INSET.north) - mercator(lat)) * SCALE * INSET.zoom,
];
const insetBox = [
  inset([INSET.east, INSET.south])[0],
  inset([INSET.east, INSET.south])[1] + 10,
];

const area = (ring) => {
  let sum = 0;
  for (let i = 0; i < ring.length - 1; i++)
    sum += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
  return Math.abs(sum / 2);
};
const centerOf = (ring) => {
  const xs = ring.map((p) => p[0]);
  const ys = ring.map((p) => p[1]);
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
};

// 遠くの島まで入れると本体が小さくなりすぎるため、シルエットでは省く
const inSilhouette = (id, [lon, lat]) => {
  if (id === 13) return lat > 35.4;
  if (id === 32) return lat < 36.6;
  if (id === 46) return lat > 30.1;
  if (id === 47) return lon > 127.6 && lon < 128.5 && lat > 26;
  return true;
};

const source = JSON.parse(readFileSync(src, "utf8"));
const features = feature(source, source.objects.japan).features;

const collect = (minArea, keep) =>
  features.map((f) => {
    const id = f.properties.id;
    const polygons = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
    const coordinates = [];
    for (const polygon of polygons) {
      const c = centerOf(polygon[0]);
      if (!keep(id, c)) continue;
      const south = c[1] < 30;
      if (south && (c[1] < INSET.south || c[1] > INSET.north || c[0] > INSET.east)) continue;
      const rings = polygon.map((ring) => ring.map(south ? inset : main));
      const takeshima = id === 32 && c[1] > 37;
      if (area(rings[0]) < minArea && !takeshima) continue;
      coordinates.push(rings.filter((r, i) => i === 0 || area(r) >= minArea));
    }
    return { type: "Feature", id, properties: {}, geometry: { type: "MultiPolygon", coordinates } };
  });

const toShapes = (list, minWeight, digits) => {
  const topo = simplify(
    presimplify(topology({ japan: { type: "FeatureCollection", features: list } })),
    minWeight,
  );
  const result = {};
  for (const f of feature(topo, topo.objects.japan).features) {
    let d = "";
    const box = [Infinity, Infinity, -Infinity, -Infinity];
    let biggest = null;
    for (const polygon of f.geometry.coordinates)
      for (const ring of polygon) {
        if (new Set(ring.map(String)).size < 3) continue;
        for (const [x, y] of ring) {
          box[0] = Math.min(box[0], x);
          box[1] = Math.min(box[1], y);
          box[2] = Math.max(box[2], x);
          box[3] = Math.max(box[3], y);
        }
        if (!biggest || area(ring) > area(biggest)) biggest = ring;
        d += "M" + ring.slice(0, -1).map((p) => p.map((v) => +v.toFixed(digits)).join(",")).join("L") + "Z";
      }
    result[f.id] = {
      d,
      box: box.map((v) => +v.toFixed(2)),
      center: centerOf(biggest).map((v) => +v.toFixed(1)),
    };
  }
  return result;
};

const mapShapes = toShapes(collect(1.2, () => true), 0.5, 1);

// シルエットは画面いっぱいに拡大するので、県ごとの大きさに合わせて間引く
const silhouettes = {};
for (const f of collect(0, inSilhouette)) {
  const points = f.geometry.coordinates.flat(2);
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const size = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  const unit = (size / 600) ** 2;
  f.geometry.coordinates = f.geometry.coordinates.filter((p) => area(p[0]) > unit * 25);
  Object.assign(silhouettes, toShapes([f], unit * 5, 2));
}

const biwa = JSON.parse(readFileSync(lakesSrc, "utf8")).features.find((f) =>
  /biwa/i.test(f.properties.name ?? ""),
);
const biwaRing = (biwa.geometry.type === "Polygon" ? biwa.geometry.coordinates : biwa.geometry.coordinates[0])[0];
const lake = "M" + biwaRing.map((p) => main(p).map((v) => +v.toFixed(2)).join(",")).join("L") + "Z";

const shapes = {};
for (let id = 1; id <= 47; id++)
  shapes[id] = {
    map: mapShapes[id].d,
    silhouette: silhouettes[id].d,
    box: silhouettes[id].box,
    center: silhouettes[id].center,
  };

writeFileSync(
  out,
  JSON.stringify({ width: WIDTH, height: HEIGHT, inset: insetBox.map(Math.round), lake, shapes }) + "\n",
);
console.log({ WIDTH, HEIGHT, insetBox });
