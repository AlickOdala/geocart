import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Collapse,
  Grid,
  IconButton,
  Snackbar,
  Skeleton,
  Stack,
  TextField,
  Typography,
  ImageList,
  Pagination,
  ImageListItem,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import pcmap from "../assets/webuse/pcmap.webp";
import type {
  ButtonProps,
  IconButtonProps,
  StackProps,
  BoxProps,
  SxProps,
  Theme,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { ArrowForward } from "@mui/icons-material";

//UI Compost

const tight = { className: "py-[0.15em]" }; //===============================================================
// Helpers
//===============================================================

// MUI does not allow `undefined` (or a nested array) inside an sx array,
// so this safely spreads a user supplied sx into one.
const mergeSx = (sx?: SxProps<Theme>): any[] =>
  sx ? (Array.isArray(sx) ? sx : [sx]) : [];

//===============================================================
// Text | Icon
//===============================================================
//interface

type Style = "title" | "caption" | "normal";
type Align = "left" | "center" | "right" | "justify";

type Elements = React.ReactNode;

interface TextProps {
  children: React.ReactNode;
  props?: BoxProps;
  center?: boolean;
  fx?: number;
  fm?: number;
  bold?: boolean;
  color?: string;
  style?: Style;
  align?: Align;
  smAlign?: Align;
  mdAlign?: Align;
  className?: string;
  sx?: SxProps<Theme>;
  caps?: boolean;
}

type IconProps = Omit<IconButtonProps, "sx" | "color"> & {
  className?: string;
  children: React.ReactNode;
  bgcolor?: string;
  color?: string;
  disableStyle?: boolean;
  sx?: SxProps<Theme>;
};

interface CardProps {
  fcolor?: string;
  scolor?: string;
  width?: string;
  children: React.ReactElement | React.ReactElement[];
  direction?: string;
  sx?: SxProps<Theme>;
  className?: string;
  background?: string;
  disableGitter?: boolean;
}

type BtnProps = Omit<ButtonProps, "sx"> & {
  children?: Elements;
  startIcon?: Elements;
  endIcon?: Elements;
  allcolor?: string;
  bgcolor?: string;
  sx?: SxProps<Theme>;
  className?: string;
};

type TectIconProps = {
  children: Elements;
  textcolor?: string;
  bgcolor?: string;
  disableStyle?: boolean;
  sx?: SxProps<Theme>;
  fx?: number;
  className?: string;
  textSx?: SxProps<Theme>;
  onClick?: () => void; // was "onCLick" (typo)
  bolder?: boolean;
};

interface ImageProps {
  src?: string;
  // No lightbox. The picture is a square, cropped from the top (for avatars)
  disableClick?: boolean;
  // All the pictures of a gallery, so the lightbox can move between them
  srcset?: { src: string }[];
  // Position of this picture inside `srcset` (the lightbox opens on it)
  i?: number;
  // CSS object-position, e.g. "top" or "50% 20%"
  position?: string;
  // Shape of the picture before it is opened (width / height)
  ratio?: number;
  alt?: string;
}

//==============================================================
const alignMap = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
  justify: "text-justify",
};
const smAlignMap = {
  left: "sm:text-left",
  center: "sm:text-center",
  right: "sm:text-right",
  justify: "sm:text-justify",
};
const mdAlignMap = {
  left: "md:text-left",
  center: "md:text-center",
  right: "md:text-right",
  justify: "md:text-justify",
};

