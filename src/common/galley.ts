import data from "./data/GeoCartData.json";

// =============================================================================
// GALLERY: one place that manages every image on the site.
//
// Why this makes the site faster:
//  - Images are imported through Vite, so each one gets a hashed file name and
//    the browser can cache it for a long time (an image you change gets a new
//    name, so visitors never see a stale one).
//  - Only the small .webp files are used. The big .png/.jpg/.jpeg copies in
//    your assets folder are ignored, so they never reach the website.
//
// Where things go:
//  - Add a picture:  put the .webp in src/assets (any sub-folder), then add a
//                    line to `catalogue` below.
//  - Use a picture:  in GeoCartData.json, `url` is just the FILE NAME,
//                    e.g. "Malingunde.webp". This file finds the real address.
// =============================================================================

export type GalleryImage = {
  url: string; // file name, e.g. "Malingunde.webp"
  service: string; // which service the picture shows (fill in later)
  desc: string; // short description of the picture (fill in later)
};

export type ResolvedImage = GalleryImage & {
  src: string; // the real address to put in <img src>
};

// ---------- 1. Every .webp in src/assets, handled by Vite ----------
const files = import.meta.glob("./assets/**/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

// "./assets/sample/Malingunde.webp" -> { "malingunde.webp": "/assets/Malingunde-4f2a.webp" }
const byName: Record<string, string> = {};
for (const [path, src] of Object.entries(files)) {
  byName[path.split("/").pop()!.toLowerCase()] = src;
}

/** File name in, real address out. Returns "" if the file does not exist. */
export const imageUrl = (name?: string): string => {
  if (!name) return "";
  const src = byName[name.toLowerCase()];
  if (!src && import.meta.env.DEV) {
    console.warn(`[gallery] no image called "${name}" in src/assets`);
  }
  return src ?? "";
};

// ---------- 2. The catalogue: every picture, with its details ----------
// For now only `url` is filled in. Add the service and desc whenever you
// are ready. Anything written here is used when the JSON entry is empty.
export const catalogue: GalleryImage[] = [
  // assets/sample
  { url: "Adoption.webp", service: "", desc: "" },
  { url: "Dr Mphande.webp", service: "", desc: "" },
  { url: "Fikira Geo.webp", service: "", desc: "" },
  { url: "KELZ.webp", service: "", desc: "" },
  { url: "Khexy.webp", service: "", desc: "" },
  { url: "King1.webp", service: "", desc: "" },
  { url: "Malingunde.webp", service: "", desc: "" },
  { url: "Memings_final.webp", service: "", desc: "" },
  { url: "Nkhoma_Topography.webp", service: "", desc: "" },
  { url: "ShaloBundaFarm.webp", service: "", desc: "" },
  // assets
  { url: "logo.webp", service: "", desc: "" },
  { url: "manmap.webp", service: "", desc: "" },
  { url: "oxamap.webp", service: "", desc: "" },
  { url: "pcmap.webp", service: "", desc: "" },
  { url: "tabmap.webp", service: "", desc: "" },
];

const findInCatalogue = (name: string) =>
  catalogue.find((c) => c.url.toLowerCase() === name.toLowerCase());

// ---------- 3. Turn the JSON's img lists into ready-to-use pictures ----------
export const resolveImages = (list: GalleryImage[] = []): ResolvedImage[] =>
  list.map((item) => {
    const base = findInCatalogue(item.url);
    return {
      url: item.url,
      service: item.service || base?.service || "",
      desc: item.desc || base?.desc || "",
      src: imageUrl(item.url),
    };
  });

/** The address of the first picture in a list, or "" if there is none. */
export const firstImage = (list?: GalleryImage[]): string =>
  resolveImages(list)[0]?.src ?? "";

/** Spread onto an <img> so pictures below the fold load only when needed. */
export const lazyImg = { loading: "lazy", decoding: "async" } as const;

// ---------- 4. Data from GeoCartData.json, with pictures resolved ----------
type ServiceEntry = {
  title: string;
  desc: string;
  points: { point: string; desc: string }[];
  img: GalleryImage[];
};

type WorkEntry = {
  title: string;
  date?: string;
  details: string;
  img: GalleryImage[];
};

const rawServices = data.pages.services as unknown as ServiceEntry[];
const rawWork = data.pages.our_work as unknown as WorkEntry[];

// `img` stays as written in the JSON. `images` is the same list with the real
// address in `src`.
export const galleryServices = rawServices.map((s) => ({
  ...s,
  images: resolveImages(s.img),
}));

export const galleryWork = rawWork.map((w) => ({
  ...w,
  images: resolveImages(w.img),
}));
