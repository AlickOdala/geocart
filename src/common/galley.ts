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
import manmap from "../assets/webuse/manmap.webp";
import pcmap from "../assets/webuse/pcmap.webp";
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
  {
    id: "adoption",
    title: "Adoption",
    src: adoption,
    desc: "A thematic map analyzing climate-smart agricultural adoption across six districts in Malawi (Balaka, Dedza, Kasungu, Mangochi, Mzimba, and Zomba), built from household survey data. Pie charts at each district centroid break down adoption into four categories while the choropleth fill highlights the percentage of joint adoption by district. Produced in QGIS using diagram-based symbology to combine district-level aggregates with proportional visual comparison in a single view.",
    service: "Geospatial Analysis",
  },
  {
    id: "dr-mphande",
    title: "Dr Mphande",
    src: drMphande,
    desc: "Turbidity Index Analysis — Lilongwe River, Kamuzu Dam Section A remote sensing analysis mapping water turbidity along the Lilongwe River at the Kamuzu Dam section, extending toward Dzalanyama Forest Reserve. Turbidity index values were derived from Sentinel-2 imagery (median composite, Jan 2024 – Dec 2025) using green, red, and near-infrared bands to detect suspended sediment concentration — higher values indicate more turbid water. Processing was carried out in Google Earth Engine, with final cartographic styling and layout completed in QGIS",
    service: "Remote Sensing",
  },
  {
    id: "fikira-geo",
    title: "Fikira Geo",
    src: fikiraGeo,
    desc: "",
    service: "Cartography",
  },
  { id: "kelz", title: "KELZ", src: kelz, desc: "", service: "Cartography" },
  {
    id: "khexy",
    title: "Khexy",
    src: khexy,
    desc: "Land cover change map of Chongoni Forest Reserve, Malawi, comparing 2016 and 2024 — showing measurable tree cover loss over the period.",
    service: "Cartography",
  },
  { id: "king", title: "King1", src: king, desc: "", service: "Cartography" },
  {
    id: "malingunde",
    title: "Malingunde",
    src: malingunde,
    desc: "",
    service: "Geospatial Analysis",
  },
  {
    id: "mernings-final",
    title: "Mernings Final",
    src: merningsFinal,
    desc: "Dual-panel locator map showing Malawi’s position in Africa and six study districts, built for academic/research publication use.",
    service: "Cartography",
  },
  {
    id: "nkhoma-topography",
    title: "Nkhoma Topography",
    src: nkhomaTopography,
    desc: "",
    service: "Geospatial Analysis",
  },
  {
    id: "shalo-bunda-farm",
    title: "Shalo Bunda Farm",
    src: shaloBundaFarm,
    desc: "",
    service: "Geospatial Analysis",
  },
  {
    id: "first-traing",
    title: "Bigginers Course",
    src: firstCourser,
    desc: "",
    service: "GIS Training and Capacity Building",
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
    gallery: {
      ...data.pages.gallery,
      images: gallery,
    },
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
          desc: service.desc,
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
      const projectImages = [
        [firstCourser],
        [],
        [drMphande, merningsFinal, adoption],
      ];
      const img = (projectImages[index] ?? []).map((src, imageIndex) => ({
        id: `${work.title}-${imageIndex}`,
        title: work.title,
        src,
        desc: work.desc,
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


export const lazyImg = { loading: "lazy", decoding: "async" } as const;