//=================================================================================
export const IText = ({
  children,
  props,
  center,
  fx = 1,
  fm,
  bold,
  color,
  style = "normal",
  align,
  smAlign,
  mdAlign,
  className = "",
  sx,
  caps,
}: TextProps) => {
  const title = style == "title";
  const caption = style == "caption";

  const alignClass = [
    center && "text-center",
    align && alignMap[align],
    smAlign && smAlignMap[smAlign],
    mdAlign && mdAlignMap[mdAlign],
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Box className=" py-2" {...props}>
      <Typography
        className={`${alignClass} ${className} ${caps ? "uppercase" : ""}`}
        sx={[
          {
            fontSize: title
              ? { xs: `${fx * 1.3}em`, md: `${fm || fx * 1.5}em` }
              : caption
                ? { xs: `${fx * 0.7}em`, md: `${fm || fx * 0.9}em` }
                : { xs: `${fx}em`, md: `${fm || fx * 1}em` },
            lineHeight: title ? 1.1 : 1.3,
            letterSpacing: title ? "-0.02em" : "0.01em",
            fontWeight: bold ? "bold" : title ? "bold" : 400,
            color: color ? color : "text.primary",
          },
          ...mergeSx(sx),
        ]}
      >
        {children}
      </Typography>
    </Box>
  );
};

export const IIcon = ({
  className,
  children,
  bgcolor,
  color,
  sx,
  disableStyle,
  ...rest
}: IconProps) => {
  return (
    <>
      <IconButton
        {...rest}
        className={`border-sm ${className ?? ""}`}
        sx={[
          {
            borderRadius: "0.3em",
            color: color || "primary.main",
            "&:hover": {
              borderBottom: "0.02px solid #5896c874",
              borderTop: "unset",
              elevation: 0,
            },
          },
          ...mergeSx(sx),
          !disableStyle
            ? {
                bgcolor: bgcolor || "background.paper",
                backdropFilter: "blur(5px)",
                borderTop: "0.1px solid #5896c855",
                boxShadow: 2,
                height: "1.5em",
                aspectRatio: 1 / 1,
              }
            : false,
        ]}
      >
        {children}
      </IconButton>
    </>
  );
};

export const IButton = ({
  children,
  startIcon,
  endIcon,
  allcolor = "text.primary",
  bgcolor,
  onClick,
  sx,
  className,
  ...buttonProps
}: BtnProps) => {
  return (
    <Box
      onClick={onClick as any}
      className={`flex px-2 ${className ?? ""}`}
      sx={[
        {
          width: "fit-content",
          borderRadius: "50px",
          boxShadow: 3,
          bgcolor: bgcolor || "#174374",
        },
        ...mergeSx(sx),
      ]}
    >
      <Button
        {...buttonProps}
        startIcon={startIcon}
        endIcon={endIcon}
        sx={{
          width: "100%",
          "& .MuiButton-startIcon": {
            color: allcolor,
          },
          "& .MuiButton-endIcon": {
            color: allcolor,
          },
        }}
      >
        <IText color={allcolor} fx={1}>
          {children}
        </IText>
      </Button>
    </Box>
  );
};

export const ITextIcon = ({
  children,
  textcolor,
  bgcolor,
  disableStyle,
  sx,
  bolder,
  className,
  onClick, // now actually passed to the button (it was ignored before)
}: TectIconProps) => {
  return (
    <IconButton
      onClick={onClick}
      sx={[
        {
          borderRadius: "2em",
          width: "fit-content",
          border: "2px solid",
          px: "1em",
          py: { xs: "0.2em", sm: 0.6 },
          color: textcolor || "background.default",
          backdropFilter: "blur(5px)",
          position: "relative",
          isolation: "isolate",
          overflow: "hidden",
          fontSize: { xs: "1.1rem", sm: "1.5rem" },
          bgcolor: bgcolor || "primary.main",
          "&:hover": {
            bgcolor: "#0680b048 !important",
          },
        },
        ...mergeSx(sx),
        disableStyle
          ? {
              py: 1,
              px: 2,
              borderColor: !bolder ? "unset" : textcolor || "white",
              color: textcolor,
              width: "fit-content",
              border: bolder ? "solid" : "unset",
              bgcolor: "transparent",
            }
          : false,
      ]}
      className={`w-full items-left  ${className ?? ""}`}
    >
      {children}
    </IconButton>
  );
};

