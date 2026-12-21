import data from "../_data/GeoCartData.json";

//==========================================================================
// Importing Iamages

import adoption from "../assets/sample/Adoption.webp";
import drMphande from "../assets/sample/Dr Mphande.webp";
import fikiraGeo from "../assets/sample/Fikira Geo.webp";
import kelz from "../assets/sample/KELZ.webp";
import khexy from "../assets/sample/Khexy.webp";
import king from "../assets/sample/King1.webp";
import malingunde from "../assets/sample/Malingunde.webp";
import merningsFinal from "../assets/sample/Mernings_final.webp";
import nkhomaTopography from "../assets/sample/Nkhoma_Topography.webp";
import shaloBundaFarm from "../assets/sample/ShaloBundaFarm.webp";
import manmap from "../assets/manmap.webp";
import pcmap from "../assets/pcmap.webp";
import firstCourser from "../assets/sample/geocart-short-course.webp";

//==========================================================================

export type GalleryImage = {
  id: string;
  title: string;
  src: string;
  desc: string;
  service: string;
};

import gabriel from "../assets/team/gab.webp";
import samuel from "../assets/team/samu.webp";
import tikondwere from "../assets/team/tiko.webp";

const sampleGallery: GalleryImage[] = [
  { id: "adoption", title: "Adoption", src: adoption, desc: "", service: "" },
  {
    id: "dr-mphande",
    title: "Dr Mphande",
    src: drMphande,
    desc: "",
    service: "",
  },
  {
    id: "fikira-geo",
    title: "Fikira Geo",
    src: fikiraGeo,
    desc: "",
    service: "",
  },
  { id: "kelz", title: "KELZ", src: kelz, desc: "", service: "" },
  { id: "khexy", title: "Khexy", src: khexy, desc: "", service: "" },
  { id: "king", title: "King1", src: king, desc: "", service: "" },
  {
    id: "malingunde",
    title: "Malingunde",
    src: malingunde,
    desc: "",
    service: "",
  },
  {
    id: "mernings-final",
    title: "Mernings Final",
    src: merningsFinal,
    desc: "",
    service: "",
  },
  {
    id: "nkhoma-topography",
    title: "Nkhoma Topography",
    src: nkhomaTopography,
    desc: "",
    service: "",
  },
  {
    id: "shalo-bunda-farm",
    title: "Shalo Bunda Farm",
    src: shaloBundaFarm,
    desc: "",
    service: "",
  },
  {
    id: "shalo-bunda-farm",
    title: "Shalo Bunda Farm",
    src: shaloBundaFarm,
    desc: "",
    service: "",
  },
  {
    id: "first-traing",
    title: "Bigginers Course",
    src: firstCourser,
    desc: "",
    service: "",
  },
];

export const gallery = sampleGallery;

export const siteImages = {
  adoption,
  drMphande,
  fikiraGeo,
  kelz,
  khexy,
  king,
  malingunde,
  merningsFinal,
  nkhomaTopography,
  shaloBundaFarm,
  manmap,
  pcmap,
  gabriel,
  samuel,
  tikondwere,
  firstCourser,
};

export const galleryData = {
  ...data,
  pages: {
    ...data.pages,
    services: data.pages.services.map((service) => {
      const serviceImages = {
        "Geospatial Analysis": [malingunde, nkhomaTopography, shaloBundaFarm],
        Cartography: [fikiraGeo, kelz, khexy],
        "GIS Training and Capacity Building": [firstCourser],
        "Individualised GIS Coaching": [adoption],
      } as Record<string, string[]>;
      const img = (serviceImages[service.title] ?? []).map(
        (src, imageIndex) => ({
          id: `${service.title}-${imageIndex}`,
          title: service.title,
          src,
          desc: "",
          service: service.title,
        }),
      );

      return {
        ...service,
        img,
        cover: img[0]?.src ?? siteImages.pcmap,
      };
    }),

    our_work: data.pages.our_work.map((work, index) => {
      const projectImages = [[firstCourser], [], [drMphande, merningsFinal, adoption]];
      const img = (projectImages[index] ?? []).map((src, imageIndex) => ({
        id: `${work.title}-${imageIndex}`,
        title: work.title,
        src,
        desc: "",
        service: "",
      }));

      return { ...work, img };
    }),
    team: data.pages.team.map((member) => {
      const teamImages: Record<string, string> = {
        "Gabriel Ngwira": gabriel,
        "Samuel Lymon": samuel,
        "Tikondwere Chilinde": tikondwere,
      };
      return { ...member, img: teamImages[member.name] };
    }),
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


console.log("galley", galleryData)
export const lazyImg = { loading: "lazy", decoding: "async" } as const;
