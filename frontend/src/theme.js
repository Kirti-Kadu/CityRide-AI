
import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  styles: {
    global: {
      body: {
        bg: "#F5F7FB",
        color: "#172033",
        fontFamily: "Inter, sans-serif",
      },
    },
  },
  colors: {
    brand: {
      500: "#3867F4",
      600: "#2853D8",
    },
  },
});

export default theme;