export const ICard = ({
  width,
  children,
  direction = "column",
  sx,
  className,
  background,
  disableGitter,
}: CardProps) => {
  const BackgroundImage = {
    position: "relative",
    isolation: "isolate", // was "islotation" (typo)
    zIndex: 1,
    "&::before": {
      content: "''",
      inset: 0,
      position: "absolute",
      backgroundImage: `url(${background})`,
      zIndex: -1,
      backgroundPosition: "center",
      opacity: 0.3,
      filter: "blur(1px)",
    },
  } satisfies SxProps<Theme>;

  return (
    <Box
      className={`min-h-[10dvh] my-[1em] sm:gap-[2em] relative box-border overflow-hidden ${className ?? ""}`}
      sx={[
        {
          borderRadius: "2em",
          width: width,
          bgcolor: "#1743747c",
          boxShadow: 3,
          flexFlow: direction,
          padding: disableGitter ? 0 : "1em",
        },
        ...mergeSx(sx),
        background ? BackgroundImage : false,
      ]}
    >
      {children}
    </Box>
  );
};

export const IImage = ({
  src,
  disableClick,
  srcset,
  i = 0,
  position,
  ratio = 4 / 2.8,
  alt = "",
}: ImageProps) => {
  const [loaded, setLoaded] = useState(false); // false = show the skeleton
  const [index, setIndex] = useState(-1); // -1 = lightbox closed

  const picture = src || pcmap;

  // With a `srcset` the lightbox can swipe through all of them.
  // Without one it shows just this picture.
  const slides = srcset?.length
    ? srcset.map((img) => ({ src: img.src }))
    : [{ src: picture }];
  const startAt = srcset?.length ? i : 0;

  return (
    <>
      <Box
        onClick={() => {
          if (!disableClick) setIndex(startAt);
        }}
        sx={{
          position: "relative",
          width: "100%",
          // Previously the fixed ratio depended on click behavior:
          // aspectRatio: disableClick ? 1 : ratio,
          // Keep the ratio only as a loading placeholder; loaded images size naturally.
          aspectRatio: loaded ? "auto" : ratio,
          overflow: "hidden",
          boxSizing: "border-box",
          borderRadius: 2,
          background: "#2443503a",
          cursor: disableClick ? "default" : "zoom-in",
        }}
      >
        {!loaded && (
          <Skeleton
            variant="rectangular"
            width="100%"
            height="100%"
            sx={{ position: "absolute", inset: 0 }}
          />
        )}
        <Box
          component="img"
          src={picture}
          alt={alt}
          loading="lazy"
          decoding="async"
          // a picture that was cached may already be loaded
          ref={(el: HTMLImageElement | null) => {
            if (el?.complete && !loaded) setLoaded(el.naturalWidth > 0);
          }}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(false)}
          sx={{
            position: loaded ? "relative" : "absolute",
            inset: loaded ? "auto" : 0,
            display: "block",
            width: "100%",
            height: loaded ? "auto" : "100%",
            objectFit: loaded ? "contain" : "cover",
            objectPosition: position ?? "center",
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.3s",
          }}
        />
      </Box>

      {/* Outside the clickable Box on purpose. A lightbox is shown in a portal,
          and clicks inside it would otherwise reach the Box and reopen it. */}
      {!disableClick && (
        <Lightbox
          open={index >= 0}
          index={index}
          close={() => setIndex(-1)}
          slides={slides}
          plugins={[Zoom]}
          carousel={{ finite: slides.length <= 1 }}
          controller={{ closeOnBackdropClick: true }}
          zoom={{ maxZoomPixelRatio: 3 }}
        />
      )}
    </>
  );
};

type Dir = "top" | "bottom" | "left" | "right";

// One value, or a value per breakpoint: 0, "10%", { xs: 0, sm: "auto" }
type Pos =
  | string
  | number
  | {
      xs?: string | number;
      sm?: string | number;
      md?: string | number;
      lg?: string | number;
    };

type BgPos = string | { xs?: string; sm?: string; md?: string; lg?: string };

