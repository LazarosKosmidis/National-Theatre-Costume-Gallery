import React from "react";
import { Box, Typography } from "@mui/material";
import Logo from "../ui_components/screen_buttons/Logo";
import useMediaQuery from "@mui/material/useMediaQuery"; // Import the useMediaQuery hook
import LinearProgress from "@mui/material/LinearProgress";
import { useSelector } from "react-redux";

// import { CostumesInfoLoaderFromJson, CostumesInfoLoaderFromStrapi } from "../data/CostumesInfoLoader";

function LoadingScreen() {
  const MenuForPhones = useMediaQuery("(max-width:480px)");
  const imageStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: MenuForPhones ? "none" : "cover",
  };

  const costumePercentage = useSelector((state) => state.percentage.percentage);

  // if (isloading) return <></>; //enable when LoadFromStrapi

  return (
    <Box
      sx={{
        opacity: 1,
        position: "absolute",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        zIndex: 4,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        userSelect: "none",
      }}>
      <img
        src="./textures/StartingScreen/first_screen.jpg"
        alt="Starting Screen"
        style={imageStyle}
        draggable="false"
        onContextMenu={(e) => e.preventDefault()}
      />
      {/* <Logo draggable="false" onContextMenu={(e) => e.preventDefault()} /> */}
      <Box
        sx={{
          position: "absolute",
          top: "0",
          left: "0",
          width: "100%",
          height: "100%",
          background: "rgba(0, 0, 0, 0.4)",
          zIndex: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}>
        <Box
          sx={{
            zIndex: 10,
            width: "50%",
            height: "fit-content",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
          draggable="false"
          onContextMenu={(e) => e.preventDefault()}>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
            draggable="false"
            onContextMenu={(e) => e.preventDefault()}>
            <Typography
              sx={{
                marginRight: "2%",
                fontSize: "calc(14px + 1vw)", // Adjust the formula as needed
                userSelect: "none",
              }}
              color="#FFFFFF"
              draggable="false">
              LOADING
            </Typography>
            <Typography
              sx={{
                marginRight: "2%",
                fontSize: "calc(14px + 1vw)", // Adjust the formula as needed
              }}
              color="#FFFFFF">
              {(costumePercentage / 0.8).toFixed(0)} %
            </Typography>
          </Box>

          <LinearProgress
            variant="determinate"
            color="inherit"
            value={costumePercentage / 0.8}
            sx={{ width: "100%", height: "30px", color: "white" }}
          />
        </Box>
      </Box>
    </Box>
  );
}

export default LoadingScreen;
