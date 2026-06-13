import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap/gsap-core";
import Typography from "@mui/material/Typography";
import { Button, Card, CardActions, CardContent, CardHeader, Box } from "@mui/material";
import { infoPopupShowLess, infoPopupShowMore } from "../../sources/content/app_standard_content/buttonsContent";
import { InfoPopupDetails } from "../../sources/content/app_standard_content/typographyContent";

import { findCostumeById } from "../../data/findCostumeById";
import { useStateContext } from "../../global_context/StateContext";

const InfoPopup = () => {
  const nodeRef = useRef(null);
  const { exhibition, selectedDoll, locale, isInfoPopupOpen } = useStateContext();
  const [MenuForPhones, setMenuForPhones] = useState(false);
  const [isTextExpanded, setIsTextExpanded] = useState(false);

  useEffect(() => {
    if (isInfoPopupOpen) {
      setIsTextExpanded(false);
      const popupElement = nodeRef.current;
      gsap.to(popupElement, { opacity: 1, duration: 1 });
    }
  }, [isInfoPopupOpen]);

  const costume = findCostumeById(selectedDoll.id, exhibition);

  const handleWindowResize = () => {
    const windowWidth = window.innerWidth;
    // Adjust the icon size based on the window width
    const newPhoneSize = windowWidth < 1200 ? true : false;

    setMenuForPhones(newPhoneSize);
  };

  useEffect(() => {
    window.addEventListener("resize", handleWindowResize);
    handleWindowResize(); // Call it initially to set the initial icon size
    return () => {
      window.removeEventListener("resize", handleWindowResize);
    };
  }, []);

  const PADING_X = "8%";
  return (
    isInfoPopupOpen && (
      <Card
        sx={{
          opacity: 0,
          backgroundColor: "white",
          height: MenuForPhones ? "100%" : "80%",
          width: MenuForPhones ? "100%" : "37%",
          zIndex: 5,
          position: "fixed",
          alignItems: "center",
          display: "inline-grid",
          bottom: MenuForPhones ? 0 : "13%",
          right: MenuForPhones ? 0 : "2%",
          paddingX: MenuForPhones ? 0 : 5,
          borderRadius: 0,
        }}
        ref={nodeRef}
        onContextMenu={(e) => e.preventDefault()}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            userSelect: "none",
          }}>
          <CardHeader
            sx={{ px: PADING_X, minWidth: "fit-content" }}
            title={
              <Typography
                sx={{
                  fontSize: MenuForPhones ? 30 : "clamp(15px,4vmin,53px)",
                }}
                color="#76A4AC">
                {costume.attributes.playYear}
              </Typography>
            }
            subheader={
              <Typography
                sx={{
                  fontSize: MenuForPhones ? 20 : "clamp(10px,3vmin,33px)",
                }}>
                {locale === "GR" ? costume.attributes.actorRole.el : costume.attributes.actorRole.en}
              </Typography>
            }></CardHeader>
          <CardContent
  sx={{
    px: PADING_X,
    height: MenuForPhones ? "250px" : "300px",
  }}
>
</CardContent>
          <CardActions sx={{ px: PADING_X, display: "flex", justifyContent: "flex-end" }}>
            <Button
              onClick={() => {
                // setIsTextExpanded((prevExpanded) => !prevExpanded);
              }}
              disableRipple
              href={costume.attributes.linkPage}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ display: isTextExpanded ? "none" : "block" }} // hide button when isTextExpanded is true
            >
            </Button>
          </CardActions>
        </Box>
      </Card>
    )
  );
};

export default InfoPopup;