export const IBgImage = ({
  height = "60%", // height of the image on phones (xs)
  width = "60%", // width of the image on sm and above
  img,
  children,
  sx,
  blur = 1, // was required in the type, so leaving it out was an error
  opacity = 0.4,
  // Where the image sits. Defaults are the old fixed values:
  // top-right on sm and above, full width across the top on phones.
  top = 0,
  right = 0,
  bottom = { xs: "auto", sm: "auto" },
  left = { xs: 0, sm: "auto" },
  bgPosition = { xs: "center top", sm: "left top" },
  // Which side the image fades out towards. If you move the image to the
  // left, set fadeSm="right" so the fade still points away from the edge.
  fadeXs = "bottom",
  fadeSm = "left",
  // true = the image stays still while the page scrolls over it
  parallax = false,
}: {
  height?: string;
  width?: string;
  img?: string;
  children?: React.ReactNode;
  sx?: SxProps<Theme>;
  blur?: number;
  opacity?: number;
  top?: Pos;
  right?: Pos;
  bottom?: Pos;
  left?: Pos;
  bgPosition?: BgPos;
  fadeXs?: Dir;
  fadeSm?: Dir;
  parallax?: boolean;
}) => {
  const maskXs = `linear-gradient(to ${fadeXs}, transparent 0%, black 50%, black 0%, transparent 100%)`;
  const maskSm = `linear-gradient(to ${fadeSm}, transparent 0%, black 20%, black 0%, transparent 100%)`;

  const before: Record<string, any> = {
    content: '""',
    position: "absolute",
    zIndex: -1,
    backgroundImage: `url(${img || pcmap})`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    // "fixed" pins the picture to the screen, so the page scrolls over it
    backgroundAttachment: parallax ? "fixed" : "scroll",
    opacity,
    filter: `blur(${blur}px)`,

    top,
    right,
    bottom,
    left,
    width: { xs: "100%", sm: width },
    height: { xs: height, sm: "100%" },
    backgroundPosition: bgPosition,

    WebkitMaskImage: { xs: maskXs, sm: maskSm },
    maskImage: { xs: maskXs, sm: maskSm },
  };

  return (
    <Box
      className=""
      sx={[
        {
          position: "relative",
          isolation: "isolate",
          zIndex: 1,
          "&::before": before,
        },
        ...mergeSx(sx),
      ]}
    >
      {children}
    </Box>
  );
};

//Layout COMPS
// Section |
//==============================================================================

interface SectionProps {
  children: React.ReactNode;
  title?: string;
  disableStyle?: boolean;
  disableGitter?: boolean;
  className?: string;
  sx?: SxProps<Theme>;
  bgimage?: boolean;
  color?: string;
}

interface ImageCardProp {
  children: React.ReactElement;
}

//==============================================================================

