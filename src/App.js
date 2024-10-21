import React, { useState } from "react";
import IntroVideo from "./loadingScreens/IntroVideo";
import ImageScreen from "./loadingScreens/ImageScreen";
import Experience from "./Experience";
import LanguageButton from "./ui_components/screen_buttons/LanguageButton";
import { Box, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import RobotoLight from "./assets/fonts/Roboto-Light.ttf";

function App() {
  const MenuForPhones = useMediaQuery("(max-width:480px)");
  const [renderScreen, setRenderScreen] = useState("videoScreen");

  function handleLoadingScreenClick() {
    setRenderScreen("loadingScreen");
  }

  let theme = createTheme({
    typography: {
      fontFamily: "Roboto-Light",
      fontSize: 13,
      button: {
        textTransform: "none",
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          "@font-face": {
            fontFamily: "Roboto-Light",
            // fontWeight: 'bold',
            fontStyle: "normal",
            src: `url(${RobotoLight}) format("truetype")`,
            /* Set fontWeight value in Typography component (100-1000) */
          },
        },
      },
    },
  });
  // TODO does this help dynamic fonts?
  // theme = responsiveFontSizes(theme);

  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {renderScreen === "videoScreen" && (
          <>
            <IntroVideo setRenderScreen={setRenderScreen} />
            <Box
              sx={{
                position: "absolute",
                bottom: MenuForPhones ? "50px" : "50px",
                right: "2%",
                transform: "translate(0,-50%)",
              }}>
              <LanguageButton isOnLoading={true} />
            </Box>
          </>
        )}
        {renderScreen === "imageScreen" && (
          <>
            <ImageScreen setRenderScreen={setRenderScreen} renderScreen={renderScreen} onLoadingScreenClick={handleLoadingScreenClick} />
            <Box
              sx={{
                position: "absolute",
                bottom: MenuForPhones ? "50px" : "50px",
                right: "2%",
                transform: "translate(0,-50%)",
              }}>
              <LanguageButton isOnLoading={true} />
            </Box>
          </>
        )}
        {renderScreen === "loadingScreen" && <Experience />}
      </ThemeProvider>
    </>
  );
}

export default App;
