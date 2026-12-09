import { lazy } from "react";
import { Box } from "@mui/material";

const HelloPage = lazy(() => import("./pages/helloPage"));
const AboutPage = lazy(() => import("../_about/about"));
const ServicesPage = lazy(() => import("../_servuces/layout"));
const ContactPage = lazy(() => import("../_contact/Contact"));
const OurworkPage = lazy(() => import("../_portifolio/portifolio"));
const PurposePage = lazy(() => import("../_whyUs/whyus"));
const TeamPage = lazy(() => import("../_team/team"));
const FAQPage = lazy(() => import("../_FAQs/faqs"));

const Layout = () => {
  return (
    <Box className="min-h-[90dvh]">
      <HelloPage />
      <AboutPage ads />
      <ServicesPage ads />
      <OurworkPage ads />
     {/* <ContactPage ads />
      
    <PurposePage ads />
      <TeamPage ads />
      <FAQPage ads />*/}
    </Box>
  );
};

/**
 *
 */
export default Layout;
