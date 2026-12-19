import data from "../_data/GeoCartData.json";

export type GalleryImage = {
  id: string;
  title: string;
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

export const gallery: GalleryImage[] = imageEntries.map(([, src]) => ({
  id: src,
  title:
    src
      .split("/")
      .pop()
      ?.replace(/\.webp$/i, "") ?? "",
  src,
  desc: "",
  service: "",
}));

const sampleEntries = imageEntries.filter(([path]) =>
  path.includes("/sample/"),
);

const sampleImage = (
  filename: string,
  service: string,
  desc: string,
): GalleryImage => {
  const entry = sampleEntries.find(([path]) =>
    path.toLowerCase().endsWith(`/sample/${filename.toLowerCase()}`),
  );
  if (!entry) {
    throw new Error(`Missing sample image "${filename}" in src/assets/sample`);
  }

  return {
    id: filename,
    title: filename.replace(/\.webp$/i, ""),
    src: entry[1],
    desc,
    service,
  };
};

const teamImageFiles: Record<string, string> = {
  "Gabriel Ngwira": "gab.webp",
  "Samuel Lymon": "samu.webp",
  "Tikondwere Chilinde": "tiko.webp",
};

const teamImage = (name: string): string => {
  const filename = teamImageFiles[name];
  const entry = filename
    ? imageEntries.find(([path]) =>
        path.toLowerCase().endsWith(`/team/${filename.toLowerCase()}`),
      )
    : undefined;
  if (!entry) {
    throw new Error(`Missing team image "${filename}" for ${name}`);
  }
  return entry[1];
};

export const imageUrl = (filename: string): string => {
  const entry = imageEntries.find(([path]) =>
    path.toLowerCase().endsWith(`/${filename.toLowerCase()}`),
  );
  if (!entry) {
    throw new Error(`Missing image "${filename}" in src/assets`);
  }
  return entry[1];
};

export const galleryData = {
  ...data,
  pages: {
    ...data.pages,
    services: data.pages.services.map((service) => {
      const img = service.img.map((image) =>
        sampleImage(image.url, image.service, image.desc),
      );
      return {
        ...service,
        img,
        cover: img[0]?.src ?? "",
      };
    }),
    our_work: data.pages.our_work.map((work) => ({
      ...work,
      img: work.img.map((image) =>
        sampleImage(image.url, image.service, image.desc),
      ),
    })),
    team: data.pages.team.map((member) => ({
      ...member,
      img: teamImage(member.name),
    })),
  },
};

export type AppData = typeof galleryData;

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
