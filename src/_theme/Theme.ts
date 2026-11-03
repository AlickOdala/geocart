import { createTheme } from "@mui/material/styles";

const colorPalette = {
  primary: {
    main: "#65cad2",
    //light:"",
    dark:"#0081a1",
    contrastText: "#162739",
  },
  secondary: {
  main: "#feb913",
  //light: "",
  dark: "#d68029",
  contrastText: "#162739"
  },
  background: { default: "#162739", paper: "#2d5161" },
  text: { primary: "#c2cfdf", secondary: "#feb913" },
  gray:{
50:"#b9b9b9",
100:"#474747",
200:"#323232",
300:"#272727",
500:"#181818",
600:"#151515",
700:"#121212"
  }
};

export const Theme = createTheme({
  palette: colorPalette,
});
