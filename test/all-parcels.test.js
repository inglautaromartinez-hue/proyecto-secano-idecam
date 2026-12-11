import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadAllParcels } from "../src/services/all-parcels.js";

const localAsset = async url => new Response(readFileSync(new URL("../public" + url, import.meta.url)));

test("conserva el parcelario anterior e incorpora el cierre de octubre y noviembre", async () => {
  const { collection: { features }, count } = await loadAllParcels({ fetchImpl: localAsset });
  assert.equal(count, 628);
  assert.equal(new Set(features.map(f => f.id)).size, count);
  assert.equal(features.filter(f => f.geometry.type === "Point").length, 1);
  const earlier = features.filter(f => f.properties.periodo === "Proyecto Secano");
  assert.equal(earlier.length, 500);
  assert.equal(earlier.filter(f => f.properties.verificada).length, 205);
  const october = features.filter(f => f.properties.periodo === "Octubre 2026");
  const november = features.filter(f => f.properties.periodo === "Noviembre 2026");
  assert.equal(october.length, 75);
  assert.equal(november.length, 53);
  assert.ok(november.every(f => f.properties.departamento === "General Alvear"));
  for (const f of [...october, ...november]) {
    assert.match(f.id, /^\d{21}$/);
    assert.match(f.properties.plano, /^(17|18)-\d+$/);
    assert.ok(["Polygon", "MultiPolygon"].includes(f.geometry.type));
  }
  assert.equal(features.filter(f => f.id === "170888450019469900001").length, 1);
  assert.ok(!features.some(f => ["180488000001942200005", "180488000001942300000"].includes(f.id)));
});

test("rechaza un lote ausente o corrupto sin publicar un catálogo parcial", async () => {
  await assert.rejects(loadAllParcels({
    fetchImpl: async url => url.includes("2026") ? new Response("", { status: 404 }) : localAsset(url)
  }), /SECANO_HTTP_404/);
  await assert.rejects(loadAllParcels({
    fetchImpl: async () => new Response("not-valid")
  }), /SECANO_BUNDLE_INVALID/);
});
