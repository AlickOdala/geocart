import React, { lazy } from "react";

const AdsSection = lazy(() => import("./section/adsSection"));

interface WhyusProps {
  ads?: boolean;
}

const Whyus = ({ ads }: WhyusProps) => {
  if (ads) return <AdsSection />;
  return <div> Whyus </div>;
};

export default Whyus;