export const ISection = ({
  children,
  title,
  disableStyle,
  disableGitter,
  className,
  sx,
  color = "#fbfafa85",
}: SectionProps) => {
  const defaulfStyle = {
    borderRadius: "2em 2em 0 0",
    flexFlow: "column",
    isolation: "isolate",
    background: "linear-gradient(to top, transparent, #42697e2b)",
    "&::before": {
      content: '""',
      position: "absolute",
      inset: 0,
      zIndex: -1,
      pointerEvents: "none",
    },
    pt: "3em",
    px: { xs: "1em", sm: disableGitter ? "1em" : "6em" },
  } satisfies SxProps<Theme>;

  const noStyle = {
    background: "unset",
    px: disableGitter ? 0 : "1em",
    pt: "2em",
  } satisfies SxProps<Theme>;

  return (
    <Box
      component={motion.div}
      layout
      className="div"
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -30% 0px" }}
    >
      <Box
        component={motion.div}
        className={`mt-[2em] min-h-[20em] pb-[1.5em] relative context-border gap-[1.5em] sm:gap-[2em] flex overflow-hidden ${className ?? ""}`}
        sx={[defaulfStyle, disableStyle ? noStyle : false, ...mergeSx(sx)]}
      >
        {title && (
          <Box
            className=" h-[2.5em] items-center flex"
            sx={{ px: disableGitter ? "1em" : 0 }}
          >
            <Box
              className=" relative"
              sx={{ width: "fit-content", lineHeight: 1 }}
            >
              <Typography className="pr-[0.5em] " sx={{ color: color }}>
                {title !== "" && title}
              </Typography>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ amount: 0.5 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <Box className=" h-[3px] w-[100%]" sx={{ bgcolor: color }} />
              </motion.div>
            </Box>
          </Box>
        )}

        <Box className="relative overflow-hidden gap-[1.2em] sm:gap-[2em] flex flex-col">
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export const ISectionBlock = ({
  id,
  title,
  intro,
  children,
  inSection,
  height = "70dvh",
}: {
  id?: string;
  title: string;
  intro?: string;
  children: React.ReactNode | React.ReactNode[];
  inSection?: boolean;
  height?: BgPos;
}) => {
  return (
    <Box
      component="section"
      id={id}
      sx={[
        !inSection && {
          scrollMarginTop: "1em",
          width: "100%",
          maxWidth: { sm: "210mm" }, // A4 width
          borderRadius: "2em",
          bgcolor: "#15273d4d",
          backdropFilter: "blur(6px)",
          border: "1px solid #65b2f2e5",
          px: { xs: "1.2em", sm: "2.5em" },
          pt: { xs: "1.5em", sm: "2.5em" },
          pb: 0,
          height: height,
          overflowY: "auto",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        },
        {
          pt: "2em",
        },
      ]}
    >
      <IText style="title" fx={1.5} color="primary.main">
        {title}
      </IText>

      {/* Scrollable Content */}
      <Box sx={{ flex: 1 }}>
        {intro && <IText fx={0.95}>{intro}</IText>}
        <Box className="flex flex-col gap-[0.6em]">{children}</Box>
      </Box>

      {/* Static Bottom Gradient Overlay pinned to bottom of the card */}
      <Box
        aria-hidden="true"
        sx={[
          !inSection && {
            position: "sticky",
            bottom: 0,
            left: 0,
            right: 0,
            height: "5em",
            minHeight: "200px",
            mt: "-2em",
            mx: { xs: "-1.2em", sm: "-2.5em" },
            zIndex: 2,
            pointerEvents: "none",
            background:
              "linear-gradient(to top, #1b3651 10%, #234060b9 55%, transparent 100%)",
          },
        ]}
      />
    </Box>
  );
};

export const IImageCard = ({ children }: ImageCardProp) => {
  return (
    <Grid container className="">
      <Grid className="" size={{ xs: 12, sm: 6 }}>
        {children}
      </Grid>
    </Grid>
  );
};

//=============================================================================
//FUNCTIONAL COMPS
//=============================================================================

type StyleType = "card" | "default";

interface ProfileProps {
  iconStyle?: boolean;
  color?: string;
  skills?: { icon?: React.ReactNode }[]; // was string
  role?: string;
  name: string;
  img?: string;
  style?: StyleType;
  setMember?: (name: string) => void;
}

export type ListProp = {
  name: string;
  icon: React.ReactElement;
  link: string;
};

type MenuProps = StackProps & {
  list: ListProp[]; // was a single ListProp
  f?: number;
  l?: number;
  bold?: boolean;
  className?: string;
  setClick?: (name: string) => void;
};

//===========================================================================

export const IProfile = ({
  iconStyle,
  color,
  role,
  name,
  img,
  skills,
  style = "default",
  setMember,
}: ProfileProps) => {
  const navigate = useNavigate();

  if (style == "card") {
    return (
      <ICard
        sx={{
          minHeight: { xs: "60dvh", sm: "70dvh" },
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Box className="flex flex-col gap-[1em]">
          <Box className="">
            <IText fx={1.5} fm={3} style="title" color="primary.main">
              {name}
            </IText>
          </Box>
          <Box className="">
            <IImage src={img} disableClick />
          </Box>
          <Box className="">
            <IText center fx={1.3}>
              {role}
            </IText>
            <Stack
              className="items-center  w-full rounded-[2em]"
              direction="row"
            >
              {skills &&
                skills.map((item, i) => (
                  <ITextIcon
                    key={i}
                    disableStyle={!iconStyle}
                    textcolor={color}
                    fx={1.2}
                  >
                    {item?.icon}
                  </ITextIcon>
                ))}
            </Stack>
            <ITextIcon
              disableStyle
              textcolor="primary.main"
              onClick={() => navigate(`/team/${encodeURIComponent(name)}`)}
              sx={{ mt: "1em" }}
            >
              View Bio
              <ArrowForward />
            </ITextIcon>
          </Box>
        </Box>
      </ICard>
    );
  }

  return (
    <Box
      className=" p-1 flex rounded-md"
      sx={{
        bgcolor: "#336e8b44",
        cursor: "pointer",
        "&:hover": {
          boxShadow: 3,
        },
      }}
      onClick={() => setMember?.(name)}
    >
      <Box
        className=" red rounded-full"
        component={"img"}
        src={img ?? ""}
        sx={{
          width: "3em",
          height: "3em",
        }}
      />
      <Stack className=" pl-1">
        {/* FIX: `props` was written twice and `fx={01}` is not valid code */}
        <IText
          bold
          color="primary.main"
          sx={{ p: 0 }}
          className="w-fit "
          fx={1}
          props={tight}
        >
          {name ?? ""}
        </IText>
        <IText bold sx={{ p: 0 }} className="w-fit " fx={0.5} props={tight}>
          {role ?? ""}
        </IText>
      </Stack>
    </Box>
  );
};

export const IContactButton = ({
  i = 0,
  url,
  children,
}: {
  url?: string;
  i?: number;
  children: Elements;
}) => {
  const variant = {
    tile: {
      display: "flex",
      flexFlow: "column",
      textDecoration: "unset",
      borderRadius: "4px",
      height: "100%",
      width: "100%",
      cursor: "pointer",
    },
  } satisfies Record<string, SxProps<Theme>>;

  return (
    <>
      <motion.div
        layout
        key={i}
        initial={{ x: -40 }}
        whileInView={{ x: 0 }}
        transition={{
          duration: 0.4 * i,
          delay: 0.3,
        }}
        viewport={{ once: true }}
        style={{ width: "" }}
        className=""
      >
        <Box
          component="a"
          className="items-center justify-center "
          sx={variant.tile}
          href={url}
          target="_blank" // was "_none", which does not open a new tab
          rel="noopener noreferrer"
        >
          {children}
        </Box>
      </motion.div>
    </>
  );
};

//=============================================================================
// FORM
//=============================================================================

export type FormInputItem = {
  name?: string;
  placeholder?: string;
  type?: string;
  required?: boolean; // was string
  rows?: number;
  multiline?: boolean;
  fieldText?: string;
  xs?: number;
  sm?: number;
};

// Both spellings are exported because your pages import "FormImputProps"
// while the old file exported "formImputProps".
export type FormImputProps = FormInputItem[];
export type formImputProps = FormImputProps;

type ToastType = "success" | "error" | "warning";

export const IForm = ({
  formInput,
  message,
  hiddenFields,
}: {
  formInput: FormImputProps;
  message?: string;
  // Extra values sent with the form but not shown, e.g. { service: "Cartography" }
  hiddenFields?: Record<string, string>;
}) => {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{
    open: boolean;
    type: ToastType;
    msg: string;
  }>({ open: false, type: "success", msg: "" });

  // BUG FIX: this used to start a 10s timer on page load, so every visitor
  // saw "Message time out" even without touching the form.
  useEffect(() => {
    if (!loading) return;
    const timeOut = setTimeout(() => {
      setLoading(false);
      setToast({ open: true, type: "warning", msg: "Message timed out." });
    }, 10000);
    return () => clearTimeout(timeOut);
  }, [loading]);

  const hundleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setLoading(true);

    const formMessage = new FormData(form);

    formMessage.append("access_key", "1f5246fd-9f87-4d50-b9d0-90b5fd62a501");
    formMessage.append(
      "subject",
      "New Geocart Inquiry: " + formMessage.get("service"),
    );
    formMessage.append(
      "form_name",
      `Web ${message ?? ""} request`.toUpperCase(),
    );

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formMessage,
      });

      // BUG FIX: was `await res()`, but Response is not a function.
      const result = await res.json();

      if (result.success) {
        setToast({
          open: true,
          type: "success",
          msg: `Message sent. We'll get back to you on your ${formMessage.get("phone")}`,
        });
        form.reset();
      } else {
        setToast({
          open: true,
          type: "error",
          msg: "Something went wrong, try making a call directly.",
        });
      }
    } catch {
      setToast({
        open: true,
        type: "error",
        msg: "Network error. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={hundleSubmit} className="">
      <input type="checkbox" name="botcheck" style={{ display: "none" }} />
      {Object.entries(hiddenFields ?? {}).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} readOnly />
      ))}
      <Grid container spacing={2}>
        {formInput.map((input, i) => {
          const {
            name,
            placeholder,
            type,
            required,
            rows,
            multiline,
            fieldText,
            xs,
            sm,
          } = input;
          return (
            <Grid key={name ?? i} size={{ xs: xs, sm: sm }}>
              <IText bold>{fieldText} :</IText>
              <TextField
                name={name}
                placeholder={placeholder}
                type={type}
                fullWidth
                rows={rows}
                required={required}
                multiline={multiline}
                sx={{
                  mb: 2,
                  "& .MuiOutlinedInput-root": {
                    background: "#3a576334",
                    borderRadius: "12px",
                    "& fieldset": {
                      border: "1px solid #389acf",
                    },
                  },
                }}
              />
            </Grid>
          );
        })}
      </Grid>
      <Box sx={{ py: 2 }}>
        <IButton type="submit">{loading ? "sending..." : "Send Now"}</IButton>
      </Box>
      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={() => setToast({ ...toast, open: false })}
      >
        <Alert severity={toast.type}>{toast.msg}</Alert>
      </Snackbar>
    </Box>
  );
};

