import React, { lazy, useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";

const AdsSection = lazy(() => import("./section/adsSection"));
const HeroSection = lazy(() => import("./section/hero"));
const MemberPage = lazy(() => import("./section/member"));
const BioSection = lazy(() => import("./section/bio"));

interface TeamProps {
  ads?: boolean;
}

const Team = ({ ads }: TeamProps) => {
  const bioParam = useParams() as string;
  const dataset = useOutletContext() as any;
  const [member, setMember] = useState("");

  const team = dataset.pages.team;

  useEffect(() => {
    if (bioParam !== "") {
      setMember(bioParam.id);
    }
  }, [bioParam]);

  const teamImg = [
    { name: "Tikondwere Chilinde", img: "/team/tiko.webp" },
    { name: "Gabriel Ngwira", img: "/team/gab.webp" },
    { name: "Samuel Lymon", img: "/team/samu.webp" },
  ];

  const cleaned = team.map((member) => {
    const memberImage = teamImg.find((img) => img.name == member.name);
    return { ...member, img: memberImage.img };
  });

  if (ads) return <AdsSection team={cleaned} />;
  if (member && cleaned !== "") {
    return (
      <BioSection members={cleaned} memberIn={member} setMember={setMember} />
    );
  } else {
    return (
      <>
        <HeroSection />
        <MemberPage list={cleaned} />
      </>
    );
  }
};

export default Team;
