// Sun position maths (sunrise equation, same model as the SunCalc library).
const RAD = Math.PI / 180;
const J2000 = 2451545;
const J0 = 0.0009;
const E = RAD * 23.4397;

const toJulian = (d: Date) => d.valueOf() / 86400000 - 0.5 + 2440588;
const fromJulian = (j: number) => new Date((j + 0.5 - 2440588) * 86400000);
const meanAnomaly = (d: number) => RAD * (357.5291 + 0.98560028 * d);
const eclipticLongitude = (M: number) =>
  M + RAD * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M)) + RAD * 102.9372 + Math.PI;
const transit = (ds: number, M: number, L: number) => J2000 + ds + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L);
const approxTransit = (Ht: number, lw: number, n: number) => J0 + (Ht + lw) / (2 * Math.PI) + n;

/** Times when the sun crosses `altitude` degrees on the given day. */
function crossing(date: Date, lat: number, lng: number, altitude: number) {
  const lw = RAD * -lng;
  const phi = RAD * lat;
  const d = toJulian(date) - J2000;
  const n = Math.round(d - J0 - lw / (2 * Math.PI));
  const ds = approxTransit(0, lw, n);
  const M = meanAnomaly(ds);
  const L = eclipticLongitude(M);
  const dec = Math.asin(Math.sin(E) * Math.sin(L));
  const noon = transit(ds, M, L);
  const w = Math.acos((Math.sin(altitude * RAD) - Math.sin(phi) * Math.sin(dec)) / (Math.cos(phi) * Math.cos(dec)));
  const set = transit(approxTransit(w, lw, n), M, L);
  return { rise: fromJulian(noon - (set - noon)), set: fromJulian(set) };
}

export type Golden = { now: boolean; at: Date; kind: 'morning' | 'evening' };

/** The current or next golden hour (sun between −0.833° and +6°). */
export function nextGoldenHour(lat: number, lng: number, from = new Date()): Golden {
  for (let dayOffset = 0; dayOffset < 3; dayOffset++) {
    const day = new Date(from.valueOf() + dayOffset * 86400000);
    const sun = crossing(day, lat, lng, -0.833);
    const six = crossing(day, lat, lng, 6);
    const windows: [Date, Date, Golden['kind']][] = [
      [sun.rise, six.rise, 'morning'],
      [six.set, sun.set, 'evening'],
    ];
    for (const [start, end, kind] of windows) {
      if (from >= start && from <= end) return { now: true, at: end, kind };
      if (from < start) return { now: false, at: start, kind };
    }
  }
  return { now: false, at: from, kind: 'evening' };
}
