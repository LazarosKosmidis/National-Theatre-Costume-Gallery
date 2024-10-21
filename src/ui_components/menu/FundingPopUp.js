import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap/gsap-core";
import Typography from "@mui/material/Typography";
import { IconButton, Card, CardActions, CardHeader, Box } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";

/* TODO develop component */
function FundingPopup({ showFundingPopup, setShowFundingPopup, setIsMenuVisible }) {
  const nodeRef = useRef(null);
  const [MenuForPhones, setMenuForPhones] = useState(false);

  function handleWindowResize() {
    const windowWidth = window.innerWidth;
    // Adjust the icon size based on the window width
    const newPhoneSize = windowWidth < 480 ? true : false;

    setMenuForPhones(newPhoneSize);
  }

  useEffect(() => {
    window.addEventListener("resize", handleWindowResize);
    handleWindowResize(); // Call it initially to set the initial icon size
    return () => {
      window.removeEventListener("resize", handleWindowResize);
    };
  }, []);

  useEffect(() => {
    if (showFundingPopup) {
      const popupElement = nodeRef.current;
      gsap.to(popupElement, { opacity: 1, duration: 1 });
    }
  }, [showFundingPopup]);

  const PADING_X = "8%";

  return (
    showFundingPopup && (
      <Card
        sx={{
          opacity: 0,
          backgroundColor: "white",
          height: MenuForPhones ? "100%" : "80%",
          width: MenuForPhones ? "100%" : "30%",
          zIndex: 5,
          position: "fixed",
          display: "inline-grid",
          top: MenuForPhones ? 0 : "9%",
          left: MenuForPhones ? 0 : "59%",
          paddingX: MenuForPhones ? 0 : 5,
          borderRadius: 0,
          boxShadow: 0,
          overflowY: "auto",
          overflowX: "hidden",
        }}
        ref={nodeRef}
        onContextMenu={(e) => e.preventDefault()}>
        <Box
          sx={{
            // position: MenuForPhones ? "absolute"
            // top: MenuForPhones ? "8%" : null,
            // display: "flex",
            // flexDirection: "column",
            // justifyContent: "center",
            userSelect: "none",
          }}>
          <CardActions
            sx={{
              position: "relative",
              top: "5%",
              display: "flex",
              justifyContent: "space-between",
            }}
            onContextMenu={(e) => e.preventDefault()}>
            <IconButton
              aria-label="delete"
              sx={{
                borderRadius: 0,
                background: "white",
                color: "black",

                minWidth: "fit-content",
                zIndex: 3,
                "&:hover": { backgroundColor: "white" },
                marginRight: "40px",
              }}
              onClick={() => {
                setShowFundingPopup(false);
                setIsMenuVisible(true);
              }}>
              <ClearIcon sx={{ fontSize: "30px" }} />
            </IconButton>
          </CardActions>
          <CardHeader
            sx={{ px: PADING_X, minWidth: "fit-content" }}
            title={
              <Typography
                sx={{
                  fontSize: MenuForPhones ? 30 : "clamp(15px,5vmin,53px)", // TODO: CHECK,
                }}
                color="#76A4AC">
                Funding
              </Typography>
            }></CardHeader>
        </Box>
      </Card>
    )
  );
}

export default FundingPopup;
