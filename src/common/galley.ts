import data from "../_data/GeoCartData.json";

// =============================================================================
// GALLERY: one place that manages every image, and the ONE output of the data.
//
//   views.tsx   ->   import appdata from "./gallery";   (instead of the JSON)
//
// `appdata` is your GeoCartData.json with the images added:
//   pages.services[i].img        pictures for that service (+ .cover = first one)
//   pages.our_work               a stand-alone section: title, intro, home,
//                                projects[] and images[] (ALL the pictures)
//
// Why the site loads faster:
//  - Pictures go through Vite, so each gets a hashed file name that browsers
//    can cache for a long time.
//  - Only the small .webp files are used. The big .png / .jpg copies in your
//    assets folder are ignored, so they never reach the website.
//
// To add a picture: put the .webp in src/assets, then add one line to
// `catalogue` below. In the JSON, `url` is just the FILE NAME.
// =============================================================================

export type GalleryImage = {
  url: string; // file name, e.g. "Malingunde.webp"
  service: string; // title of the service it belongs to (fill in later)
  desc: string; // short description (fill in later)
};

export type ResolvedImage = GalleryImage & {
  id: string; // for links, e.g. "dr-mphande"
  title: string; // taken from the file name until you write your own
  src: string; // the real address to use in <img src>
};

// ---------- 1. Every .webp in src/assets, handled by Vite ----------
const files = import.meta.glob("./assets/**/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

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
// For now only `url` is filled in. Write the service (exactly as its title in
// the JSON, e.g. "Cartography") and the desc whenever you are ready.
//  - a picture with a service is added to that service automatically
//  - every picture here is shown in Our Work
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
  { url: "manmap.webp", service: "", desc: "" },
  { url: "oxamap.webp", service: "", desc: "" },
  { url: "tabmap.webp", service: "", desc: "" },
  { url: "logo.webp", service: "", desc: "" },
  { url: "pcmap.webp", service: "", desc: "" },
];

// These are in the catalogue but are not pieces of work
const NOT_WORK = ["logo.webp", "pcmap.webp"];

// ---------- 3. Helpers ----------
const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const titleFromFile = (name: string) =>
  name
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .trim();

const findInCatalogue = (name: string) =>
  catalogue.find((c) => c.url.toLowerCase() === name.toLowerCase());

const resolveOne = (item: GalleryImage): ResolvedImage => {
  const base = findInCatalogue(item.url);
  const title = titleFromFile(item.url);
  return {
    url: item.url,
    service: item.service || base?.service || "",
    desc: item.desc || base?.desc || "",
    title,
    id: slugify(title),
    src: imageUrl(item.url),
  };
};

/** Drops pictures whose file is missing, and repeats of the same file. */
const clean = (list: ResolvedImage[]): ResolvedImage[] => {
  const seen = new Set<string>();
  return list.filter((i) => {
    const key = i.url.toLowerCase();
    if (!i.src || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

export const resolveImages = (list: GalleryImage[] = []): ResolvedImage[] =>
  clean(list.map(resolveOne));

/** The address of the first picture in a list, or "" if there is none. */
export const firstImage = (list?: GalleryImage[]): string =>
  resolveImages(list)[0]?.src ?? "";

/** Spread onto an <img> so pictures below the fold load only when needed. */
export const lazyImg = { loading: "lazy", decoding: "async" } as const;

// ---------- 4. The data, as written in the JSON ----------
type Point = { point: string; desc: string };

type ServiceEntry = {
  title: string;
  desc: string;
  points: Point[];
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

// ---------- 5. Services: JSON pictures + catalogue pictures tagged with it ----------
const services = rawServices.map((s) => {
  const tagged = catalogue.filter(
    (c) => c.service.trim().toLowerCase() === s.title.toLowerCase(),
  );
  const img = resolveImages([...s.img, ...tagged]);
  return {
    ...s,
    id: slugify(s.title),
    img, // same list, now with `src` on each picture
    cover: img[0]?.src ?? "", // first picture, for components that need one
  };
});

// ---------- 6. Our Work: a stand-alone section with ALL the pictures ----------
const meta = data.pages.sections.our_work;

const projects = rawWork.map((w) => {
  const img = resolveImages(w.img);
  return {
    ...w,
    id: slugify(w.title),
    desc: w.details, // `desc`, like every other section
    points: [] as Point[],
    img,
    cover: img[0]?.src ?? "",
  };
});

const allImages = resolveImages([
  ...catalogue.filter((c) => !NOT_WORK.includes(c.url.toLowerCase())),
  ...rawWork.flatMap((w) => w.img),
  ...rawServices.flatMap((s) => s.img),
]);

const our_work = {
  title: meta.title,
  intro: meta.intro,
  home: meta.home,
  projects, // the projects, each one stand-alone (title, date, desc, img)
  images: allImages, // ALL the pictures, each with id, title, service, desc, src
};

// ---------- 7. The single output ----------
const appdata = {
  ...data,
  pages: {
    ...data.pages,
    services,
    our_work,
  },
};

export type AppData = typeof appdata;
export default appdata;
