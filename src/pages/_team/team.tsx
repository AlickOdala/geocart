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

const Team = ({ ads }: TeamProps) => {
  // useParams returns an object, not a string. Read the `id` param directly.
  const { id } = useParams<{ id: string }>();
  const dataset = useOutletContext<any>();
  const pages = dataset.pages
  const section = pages.sections.team
  const [member, setMember] = useState("");

  const team: Member[] = dataset?.pages?.team ?? [];

  useEffect(() => {
    // Open the bio when the URL has /team/:id, close it when it doesn't
    setMember(id ?? "");
  }, [id]);

  const cleaned = team;

  if (ads) return <AdsSection team={cleaned} dataset={section} />;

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