//=============================================================================
// MENU
//=============================================================================

export const IMenu = ({
  list,
  f = 0,
  l = 20,
  bold,
  className,
  setClick,
  ...rootProps
}: MenuProps) => {
  const navigate = useNavigate();

  return (
    <Stack spacing={1.2} className={` ${className ?? ""}`} {...rootProps}>
      {list.slice(f, l).map((item: ListProp, i: number) => (
        <motion.div
          key={i}
          style={{ width: "100%" }}
          layout
          whileHover={{ x: 10 }}
          whileFocus={{ x: 10 }}
        >
          <Box
            component={motion.button}
            key={i}
            onClick={() => {
              if (item.link) {
                navigate(item.link);
              }
              setClick?.(item.name);
            }}
            className="rounded-lg w-full"
          >
            <IconButton
              sx={{
                justifyContent: "start !important",
                //fontWeight: bold ? "bold" : "normal",
                borderRadius: "unset",
                width: "100%",
              }}
            >
              <IText
                bold
                className="p-[0] gap-[1em] flex items-center"
                fx={0.8}
              >
                <>
                  {item.icon} {item.name}
                </>
              </IText>
            </IconButton>
          </Box>
        </motion.div>
      ))}
    </Stack>
  );
};

//=============================================================================
// ADS CARD
//=============================================================================

