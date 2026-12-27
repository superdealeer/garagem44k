import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { cars } from "../src/catalog.js";

// Impede que uma atualização do catálogo volte a misturar fotos e showroom.
test("todos os veículos têm uma imagem de showroom WebP válida e local", () => {
  assert.equal(cars.filter(c=>!c.color73).length, 247);assert.equal(cars.filter(c=>c.color73).length,140);
  const checked = new Set();
  for (const car of cars) {
    const r = car.media.render;
    assert.ok(r, `${car.id} ${car.model}: render ausente`);
    assert.match(r.file, /^assets\/[a-z0-9-]+\.webp$/);
    assert.ok(Number.isInteger(r.index) && r.index >= 0 && r.index < r.rows * r.cols);
    assert.ok(car.media.illustrative);
    if (!checked.has(r.file)) {
      const bytes = readFileSync(new URL("../" + r.file, import.meta.url));
      assert.equal(bytes.toString("ascii", 0, 4), "RIFF");
      assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
      checked.add(r.file);
    }
  }
});

test("os 46 veículos originais mantêm seus IDs e possuem células distintas", () => {
  const original = cars.slice(0, 46);
  assert.deepEqual(original.map(c => c.id), Array.from({length:46}, (_,i) => "v"+(i+1)));
  assert.equal(new Set(original.map(c => c.media.render.file + ":" + c.media.render.index)).size, 46);
});
test("todos os 17 colecionáveis têm render 3D WebP local",async()=>{
 const {collectibles}=await import('../src/catalog.js');
 for(const c of collectibles){assert(c.media.render,c.model);const bytes=readFileSync(new URL('../'+c.media.render.file,import.meta.url));assert.equal(bytes.toString('ascii',8,12),'WEBP');}
});
