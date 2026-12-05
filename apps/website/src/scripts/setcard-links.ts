const prefix = "s1.";
const layouts = ["grid", "feature", "stack"] as const;
const headerSize = 3;
const imageKeySize = 4;
const maxImages = 0xffff;
export const setcardTitleLimit = 100;

type CardLayout = typeof layouts[number];
type SetcardState = {
  presentation: boolean;
  layout: CardLayout;
  title: string;
  images: string[];
};

export function getLayout(value: string | null): CardLayout {
  return value === "feature" || value === "stack" ? value : "grid";
}

export function setcardImageKey(id: string) {
  // The last eight characters of a gallery ID are derived from its source path.
  return id.slice(-8);
}

export function encodeSetcardFragment(state: SetcardState) {
  const title = state.title.trim().slice(0, setcardTitleLimit);
  if (!state.presentation && state.layout === "grid" && !title && !state.images.length) return "";
  if (state.images.length > maxImages) throw new RangeError("Too many images in Setcard link");

  const titleBytes = new TextEncoder().encode(title);
  const titleOffset = headerSize + imageKeySize * state.images.length;
  const bytes = new Uint8Array(titleOffset + titleBytes.length);
  const data = new DataView(bytes.buffer);

  // s1 stores mode and layout, image count, ordered four-byte keys, then UTF-8 title.
  data.setUint8(0, (layouts.indexOf(state.layout) << 1) | Number(state.presentation));
  data.setUint16(1, state.images.length);
  state.images.forEach((id, index) => {
    data.setUint32(headerSize + index * imageKeySize, Number.parseInt(setcardImageKey(id), 16));
  });
  bytes.set(titleBytes, titleOffset);

  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return prefix + btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

export function decodeSetcardFragment(fragment: string, idsByKey: ReadonlyMap<string, string>): SetcardState {
  if (!fragment.startsWith(prefix)) {
    const params = new URLSearchParams(fragment);
    const images = [...new Set(params.getAll("bild"))].filter((id) => idsByKey.get(setcardImageKey(id)) === id);
    return {
      presentation: params.get("ansicht") === "1",
      layout: getLayout(params.get("layout")),
      title: (params.get("titel") ?? "").slice(0, setcardTitleLimit),
      images,
    };
  }

  const unavailable: SetcardState = { presentation: true, layout: "grid", title: "", images: [] };
  const payload = fragment.slice(prefix.length);
  const maxBytes = headerSize + imageKeySize * maxImages + 3 * setcardTitleLimit;
  if (payload.length > Math.ceil(maxBytes * 4 / 3) || !/^[A-Za-z0-9_-]+$/.test(payload)) return unavailable;

  try {
    const binary = atob(payload.replaceAll("-", "+").replaceAll("_", "/"));
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    if (bytes.length < headerSize) return unavailable;
    const data = new DataView(bytes.buffer);
    const flags = data.getUint8(0);
    const layout = layouts[flags >> 1];
    const count = data.getUint16(1);
    const titleOffset = headerSize + imageKeySize * count;
    const titleLength = bytes.length - titleOffset;
    if (!layout || titleLength < 0 || titleLength > 3 * setcardTitleLimit) return unavailable;

    const title = new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(titleOffset));
    if (title.length > setcardTitleLimit) return unavailable;
    const images = new Set<string>();
    for (let offset = headerSize; offset < titleOffset; offset += imageKeySize) {
      const key = data.getUint32(offset).toString(16).padStart(8, "0");
      const id = idsByKey.get(key);
      if (id) images.add(id);
    }
    return { presentation: Boolean(flags & 1), layout, title, images: [...images] };
  } catch {
    return unavailable;
  }
}
