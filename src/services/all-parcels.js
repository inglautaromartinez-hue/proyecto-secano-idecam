import { DEPARTMENT_NAMES } from "../config.js";

const deliveries = [
  { url: "/secano-all-500.b64.txt", count: 500 },
  { url: "/secano-2026-10-11.b64.txt", count: 128 }
];

function decodeGeometry(polygons) {
  const coordinates = polygons.map(polygon =>
    polygon.map(ring => ring.map(([x, y]) => [x / 1000000, y / 1000000]))
  );
  return coordinates.length === 1
    ? { type: "Polygon", coordinates: coordinates[0] }
    : { type: "MultiPolygon", coordinates };
}

async function readDelivery({ url, count }, fetchImpl) {
  const response = await fetchImpl(url);
  if (!response.ok) throw new Error(`SECANO_HTTP_${response.status}: ${url}`);
  const text = (await response.text()).trim();
  if (!/^[A-Za-z0-9+/=]+$/.test(text)) throw new Error("SECANO_BUNDLE_INVALID");
  const bytes = Uint8Array.from(atob(text), char => char.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  const rows = JSON.parse(await new Response(stream).text());
  if (!Array.isArray(rows) || rows.length !== count) throw new Error(`SECANO_COUNT_MISMATCH: ${url}`);
  return rows;
}

export async function loadAllParcels({ fetchImpl = fetch } = {}) {
  const batches = await Promise.all(deliveries.map(batch => readDelivery(batch, fetchImpl)));
  const seen = new Set();
  const features = batches.flat().map(row => {
    const [nc, plano, supleta, verified, polygons, point, period, observation, source] = row;
    if (typeof nc !== "string" || !/^\d{16,21}$/.test(nc) || seen.has(nc)) {
      throw new Error("SECANO_NC_INVALID");
    }
    seen.add(nc);
    if (![0, 1, null].includes(supleta) || ![0, 1].includes(verified)) {
      throw new Error("SECANO_ATTRIBUTES_INVALID");
    }
    const geometry = polygons?.length ? decodeGeometry(polygons)
      : point?.length === 2 ? { type: "Point", coordinates: point.map(x => x / 1000000) } : null;
    if (!geometry) throw new Error("SECANO_GEOMETRY_MISSING");
    const dep = nc.slice(0, 2);
    return {
      type: "Feature", id: nc, geometry,
      properties: {
        nc, plano: String(plano || ""), supleta, condicion: supleta === 1 ? "Supletorio" : "Con título",
        departamento: DEPARTMENT_NAMES[dep] || "Departamento " + dep,
        estado: verified ? "Verificada" : "En proceso", verificada: Boolean(verified),
        periodo: period || "Proyecto Secano",
        fuenteWfs: source || "Relevamiento parcelario del Proyecto Secano",
        observacion: observation || (geometry.type === "Point"
          ? "Geometría de origen incompleta: localización puntual solamente." : null)
      }
    };
  });
  return { collection: { type: "FeatureCollection", features }, count: features.length };
}
