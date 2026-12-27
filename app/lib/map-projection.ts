// 県の地図(map.json)と同じ図法。数字は scripts/build-map.mjs にそろえる
const SCALE = 1000 / (149.1 - 128.1);
const mercator = (lat: number) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;

/** 経度と緯度を、県の地図の上の位置にする。沖縄・奄美は左上の別わく */
export const project = ([lon, lat]: [number, number]): [number, number] =>
  lat < 30
    ? [14 + (lon - 122.8) * SCALE * 1.35, 14 + (mercator(28.7) - mercator(lat)) * SCALE * 1.35]
    : [(lon - 128.1) * SCALE, (mercator(45.7) - mercator(lat)) * SCALE];
