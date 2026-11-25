import { lazy } from "react";
import { useOutletContext } from "react-router-dom";

interface ServiceProps {
  ads?: boolean;
}

const AdsSection = lazy(() => import("./section/AdsSection"));
const HeroSection = lazy(() => import("./section/HeroSection"));
const DetailSection = lazy(() => import("./section/ServiceDetail"));

const ServiceLayout = ({ ads }: ServiceProps) => {
  const dataset = useOutletContext() as any;
  const services = Object.values(dataset.pages.services);

  const list = [
    {
      label: "Geospatial Analysis",
      service: services[0],
      img: "/sample/Adoption.png",
    },
    {
      label: "Cartography",
      service: services[1],
      img: "/sample/DrMphande.png",
    },
    {
      label: "GIS Training",
      service: services[2],
      img: "/sample/FikiraGeo.png",
    },
    {
      label: "Individual Coaching",
      service: services[3],
      img: "/sample/KELZ.png",
    },
  ];

  if (ads) return <AdsSection list={list} />;

  return (
    <>
      <HeroSection />
      <DetailSection list={list} />
    </>
  );
};

export default ServiceLayout;
