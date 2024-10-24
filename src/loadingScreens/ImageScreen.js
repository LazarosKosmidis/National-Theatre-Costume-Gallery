import React, { useEffect, useRef } from "react";
import Button from "@mui/material/Button";
import { Box, Typography } from "@mui/material";
import Logo from "../ui_components/screen_buttons/Logo";
import gsap from "gsap";
import { entranceButton } from "../sources/content/app_standard_content/buttonsContent";
import { enterScreenHeader, enterScreenSubHeader } from "../sources/content/app_standard_content/typographyContent";
import useMediaQuery from "@mui/material/useMediaQuery"; // Import the useMediaQuery hook
import { CostumesInfoLoaderFromStrapi } from "../data/CostumesInfoLoader";
import { useStateContext } from "../global_context/StateContext";

const ImageScreen = ({ setRenderScreen, renderScreen }) => {
  const ImageScreenRef = useRef(null);
  const buttonRef = useRef(null);
  const h1Ref = useRef(null);
  const h2Ref = useRef(null);
  const MenuForPhones = useMediaQuery("(max-width:480px)");

  //Load Info Costumes
  const { exhibition, setExhibition, locale } = useStateContext();

  useEffect(() => {
    const runQueries = async () => {
      await CostumesInfoLoaderFromStrapi(setExhibition, exhibition);
    };
    runQueries().then(() => { });
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (ImageScreenRef.current) {
      gsap.to(ImageScreenRef.current, { opacity: 1, duration: 1.5 });
    }
  }, [ImageScreenRef]);

  const imageStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 0,
    width: "100%",
    height: "100%",
    objectFit: MenuForPhones ? "none" : "cover",
  };

  const enterButtonStyle = {
    width: "fit-content",
    paddingLeft: "75px",
    paddingRight: "75px",
    zIndex: 2,
    position: "absolute",
    top: "44%",
    background: "#000000",
    color: "#FFFFFF",
    fontSize: "clamp(9px,5vmin,30px)", // TODO: CHECK
    borderRadius: 10,
    marginTop: "2%",
  };

  const textStyle = {
    zIndex: 2,
    textAlign: "center",
    letterSpacing: 0,
    userSelect: "none", // Make the text unselectable
  };

  const handleButtonClickColor = () => {
    gsap.to(buttonRef.current, {
      backgroundColor: "white",
      color: "black",
      duration: 0.5, // Animation duration in seconds
      onComplete: () => {
        setTimeout(() => {
          handleH1H2Animation();
        }, 500);
        setTimeout(() => {
          handleButtonClickOpacity();
        }, 500);
        setTimeout(() => {
          setRenderScreen("loadingScreen");
        }, 2500);
      },
    });
    // Disable the button
    buttonRef.current.disabled = true;
    // Remove the pointer change
    buttonRef.current.style.cursor = "auto";
  };

  const handleH1H2Animation = () => {
    gsap.to([h1Ref.current, h2Ref.current], {
      y: -1000, // Move them up
      opacity: 0, // Make them disappear
      duration: 3,
    });
  };

  const handleButtonClickOpacity = () => {
    gsap.to(buttonRef.current, {
      opacity: 0,
      duration: 1, // Animation duration in seconds
    });
    // Disable the button
    buttonRef.current.disabled = true;
    // Remove the pointer change
    buttonRef.current.style.cursor = "auto";
  };

  return (
    <Box
      sx={{
        opacity: 0,
        position: "absolute",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
      }}
      ref={ImageScreenRef}
      onContextMenu={(e) => e.preventDefault()}>
      <img src="./textures/StartingScreen/first_screen.jpg" alt="Starting Screen" style={imageStyle} draggable="false" />

      {/* <Logo /> */}

      <Box
        sx={{
          position: "absolute",
          top: "0",
          left: "0",
          width: "100%",
          height: "100%",
          background: "rgba(0, 0, 0, 0.4)", // Black background with 70% opacity
          zIndex: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "200px",
        }}>
        <Typography
          ref={h1Ref}
          sx={{
            ...textStyle,
            position: "absolute",
            top: "32%",
            color: "#FFFFFF",
            fontSize: [
              "clamp(15px, 5vmin, 48px)", // 48px for larger screens
            ],
          }}>
          {locale === "GR" ? enterScreenHeader.el : enterScreenHeader.en}
        </Typography>

        <Typography
          ref={h2Ref}
          style={{
            ...textStyle,
            position: "absolute",
            top: "40%", // Adjust the bottom property for positioning
            color: "#F1F1F1",
            fontSize: ["clamp(10px, 4vmin, 30px)"],
          }}>
          {/* {locale === "GR" ? "«" + enterScreenSubHeader.el + "»" : "«" + enterScreenSubHeader.en + "»"} */}
        </Typography>
        <Button
          ref={buttonRef} // Assign the button ref
          variant="contained"
          color="primary"
          style={enterButtonStyle}
          onClick={() => {
            handleButtonClickColor();
          }}>
          {locale === "GR" ? entranceButton.el : entranceButton.en}
        </Button>
      </Box>
    </Box>
  );
};
export default ImageScreen;
