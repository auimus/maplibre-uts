import {test} from "node:test";
import {deepEqual, equal} from "node:assert/strict";
import {readOptions} from "./options.js";
test("query camera values are lng/lat, with finite bounds", () => {
  const opts = readOptions(new URLSearchParams("lng=114.1&lat=22.5&zoom=9"));
  deepEqual(opts.center,[114.1,22.5]); equal(opts.zoom,9);
  const invalid = readOptions(new URLSearchParams("lng=Infinity&lat=95&zoom=99"));
  deepEqual(invalid.center,[0,85.051129]); equal(invalid.zoom,22);
});
test("URL input cannot change configured style", () => {
  const opts = readOptions(new URLSearchParams("style=https://evil.invalid&lng=&zoom=NaN"));
  equal(opts.style,"https://demotiles.maplibre.org/style.json"); equal(opts.center[0],0); equal(opts.zoom,1);
});