export type listProps = {
  title: string;
  desc: string | string[];
  img: string;
  icon?: React.ReactNode;
};

interface ItemsProps {
  list: listProps[]; // was a single object
  isTab?: boolean;
  // `ref` is a reserved name in React, so it is now `basePath`.
  // "Read More" opens `${basePath}/${title}`
  basePath?: string;
}

export const AdsCard = ({ list, basePath = "/service" }: ItemsProps) => {
  const navigate = useNavigate();
  return (
    <Grid container spacing={{ xs: "3em", sm: "3em" }}>
      {list.map((item) => {
        const { title, desc, img } = item;
        return (
          <Grid key={title} size={12}>
            <Grid className="" size={12}>
              <Box className=" flex gap-[2em] px-[1em] sm:px-[6em] py-[1em]">
                <IText style="title" fx={1.5}>
                  {title}
                </IText>
                <Box className="flex items-center justify-center">
                  {item.icon ?? ""}
                </Box>
              </Box>
            </Grid>
            <ICard
              className="mt-[0]"
              sx={{
                cursor: "pointer",
                mx: { sm: "4em" },
                display: "flex",
                justifyContent: "space-around", // was "space-arround"
              }}
            >
              <>
                <Grid container spacing={4}>
                  <Grid className="" size={{ xs: 12, sm: 4 }}>
                    <IImage src={img || ""} />
                  </Grid>
                  <Grid
                    className="flex items-center align-center"
                    size={{ xs: 12, sm: 8 }}
                  >
                    <Box className="w-full">
                      {Array.isArray(desc) ? (
                        desc.slice(0, 3).map((s, i) => (
                          <IText key={i} center smAlign="left" fm={2} fx={1.2}>
                            {s}{" "}
                          </IText>
                        ))
                      ) : (
                        <IText center smAlign="left" fm={2} fx={1.2}>
                          {desc}
                        </IText>
                      )}
                    </Box>
                  </Grid>
                </Grid>
                <Box className="pt-[1em]">
                  <ITextIcon
                    bolder
                    textcolor="white"
                    disableStyle
                    onClick={() =>
                      navigate(`${basePath}/${encodeURIComponent(title)}`)
                    }
                  >
                    Read More
                  </ITextIcon>
                </Box>
              </>
            </ICard>
          </Grid>
        );
      })}
    </Grid>
  );
};

