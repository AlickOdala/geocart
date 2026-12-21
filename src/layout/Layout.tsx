import { Suspense, useEffect, useRef, useState } from "react";
import { Grid, Toolbar } from "@mui/material";
import { Outlet, useLoaderData, useLocation } from "react-router-dom";
import Navbar from "../common/Navbar";
import Slidebar from "../common/Slidebar";
import Footer from "../common/footer";
import Loading from "../loading";

const Layout = () => {
  const [slide, setSlide] = useState(false);
  const data = useLoaderData();
  const { pathname } = useLocation();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  const v = {
    xs: 12,
  };
  const { xs } = v;
  return (
    <Suspense fallback={<Loading message="Loading page content" />}>
      <Grid
        ref={scrollRef}
        className="h-screen overflow-y-auto overflow-x-hidden relative box-border"
        container
        sx={{ overflowY: "auto" }}
      >
        <Grid className="h-auto red" size={{ xs: 12 }}>
          <Navbar
            openSlide={setSlide}
            contacts={data.pages.contacts}
            scrollTarget={scrollRef}
          />
        </Grid>
        <Grid className="min-h-[100vh] relative box-border " size={xs}>
          <Toolbar />
          <Outlet context={data} />
        </Grid>
        <Grid className="min:h-[95dvh]" size={xs}>
          <Footer dataset={data} />
        </Grid>
      </Grid>
      <Slidebar open={slide} setClose={setSlide} />
    </Suspense>
  );
};

export default Layout;

/*
 */
