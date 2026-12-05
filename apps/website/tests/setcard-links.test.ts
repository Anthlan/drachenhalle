import assert from "node:assert/strict";
import { test } from "node:test";
import { decodeSetcardFragment, encodeSetcardFragment, setcardImageKey } from "../src/scripts/setcard-links.ts";

const images = [
  "das-feld-der-roten-spinnenlilien-9461803c",
  "im-schutz-der-wei-en-lilien-abbe3840",
  "mysteryz-karminrote-konstellation-d0acefab",
];
const idsByKey = new Map(images.map((id) => [setcardImageKey(id), id]));

test("compact Setcard links retain layout, title, mode and image order", () => {
  const state = { presentation: true, layout: "feature" as const, title: "Feuer & Sterne 🐉", images: [images[2], images[0], images[1]] };
  const oldFragment = new URLSearchParams({ ansicht: "1", layout: state.layout, titel: state.title });
  state.images.forEach((id) => oldFragment.append("bild", id));

  const fragment = encodeSetcardFragment(state);
  assert.match(fragment, /^s1\.[A-Za-z0-9_-]+$/);
  assert(fragment.length < oldFragment.toString().length / 2);
  assert.deepEqual(decodeSetcardFragment(fragment, idsByKey), state);
  assert.deepEqual(decodeSetcardFragment(encodeSetcardFragment({ ...state, presentation: false }), idsByKey), { ...state, presentation: false });
  assert.equal(encodeSetcardFragment({ presentation: false, layout: "grid", title: "", images: [] }), "");
});

test("legacy Setcard links continue to resolve with the same order and title", () => {
  const params = new URLSearchParams({ ansicht: "1", layout: "stack", titel: "Weiße Lilien" });
  [images[1], "wrong-slug-9461803c", images[0], images[1]].forEach((id) => params.append("bild", id));
  assert.deepEqual(decodeSetcardFragment(params.toString(), idsByKey), {
    presentation: true, layout: "stack", title: "Weiße Lilien", images: [images[1], images[0]],
  });
});

test("missing images and malformed Setcard links do not break the presentation", () => {
  const fragment = encodeSetcardFragment({ presentation: true, layout: "grid", title: "", images: [images[0], images[2], images[1]] });
  const available = new Map(idsByKey);
  available.delete(setcardImageKey(images[2]));
  assert.deepEqual(decodeSetcardFragment(fragment, available).images, [images[0], images[1]]);
  for (const invalid of ["s1.", "s1.!", "s1.AQAC", "s1._wAA"]) {
    assert.deepEqual(decodeSetcardFragment(invalid, available), { presentation: true, layout: "grid", title: "", images: [] });
  }
});
