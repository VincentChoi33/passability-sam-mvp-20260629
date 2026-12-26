const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const html = read("index.html");

// Run only the endpoint preferences in an isolated browser-like context.
function preferences(stored = {}, search = "") {
  const start = html.indexOf("    const GOOGLE_KEY_STORAGE");
  const end = html.indexOf("    function updateGoogleRouteStatus(", start);
  assert.ok(start > 0 && end > start);
  const state = {};
  const context = {
    state, URL, URLSearchParams, window: { location: { search, pathname: "/", hash: "" }, history: { replaceState() {} } },
    localStorage: { getItem: key => stored[key], setItem: (key, value) => { stored[key] = value; } },
    updateSamInferenceStatus() {}, updateNaverRouteStatus() {}
  };
  const boot = html.indexOf("    async function boot() {");
  const ready = html.indexOf("      setAoiSizeKm(state.aoiSizeKm);", boot);
  assert.ok(boot > end && ready > boot);
  context.updateGoogleRouteStatus = () => {};
  vm.runInNewContext(html.slice(start, end) + "\n" + html.slice(html.indexOf("{", boot) + 1, ready), context);
  return state;
}

test("a new browser has no inference or directions server", () => {
  const state = preferences();
  assert.equal(state.samApiUrl, "");
  assert.equal(state.naverProxyUrl, "");
});

test("a refresh preserves explicit settings and ignores expired defaults", () => {
  const saved = "https://example.invalid/sam/roi";
  const state = preferences({
    neotactic_sam_roi_api: saved,
    neotactic_naver_directions_proxy: "https://arg-founder-production-attended.trycloudflare.com/naver/directions"
  });
  assert.equal(state.samApiUrl, saved);
  assert.equal(state.naverProxyUrl, "");
});

test("the sparse sample agrees with the grid description and detections", () => {
  const sample = JSON.parse(read("sam_outputs/segmentation_grid.json"));
  const { n, cellM } = sample.meta.grid;
  assert.deepEqual([n, cellM], [500, 10]);
  assert.equal(sample.meta.meters.width, n * cellM);
  assert.equal(sample.meta.meters.height, n * cellM);
  const seen = new Set();
  for (const { i, j } of sample.cells) {
    assert.ok([i, j].every(value => Number.isInteger(value) && value >= 0 && value < n));
    seen.add(j * n + i);
  }
  assert.equal(seen.size, sample.cells.length);
  assert.equal(seen.size, sample.stats.cells);
  assert.equal(seen.size, 29344);
  assert.equal(sample.detections.length, 252);
  assert.deepEqual(sample.detections, JSON.parse(read("sam_outputs/sam3_detections.json")));
});

test("shared links cannot replace stored settings or supply a key", () => {
  const stored = { neotactic_naver_directions_proxy: "https://example.invalid/naver/directions" };
  const state = preferences(stored, "?googleKey=example&samServer=https://example.invalid/&naverProxy=https://example.invalid/");
  assert.equal(state.googleApiKey, "");
  assert.equal(state.samApiUrl, "");
  assert.equal(state.naverProxyUrl, "https://example.invalid/naver/directions");
  assert.deepEqual(Object.keys(stored), ["neotactic_naver_directions_proxy"]);
});
