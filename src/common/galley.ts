import data from "../_data/GeoCartData.json";

export type GalleryImage = {
  src: string;
  desc: string;
  service: string;
};

const imageFiles = import.meta.glob("../assets/**/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const imageEntries = Object.entries(imageFiles);

const imagesByName = new Map(
  imageEntries.map(([path, src]) => [
    path.split("/").pop()?.toLowerCase() ?? "",
    src,
  ]),
);

export const imageUrl = (name?: string): string => {
  if (!name) return "";
  if (/^(https?:|\/|data:)/i.test(name)) return name;

  const src = imagesByName.get(name.toLowerCase());
  if (!src && import.meta.env.DEV) {
    console.warn(`[gallery] no WebP image called "${name}" in src/assets`);
  }
  return src ?? "";
};

export const gallery: GalleryImage[] = imageEntries.map(([, src]) => ({
  src,
  desc: "",
  service: "",
}));

const sampleEntries = imageEntries.filter(([path]) =>
  path.includes("/sample/"),
);

const sampleImagesByName = new Map(
  sampleEntries.map(([path, src]) => [
    path.split("/").pop()?.toLowerCase() ?? "",
    { src, desc: "", service: "" },
  ]),
);

const sampleImages = (...names: string[]): GalleryImage[] =>
  names.map((name) => {
    const image = sampleImagesByName.get(name.toLowerCase());
    if (!image) {
      throw new Error(`Missing sample image "${name}" in src/assets/sample`);
    }
    return { ...image };
  });

const teamImageFiles: Record<string, string> = {
  "Gabriel Ngwira": "gab.webp",
  "Samuel Lymon": "samu.webp",
  "Tikondwere Chilinde": "tiko.webp",
};

const teamImage = (name: string): string => {
  const filename = teamImageFiles[name];
  const entry = imageEntries.find(([path]) =>
    path.toLowerCase().endsWith(`/team/${filename}`),
  );
  if (!entry) {
    throw new Error(`Missing team image "${filename}" for ${name}`);
  }
  return entry[1];
};

const serviceImages: Record<string, string[]> = {
  "Geospatial Analysis": [
    "Malingunde.webp",
    "Nkhoma_Topography.webp",
    "ShaloBundaFarm.webp",
  ],
  Cartography: ["Fikira Geo.webp", "KELZ.webp", "Khexy.webp"],
  "GIS Training and Capacity Building": ["King1.webp"],
  "Individualised GIS Coaching": ["Adoption.webp"],
};

export const galleryData = {
  ...data,
  pages: {
    ...data.pages,
    services: data.pages.services.map((service) => ({
      ...service,
      img: sampleImages(...(serviceImages[service.title] ?? [])),
    })),
    our_work: data.pages.our_work.map((work, index) => {
      const placeholders = ["King1.webp", "Adoption.webp", "Dr Mphande.webp"];
      return {
        ...work,
        img: sampleImages(placeholders[index % placeholders.length]),
      };
    }),
    team: data.pages.team.map((member) => ({
      ...member,
      img: teamImage(member.name),
    })),
  },
};

if (import.meta.env.DEV) {
  console.info("[gallery] imported WebP images and rebuilt loader data", {
    gallery,
    services: galleryData.pages.services.map(({ title, img }) => ({
      title,
      img,
    })),
    our_work: galleryData.pages.our_work.map(({ title, img }) => ({
      title,
      img,
    })),
    team: galleryData.pages.team.map(({ name, img }) => ({ name, img })),
  });
}

export const lazyImg = { loading: "lazy", decoding: "async" } as const;
