import { lazy, useRef } from "react";
import { useOutletContext } from "react-router-dom";

interface ServiceProps {
  ads?: boolean;
}

const AdsSection = lazy(() => import("./section/AdsSection"));
const HeroSection = lazy(() => import("./section/HeroSection"));
const DetailSection = lazy(() => import("./section/ServiceDetail"));

const ServiceLayout = ({ ads }: ServiceProps) => {
  const dataset = useOutletContext<any>();
  const pages = dataset.pages;
  const viewRef = useRef<HTMLDivElement>(null);
  //const services = Object.values(dataset.pages.services);

  const { services, sections } = pages;

  const hundleView = () => {
    viewRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (ads) return <AdsSection data={pages} />;

  return (
    <>
      <HeroSection setView={hundleView} data={sections.services} />
      <DetailSection
        ref={viewRef}
        services={services}
        contacts={pages.contacts}
      />
    </>
  );
};

export default ServiceLayout;