type GalleryViewerItem = {
  id: string;
  title: string;
  src: string;
  desc?: string;
  service?: string;
};

const GalleryViewerCard = ({
  item,
  index,
  srcset,
}: {
  item: GalleryViewerItem;
  index: number;
  srcset: GalleryViewerItem[];
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <ImageListItem
      sx={{
        width: "100%",
        borderRadius: "1em",
        overflow: "hidden",
        marginBottom: "1em !important",
        position: "relative",
        p: 1.5,
        boxShadow: 2,
      }}
    >
      <IImage
        src={item.src}
        i={index}
        srcset={srcset}
        disableClick
        alt={item.title}
      />
      <IText bold fx={1} props={tight}>
        {item.title}
      </IText>
      {item.service && (
        <IText fx={0.75} color="primary.main" props={tight}>
          {item.service}
        </IText>
      )}
      {item.desc && (
        <>
          <Button
            size="small"
            onClick={() => setExpanded((open) => !open)}
            aria-expanded={expanded}
            sx={{ alignSelf: "flex-start", px: 0 }}
          >
            {expanded ? "Hide details" : "Show details"}
          </Button>
          <Collapse in={expanded}>
            <IText fx={0.8} color="text.primary" props={tight}>
              {item.desc}
            </IText>
          </Collapse>
        </>
      )}
    </ImageListItem>
  );
};

export const IGalleryViewer = ({ srcset }: { srcset: GalleryViewerItem[] }) => {
  const theme: Theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.only("xs"), { noSsr: true });
  const sm = useMediaQuery(theme.breakpoints.only("sm"), { noSsr: true });
  const isMd = useMediaQuery(theme.breakpoints.up("md"), { noSsr: true });
  const [page, setPage] = useState(1);
  const perPage = 3;
  const start = (page - 1) * perPage;
  const images = srcset.slice(start, start + perPage);

  return (
    <Box className="" sx={{ pb: 4 }}>
      <ImageList
        variant={isMd ? "standard" : "masonry"}
        gap={10}
        cols={xs ? 1 : sm ? 2 : 3}
        //rowHeight={isMd ? 300 : undefined}
        sx={{
          height: "auto !important",
          gap: "2em",
          py: "2em",
          width: "100%",
          columnGap: "1em",
          rowGap: "1em",
        }}
      >
        {images.map((item, index) => (
          <GalleryViewerCard
            key={item.id}
            item={item}
            index={start + index}
            srcset={srcset}
          />
        ))}
      </ImageList>
      <Box className="">
        <Pagination
          count={Math.ceil(srcset.length / perPage)}
          page={page}
          onChange={(e, val) => setPage(val)}
        />
      </Box>
    </Box>
  );
};
