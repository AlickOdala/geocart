import { lazy, useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import type { Member } from "./section/bio";

const AdsSection = lazy(() => import("./section/adsSection"));
const HeroSection = lazy(() => import("./section/hero"));
const MemberPage = lazy(() => import("./section/member"));
const BioSection = lazy(() => import("./section/bio"));

interface TeamProps {
  ads?: boolean;
}

const teamImg = [
  { name: "Tikondwere Chilinde", img: "/team/tiko.webp" },
  { name: "Gabriel Ngwira", img: "/team/gab.webp" },
  { name: "Samuel Lymon", img: "/team/samu.webp" },
];

const Team = ({ ads }: TeamProps) => {
  // useParams returns an object, not a string. Read the `id` param directly.
  const { id } = useParams<{ id: string }>();
  const dataset = useOutletContext<any>();
  const [member, setMember] = useState("");

  const team: Member[] = dataset?.pages?.team ?? [];

  useEffect(() => {
    // Open the bio when the URL has /team/:id, close it when it doesn't
    setMember(id ?? "");
  }, [id]);

  const cleaned: Member[] = team.map((m) => {
    const memberImage = teamImg.find((item) => item.name === m.name);
    return { ...m, img: memberImage?.img }; // `?.` because it may not be found
  });

  if (ads) return <AdsSection team={cleaned} />;

  if (member && cleaned.length > 0) {
    return (
      <BioSection members={cleaned} memberIn={member} setMember={setMember} />
    );
  }

  return (
    <>
      <HeroSection />
      <MemberPage list={cleaned} />
    </>
  );
};

export default Team;

/*import { lazy, useEffect, useState } from "react";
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
*/
