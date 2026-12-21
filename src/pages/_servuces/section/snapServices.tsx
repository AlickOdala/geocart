import { useRef, useState } from "react";
import { Box } from "@mui/material";
import {
  ArrowForward,
  CheckCircle,
  Insights,
  Map,
  School,
  SupportAgent,
} from "@mui/icons-material";
import { useNavigate, useOutletContext } from "react-router-dom";
import { IText, ITextIcon } from "../../../iui/i-material";
import pcmap from "../../../assets/pcmap.webp";


type Service = { title: string; desc: string; cover: string };

type ServicesContext = { pages: { services: Service[] } };

const badgeIcon = { fontSize: "1.6em" };

// Cuts long text and adds "..." only when something was actually cut
const short = (text: string, max = 85) =>
  text.length > max ? `${text.slice(0, max).trimEnd()}...` : text;

const SnapService = ({ id }: { id?: string }) => {
  const dataset = useOutletContext<ServicesContext>();
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // FIX: typed, so `item` is no longer an implicit `any`
  const services = dataset.pages.services;

  // One icon per service, in the same order as the JSON.
  // FIX: there are 4 services now, so there are 4 icons
  const icons = [
    <Insights sx={badgeIcon} />,
    <Map sx={badgeIcon} />,
    <School sx={badgeIcon} />,
    <SupportAgent sx={badgeIcon} />,
  ];

  // Keeps the dots in step with the card that is currently in view (mobile)
  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || services.length === 0) return;
    const cardWidth = el.scrollWidth / services.length;
    setActive(
      Math.min(services.length - 1, Math.round(el.scrollLeft / cardWidth)),
    );
  };

  return (
    <Box className="py-[2em]" id={id}>
      {/* ---------- Heading ---------- */}
      <Box className="flex flex-col gap-[1em] px-[1em] pb-[1.5em]">
        <IText style="title" center>
          Our Services SnapShot
        </IText>
        <IText center sx={{ mx: { sm: "10%" } }}>
          Explore services that support professionals, NGOs, government programs
          and private sectors in decision making and academic success.
        </IText>
      </Box>

      {/* ---------- Cards: swipe on mobile, grid on desktop ---------- */}
      <Box
        ref={scrollRef}
        onScroll={handleScroll}
        sx={{
          display: { xs: "flex", md: "grid" },
          // FIX: 4 services, so 2 columns on md and 4 on lg (3 left one alone)
          gridTemplateColumns: { md: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
          gap: "1em",
          px: "1em",
          pb: 1,
          overflowX: { xs: "auto", md: "visible" },
          scrollSnapType: { xs: "x mandatory", md: "none" },
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {services.map((item, j) => {
          // FIX: `img` is now a list of pictures, so the card uses `cover`
          // (the first picture). `icon` does not exist on a service.
          const { title, desc, cover } = item;

          return (
            <Box
              key={title}
              sx={{
                flexShrink: 0,
                width: { xs: "85%", sm: "60%", md: "auto" },
                height: { xs: "55dvh", sm: "70dvh" },
                scrollSnapAlign: "start",
                borderRadius: "2em",
                overflow: "hidden",
                bgcolor: "#1743747c",
                boxShadow: 3,
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.25s ease",
                "&:hover": { transform: "translateY(-4px)" },
              }}
            >
              {/* Image with icon badge and a fade into the card color */}
              <Box sx={{ position: "relative", height: "12em", flexShrink: 0 }}>
                <Box
                  component="img"
                  src={cover || pcmap}
                  alt={title}
                  loading="lazy"
                  decoding="async"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, #174374 0%, transparent 60%)",
                  }}
                />

                <Box
                  sx={{
                    position: "absolute",
                    top: "0.8em",
                    left: "0.8em",
                    width: "2.8em",
                    height: "2.8em",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: "primary.main",
                    color: "background.default",
                    boxShadow: 3,
                  }}
                >
                  {icons[j]}
                </Box>
              </Box>

              {/* Text */}
              <Box
                sx={{
                  p: "1.2em",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5em",
                  flexGrow: 1,
                }}
              >
                <IText style="title" fm={1.6}>
                  {title}
                </IText>

                <Box sx={{ flexGrow: 1 }}>
                  <Box className="flex gap-[0.7em] items-start">
                    <CheckCircle
                      color="primary"
                      fontSize="small"
                      sx={{ mt: "0.55em", flexShrink: 0 }}
                    />
                    <IText fx={1}>{short(desc)}</IText>
                  </Box>
                </Box>

                <Box>
                  <ITextIcon
                    disableStyle
                    textcolor="primary.light"
                    // Pass the title so ServiceDetail can scroll to this service.
                    onClick={() =>
                      navigate(`/service/${encodeURIComponent(title)}`)
                    }
                  >
                    Learn more
                    <ArrowForward fontSize="small" />
                  </ITextIcon>
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* ---------- Dots (mobile only) ---------- */}
      <Box
        sx={{
          display: { xs: "flex", md: "none" },
          justifyContent: "center",
          gap: "0.5em",
          pt: 1.5,
        }}
      >
        {services.map((item, i) => (
          <Box
            key={item.title} // FIX: was item.label, which a service does not have
            sx={{
              width: i === active ? "1.4em" : "0.5em",
              height: "0.5em",
              borderRadius: "1em",
              bgcolor: i === active ? "primary.main" : "#9595954d",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </Box>

      {/* ---------- All services ---------- */}
      <Box className="flex justify-center pt-[1.5em]">
        <ITextIcon onClick={() => navigate("/service")}>
          View all services
        </ITextIcon>
      </Box>
    </Box>
  );
};

export default SnapService;

/**import { useRef, useState } from "react";
import { Box } from "@mui/material";
import {
  ArrowForward,
  CheckCircle,
  Insights,
  Map,
  School,
} from "@mui/icons-material";
import { useNavigate, useOutletContext } from "react-router-dom";
import { IText, ITextIcon } from "../../../iui/i-material";

// A service as it appears in the JSON
type ServiceData = {
  title: string;
  img?: string;
  desc: string;
  points: { point: string; desc: string }[];
};

type ListProp = {
  label: string;
  service: string | string[]; // one text or a list of texts
  icon: React.ReactNode;
  img: string;
};

// Turns "Geospatial Analysis" into "geospatial-analysis". It is the anchor id
// used by the Services page, so a card can scroll to its own service.
const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const badgeIcon = { fontSize: "1.6em" };

const SnapService = ({ id }: { id: string }) => {
  const dataset = useOutletContext<any>();
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const services = dataset?.pages?.services ?? [];

  const icons = [
    <Insights sx={badgeIcon} />,
    <Map sx={badgeIcon} />,
    <School sx={badgeIcon} />,
  ];

  // The first 3 services become cards. A service with points shows the point
  // titles, and one without shows its description.

  // Keeps the dots in step with the card that is currently in view (mobile)
  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / services.length;
    setActive(
      Math.min(services.length - 1, Math.round(el.scrollLeft / cardWidth)),
    );
  };

  return (
    <Box className="py-[2em]" id={id}>
      {/* ---------- Heading ---------- 
      <Box className="flex flex-col gap-[1em] px-[1em] pb-[1.5em]">
        <IText style="title" center>
          Our Services SnapShot
        </IText>
        <IText center sx={{ mx: { sm: "10%" } }}>
          Explore services that support professionals, NGOs, government programs
          and private sectors in decision making and academic success.
        </IText>
      </Box>

      {/* ---------- Cards: swipe on mobile, 3 columns on desktop 
      <Box
        ref={scrollRef}
        onScroll={handleScroll}
        sx={{
          display: { xs: "flex", md: "grid" },
          gridTemplateColumns: { md: "repeat(3, 1fr)" },
          gap: "1em",
          px: "1em",
          pb: 1,
          overflowX: { xs: "auto", md: "visible" },
          scrollSnapType: { xs: "x mandatory", md: "none" },
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {services.map((item, j) => {
          const { title, desc, img, icon } = item;
          const points = Array.isArray(desc)
            ? desc.slice(0, 2)
            : desc
              ? [desc]
              : [];

          return (
            <Box
              key={title}
              role="link"
              tabIndex={0}
              //onClick={() => navigate(`service/${title}`)}
              /* onKeyDown={(e) => {
                if (e.key === "Enter") navigate(title);
              }}
              className=" "
              sx={{
                flexShrink: 0,
                width: { xs: "85%", sm: "60%", md: "auto" },
                height: { xs: "55dvh", sm: "70dvh" },
                scrollSnapAlign: "start",
                borderRadius: "2em",
                overflow: "hidden",
                bgcolor: "#1743747c",
                boxShadow: 3,
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.25s ease",
                "&:hover, &:focus-visible": { transform: "translateY(-4px)" },
              }}
            >
              {/* Image with icon badge and a fade into the card color 
              <Box sx={{ position: "relative", height: "12em" }}>
                <Box
                  component="img"
                  src={img || "/pcmap.webp"}
                  alt={title}
                  loading="lazy"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, #174374 0%, transparent 60%)",
                  }}
                />

                <Box
                  sx={{
                    position: "absolute",
                    top: "0.8em",
                    left: "0.8em",
                    width: "2.8em",
                    height: "2.8em",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: "primary.main",
                    color: "background.default",
                    boxShadow: 3,
                  }}
                >
                  {icons[j]}
                </Box>
              </Box>

              {/* Text
              <Box
                className=""
                sx={{
                  p: "1.2em",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5em",
                  flexGrow: 1,
                }}
              >
                <IText style="title" fm={1.6}>
                  {title}
                </IText>

                <Box sx={{ flexGrow: 1 }}>
                  {points.map((point, i) => (
                    <Box key={i} className="flex gap-[0.7em] items-start">
                      <CheckCircle
                        color="primary"
                        fontSize="small"
                        sx={{ mt: "0.55em", flexShrink: 0 }}
                      />
                      <IText fx={1}>{point.slice(0, 85)}...</IText>
                    </Box>
                  ))}
                </Box>

                <Box>
                  <ITextIcon
                    disableStyle
                    textcolor="primary.light"
                    // Pass the title so ServiceDetail can scroll to this service.
                    onClick={() =>
                      navigate(`/service/${encodeURIComponent(title)}`)
                    }
                  >
                    Learn more
                    <ArrowForward fontSize="small" />
                  </ITextIcon>
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* ---------- Dots (mobile only) --------
      <Box
        sx={{
          display: { xs: "flex", md: "none" },
          justifyContent: "center",
          gap: "0.5em",
          pt: 1.5,
        }}
      >
        {services.map((item, i) => (
          <Box
            key={item.label}
            sx={{
              width: i === active ? "1.4em" : "0.5em",
              height: "0.5em",
              borderRadius: "1em",
              bgcolor: i === active ? "primary.main" : "#9595954d",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </Box>

      {/* ---------- All services --------
      <Box className="flex justify-center pt-[1.5em]">
        <ITextIcon onClick={() => navigate("/service")}>
          View all services
        </ITextIcon>
      </Box>
    </Box>
  );
};

export default SnapService;
*/
