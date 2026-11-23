import React, {
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import {
  Alert,
  Box,
  Button,
  Grid,
  IconButton,
  Snackbar,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import Image from "mui-image";
import type {
  ButtonProps,
  IconButtonProps,
  StackProps,
  BoxProps,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
//UI Compost
//===============================================================
// Text | Icon
//===============================================================
//interface

type Style = "title" | "caption" | "normal";
type Align = "left" | "center" | "right" | "justify";

type Elements = React.ReactNode;

interface TextProps {
  children: React.ReactNode;
  props?: any;
  center?: boolean;
  fx?: number;
  fm?: number;
  bold?: boolean;
  color?: string;
  style?: Style;
  align?: Align;
  smAlign?: Align;
  mdAlign?: Align;
  className?: any;
  sx?: any;
  cap?: boolean;
}

type IconProps = IconButtonProps & {
  className?: string;
  children: React.ReactNode;
  bgcolor?: string;
  color?: string;
  disableStyle?: boolean;
  sx?: any;
};
interface CardProps {
  fcolor?: string;
  scolor?: string;
  width?: any;
  children: React.ReactElement;
  direction?: string;
  sx?: any;
  className?: any;
  background?: string;
}

type BtnProps = ButtonProps & {
  children?: Elements;
  startIcon?: Elements;
  endIcon?: Elements;
  color?: string;
  bgcolor?: string;

  sx?: any;
  className?: string;
};

type TectIconProps = IconButtonProps & {
  children: Elements;
  textcolor?: string;
  bgcolor?: string;
  disableStyle?: boolean;
  sx?: any;
  fx?: number;
  className?: any;
  textSx?: any;
  onCLick?: () => void;
  bolder?: boolean;
};
interface ImageProps {
  src?: string;
  disableClick?: boolean;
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
        className={`${alignClass} ${className} ${caps && "uppercase"}`}
        sx={[
          {
            fontSize: title
              ? { xs: `${fx * 1.3}em`, md: `${fm || fx * 3}em` }
              : caption
                ? { xs: `${fx * 0.7}em`, md: `${fm || fx * 0.9}em` }
                : { xs: `${fx}em`, md: `${fm || fx * 1.5}em` },
            lineHeight: title ? 1.1 : 1.3,
            letterSpacing: title ? "-0.02em" : "0.01em",
            fontWeight: bold ? "bold" : title ? "bold" : 400,
            color: color ? color : "text.primary",
          },
          sx,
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
  ...IconButtonProps
}: IconProps) => {
  return (
    <>
      <IconButton
        {...IconButtonProps}
        className={`border-sm ${className}`}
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
          sx,
          !disableStyle && {
            bgcolor: bgcolor || "background.paper",
            backdropFilter: "blur(5px)",
            borderTop: "0.1px solid #5896c855",
            boxShadow: 2,
            height: "1.5em",
            aspectRatio: 1 / 1,
          },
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
      onClick={onClick}
      className={`flex px-2 ${className}`}
      sx={[
        {
          width: "fit-content",
          borderRadius: "50px",
          boxShadow: 3,
          bgcolor: bgcolor || "#174374",
        },
        sx,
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

  ...props
}: TectIconProps) => {
  return (
    <IconButton
      {...props}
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
        sx,
        disableStyle && {
          py: 1,
          px: 2,
          borderColor: !bolder
            ? "unset"
            : textcolor == ""
              ? "white"
              : textcolor,
          color: textcolor,
          width: "fit-content",
          border: bolder ? "solid" : "unset",
          bgcolor: "transparent",
        },
      ]}
      className={`w-full items-left  ${className}`}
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
}: CardProps) => {
  const BackgroundImage = {
    position: "relative",
    islotation: "isolate",
    zIndex: 1,
    "&::before": {
      content: "''",
      inset: 0,
      position: "absolute",
      backgroundImage: `url(${background})`,
      zIndex: -1,

      backgroundPosition: "center",
      objectFit: "cover",
      opacity: 0.3,
      filter: "blur(2px)",
    },
  };

  return (
    <Box
      className={`min-h-[10dvh] my-[1em] p-[1.5em]  sm:gap-[2em] relative box-border overflow-hidden ${className}`}
      sx={[
        {
          borderRadius: "2em",
          width: width,
          bgcolor: "#1743747c",
          boxShadow: 3,
          flexFlow: direction,
        },
        sx,
        background && BackgroundImage,
      ]}
    >
      {children}
    </Box>
  );
};

export const IImage = ({ src, disableClick }: ImageProps) => {
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.up("sm"), { noSsr: true });

  const [expanded, setExpanded] = useState(false);

  const interStyle = {
    position: "relative",
    width: "100%",
    aspectRatio:
      expanded && !disableClick ? "auto" : disableClick ? 1 / 1 : 4 / 2.8,
    overflow: "hidden",
    borderRadius: 12,
    cursor:
      expanded && !disableClick
        ? "zoom-out"
        : !disableClick
          ? "zoom-in"
          : "unset",
    background: "#2443503a",
    objectPosition: disableClick && "top",
  };

  const style = { ...interStyle };

  return (
    <motion.div
      layout
      onClick={() => setExpanded(!expanded && !disableClick)}
      style={style}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      <Box
        component={motion.div}
        layout
        animate={{
          scale: expanded && !disableClick ? 1 : disableClick ? 1 : 1.1,
          zIndex: expanded && !disableClick ? 10 : 1,
        }}
        sx={[
          {
            position: expanded && !disableClick ? "relative" : "absolute",
            inset: 0,
            width: "100%",
            height: expanded && !disableClick ? "auto" : "100%",
            objectFit: expanded && !disableClick ? "contain" : "cover",
            display: "block",
          },
        ]}
      >
        <Image src={src || "./pcmap.webp"} width="100%" />
      </Box>
    </motion.div>
  );
};

export const IBgImage = ({
  height = "60%",
  width = "60%",
  img,
  children,
  sx,
}: {
  height?: string;
  width?: string;
  img?: string;
  children?: React.ReactNode;
  sx?: any;
}) => {
  return (
    <Box
      className=""
      sx={[
        {
          position: "relative",
          isolation: "isolate",
          zIdex: 1,
          "&::before": {
            content: '""',
            position: "absolute",
            zIndex: -1,
            backgroundImage: `url(${img || "/pcmap.webp"})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            opacity: 0.4,
            filter: "blur(3px)",

            top: 0,
            right: 0,
            width: { xs: "100%", sm: width },
            height: { xs: height, sm: "100%" },
            bottom: { xs: "auto", sm: "auto" },
            left: { xs: 0, sm: "auto" },
            backgroundPosition: { xs: "center top", sm: "left top" },

            WebkitMaskImage: {
              xs: "linear-gradient(to bottom, black 20%, transparent 95%)",
              sm: "linear-gradient(to left, transparent 0%, black 0%, black 10%, transparent 50%)",
            },

            maskImage: {
              xs: "linear-gradient(to bottom, transparent 0%, black 50%, black 0%, transparent 100%)",
              sm: "linear-gradient(to left, transparent 0%, black 20%, black 0%, transparent 100%)",
            },
          },
        },
        sx,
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
  className?: any;
  sx?: any;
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
    px: disableGitter ? 0 : "1em",
  };

  const noStyle = {
    background: "unset",
    px: disableGitter ? "0" : "1em",
    pt: "2em",
  };

  return (
    <motion.div
      layout
      className="div"
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -30% 0px" }}
    >
      <Box
        component={motion.div}
        className={`mt-[2em] min-h-[20em] pb-[1.5em] relative context-border gap-[1.5em] sm:gap-[2em] flex overflow-hidden ${className}`}
        sx={[defaulfStyle, disableStyle && noStyle, sx]}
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
    </motion.div>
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
//=============================================================================type

type StyleType = "card" | "default";

interface ProfileProps {
  iconStyle?: boolean;
  color?: string;
  skills?: Any;
  role?: string;
  name?: string;
  img?: string;
  style?: StyleType;
  setMember?: Dispatch<SetStateAction<string>>;
}

type MenuProps = [BoxProps, StackProps] & {
  list: any;
  f?: number;
  l?: number;
  sx?: any;
  bold?: boolean;
  className?: string;
  setClick?: Dispatch<SetStateAction<string>>;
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
            <IText fx={1.5} fm={3} style="title" center>
              {name}
            </IText>
          </Box>
          <Box className="">
            <IImage src={img} />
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
                skills.map((item: any, i: number) => (
                  <ITextIcon disableStyle={!iconStyle} color={color} fx={1.2}>
                    {item?.icon}
                  </ITextIcon>
                ))}
            </Stack>
            <ITextIcon
              textcolor="primary.main"
              onClick={() => navigate(`/team/${name}`)}
              sx={{ mt: "1em" }}
            >
              View Bio
            </ITextIcon>
          </Box>
        </Box>
      </ICard>
    );
  }

  /**
   *  <IText fx={1.5} fm={3.4} style="title" center>
            {name}
          </IText>

          <IText center fx={1.3}>
            {role}
          </IText>
          <Stack className="items-center  w-full rounded-[2em]" direction="row">
            {skills &&
              skills.map((item: any, i: number) => (
                <ITextIcon disableStyle={!iconStyle} color={color} fx={1.2}>
                  {item?.icon}
                </ITextIcon>
              ))}
          </Stack>
          

          <ITextIcon
            onClick={() => navigate(`/team/${name}`)}
            sx={{ mt: "1em" }}
          >
            View Bio
          </ITextIcon>
   */
  return (
    <Box
      className=" gap-[1em] flex flow-col p-[1em] rounded-[2em]  my-[1em] "
      sx={{
        bgcolor: "#336e8b44",
        cursor: "pointer",
        "&:hover": {
          boxShadow: 3,
        },
      }}
      onClick={() => setMember(name)}
    >
      <Box className=" w-[5em] h-[5em] sm:w-[8em] sm:h-[8em] aspect-[1/1] rounded-full relative overflow-hidden relative">
        <Box
          className=" scale-110 object-cover object-[50%, 50%] absolute"
          component={"img"}
          src={img ?? ""}
          sx={{
            width: "100%",
            height: "100%",
          }}
        />
      </Box>
      <Stack className="relative grow  h-[6em] sm:h-auto w-[65%]">
        <Box className="  items-center flex">
          <IText
            style="title"
            color="primary.main"
            sx={{ p: 0 }}
            className="w-fit "
          >
            {name ?? ""}
          </IText>
        </Box>
        <Box className="px-2">
          <IText
            fx={1.2}
            style="caption"
            sx={{ p: 0 }}
            className="w-fit italic line-clamp-2"
          >
            {role ?? ""}
          </IText>
        </Box>
      </Stack>
    </Box>
  );
};

export const IContactButton = ({
  i,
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
    icon: {
      //transform: "scale(1.5)",
    },
  };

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
        style={{ height: "7em", width: "7em" }}
        className=""
      >
        <Box
          component="a"
          className="items-center justify-center"
          sx={variant.tile}
          href={url}
          target="_none"
          rel="noopener noreferrer"
        >
          {children}
        </Box>
      </motion.div>
    </>
  );
};

type formImputProps = {
  name?: string;
  placeholder?: string;
  type?: string;
  required?: string;
  rows?: number;
  multiline?: boolean;
  fieldText?: string;
  xs?: number;
  sm?: number;
};
export const IForm = ({
  formInput,
  message,
}: {
  formInput?: formImputProps;
  message?: string;
}) => {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ open: false, type: "success", msg: "" });
  const [toSubmit, setToSubmit] = useState("");

  useEffect(() => {
    const timeOut = setTimeout(() => {
      setLoading(false);
      setToast({
        open: true,
        type: "Time Out",
        msg: "Message time out.",
      });
    }, 10000);

    return () => clearTimeout(timeOut);
  }, [loading]);

  const hundleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formMessage = new FormData(e.target);

    formMessage.append("access_key", "1f5246fd-9f87-4d50-b9d0-90b5fd62a501");
    formMessage.append(
      "subject",
      "New Geocart Inquiry: " + formMessage.get("service"),
    );
    formMessage.append(
      "form_name",
      `Web ${message ?? ""} request`.toUpperCase(),
    );

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formMessage,
    });

    const result = await res();

    if (result.success) {
      setToast({
        open: true,
        type: "success",
        msg: `Message sent We'll get back to you on your ${formMessage.get("phone")}`,
      });
      e.target.reset();
    } else {
      setToast({
        open: true,
        type: "error",
        msg: "Something went wrong, Try making call direct.",
      });
    }

    setLoading(false);
    console.log(formMessage);
  };

  return (
    <Box component="form" onSubmit={(e) => hundleSubmit(e)} className="">
      <input type="checkbox" name="botcheck" style={{ display: "none" }} />
      <Grid container spacing={2}>
        {formInput?.map((input) => {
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
            <Grid size={{ xs: xs, sm: sm }}>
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
        <IButton
          type="submit"
          sx={{}}
          //bgcolor="primary.main"
        >
          {loading ? "sending..." : "Send Now"}
        </IButton>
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

export const IMenu = ({
  list,
  f = 0,
  l = 20,
  sx,
  bold,
  className,
  setClick,
  ...rootProps
}: MenuProps) => {
  const navigate = useNavigate();

  return (
    <Stack spacing={1.2} className={` ${className}`} {...rootProps}>
      {list.slice(f, l).map((item, i) => (
        <motion.div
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
              setClick(item.name);
            }}
            className=" rounded-lg"
            sx={{
              width: "100%",
            }}
          >
            <IconButton
              classMame=""
              sx={{
                justifyContent: "start !important",
                fontWeight: bold && "bold",
                borderRadius: "unset",
                width: "100%",
              }}
            >
              <IText bold className="p-[0] gap-[1em] flex items-center">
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

interface ItemsProps {
  list: string;
  disableTyle?: boolean;
  isTab?: boolean;
}

export const AdsCard = ({ list, disableTyle }: ItemsProps) => {
  type listProps = {
    label: string;
    service: string;
    img: string;
  };

  return (
    <Grid container spacing={{ xs: "3em", sm: "3em" }}>
      {list.map((item: listProps) => {
        const { label, service, img } = item;
        return (
          <Grid size={12}>
            <Grid className="" size={12}>
              <Box className=" flex gap-[2em] px-[1em] sm:px-[6em] py-[1em]">
                <IText style="title">{label}</IText>
                <Box className="flex items-center justify-center">
                  {item.icon ?? ""}
                </Box>
              </Box>
            </Grid>
            <ICard
              sx={{
                mt: "0",
                cursor: "pointer",
                mx: { sm: "4em" },
                //minHeight: { xs: "80dvh", md: "85dvh" },
                display: "flex",
                justifyContent: "space-arround",
              }}
            >
              <>
                <Grid
                  className=""
                  container
                  spacing={4}
                  direction={{ xs: "column-reverse", sm: "row" }}
                >
                  <Grid className="" size={{ xs: 12, sm: 4 }}>
                    <IImage src={img} />
                  </Grid>
                  <Grid
                    className="flex items-center align-center"
                    size={{ xs: 12, sm: 8 }}
                  >
                    <Box className="w-full">
                      {typeof service == "object" ? (
                        service.slice(0, 3).map((item) => (
                          <IText center smAlign="left" fm={2} fx={1.2}>
                            {item}{" "}
                          </IText>
                        ))
                      ) : (
                        <IText center smAlign="left" fm={2} fx={1.2}>
                          {service}
                        </IText>
                      )}
                    </Box>
                  </Grid>
                </Grid>
                <Box className="pt-[1em]">
                  <ITextIcon bolder textcolor="white" disableStyle>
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
/**
 *    <>
                <Box>
                  <ITextIcon
                    sx={{
                      borderRadius: "50px",
                      height: "2em",
                      //bgcolor: "#174374",
                      fontSize:disableTyle ? "2.5em" : "1.5em"
                    }}
                    disableStyle = {disableTyle}
                    bgcolor={[disableTyle && "transparent"]}
                    color= {[disableTyle && "white"]}
                    textSx={{ p: 0 }}
                  >
                    {label}
                  </ITextIcon>
                </Box>

                <Box className="flex items-center justify-center">
                  {item.icon ?? ""}
                </Box>
                <Box>
                  {typeof service == "object" ? (
                    service.slice(0, 2).map((item) => (
                      <IText center fm={2}>
                        {item}{" "}
                      </IText>
                    ))
                  ) : (
                    <IText center fm={2}>
                      {service}
                    </IText>
                  )}
                </Box>

                <IImage src={img} />
              </>
 */
