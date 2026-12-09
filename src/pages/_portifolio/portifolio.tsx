import { lazy, useRef } from "react";
import { useOutletContext } from "react-router-dom";

const AdsPage = lazy(() => import("./section/ourwork"));
const HeroSectin = lazy(() => import("./section/hero"));
const DetailsSectin = lazy(() => import("./section/details"));

interface PortifolioProps {
  ads?: boolean;
}

const Portifolio = ({ ads }: PortifolioProps) => {
  const dataset = useOutletContext<any>();
  const pages = dataset.pages;
  const viewRef = useRef<HTMLDivElement>();

  const home = pages.sections.our_work;
  const work = pages.our_work;

  const hundleView = () => {
    viewRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  console.log("work", home);
  if (ads) return <AdsPage data={pages} />;

  return (
    <>
      <HeroSectin setView={hundleView} data={home} />
      <DetailsSectin ref={viewRef} dataset={dataset} />
    </>
  );
};

export default Portifolio;
