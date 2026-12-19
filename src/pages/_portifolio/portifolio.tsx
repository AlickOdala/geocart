import { lazy, useRef } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import type { AppData } from "../../gallery";

const AdsPage = lazy(() => import("./section/ourwork"));
const HeroSectin = lazy(() => import("./section/hero"));
const DetailsSectin = lazy(() => import("./section/details"));

interface PortifolioProps {
  ads?: boolean;
}

const Portifolio = ({ ads }: PortifolioProps) => {
  const dataset = useOutletContext<AppData>();
  const pages = dataset.pages;

  // FIX: useRef needs a starting value (null)
  const viewRef = useRef<HTMLDivElement>(null);

  // FIX: useParams() returns an object. The id from /portifolio/:id is
  // a project id, e.g. "study-area-maps-for-researchers"
  const { id } = useParams<{ id: string }>();

  // The stand-alone Our Work section: title, intro, home, projects, images
  const work = pages.our_work;

  const hundleView = () => {
    viewRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  if (ads) return <AdsPage data={pages} />;

  return (
    <>
      <HeroSectin setView={hundleView} data={work} />
      {/* The ref sits on a wrapper. A lazy component cannot take a ref */}
      <div ref={viewRef}>
        <DetailsSectin dataset={pages} toView={id} />
      </div>
    </>
  );
};

export default Portifolio;
