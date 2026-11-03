import { Support } from "@mui/icons-material";
import React, { lazy } from "react";
import { useParams } from "react-router-dom";
import { Box } from "@mui/material";

const SupportSection = lazy(() => import("./pages/support"));
const PolicySection = lazy(() => import("./pages/policy"));
const TermsSection = lazy(() => import("./pages/term"));
const FAQSection = lazy(()=> import("../_FAQs/faqs"))

const RandomPages = () => {
  const pageIn = useParams();
  console.log(pageIn);

  const pages = {
    support: <SupportSection />,
    policy: <PolicySection />,
    terms: <TermsSection/>,
    faq:<FAQSection/>
  };
  return (
    <Box sx={{ bgcolor: "#181818", minHeight: "95dvh" }}>
      {pages[pageIn.id]}
    </Box>
  );
};

export default RandomPages;
