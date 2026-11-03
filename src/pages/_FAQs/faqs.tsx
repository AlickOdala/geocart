import React, { lazy } from "react";
import { useOutletContext } from "react-router-dom";

const AdsSection = lazy(() => import("./section/ads"));
const HeroSection = lazy(() => import("./section/hero"));

const Faqs = ({ ads }: { ads?: boolean }) => {
  const dataset = useOutletContext() as any;
  const faq = dataset.pages.faq;

  const { title, heo_banner, call_to_action, accordion_sections } = faq;

  if (ads) return <AdsSection list={accordion_sections} />;

  return <HeroSection data ={faq}/>;
};

export default Faqs;
