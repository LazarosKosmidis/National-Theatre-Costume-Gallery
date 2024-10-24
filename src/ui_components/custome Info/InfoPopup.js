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
          <CardContent sx={{ px: PADING_X }}>
            <Typography
              style={{
                fontSize: MenuForPhones ? 15 : "clamp(10px,1.5vmin,18px)",
              }}>
              {locale === "GR" ? InfoPopupDetails.role.el : InfoPopupDetails.role.en}:{" "}
              <b style={{ marginLeft: "10px" }}>{locale === "GR" ? costume.attributes.author.el : costume.attributes.author.en}</b>
            </Typography>
            <Typography
              style={{
                fontSize: MenuForPhones ? 15 : "clamp(10px,1.5vmin,18px)",
              }}>
              {locale === "GR" ? InfoPopupDetails.play.el : InfoPopupDetails.play.en}:
              <b style={{ marginLeft: "10px" }}>
                {locale === "GR" ? <i>{costume.attributes.playTitle.el}</i> : <i>{costume.attributes.playTitle.en}</i>}
              </b>
            </Typography>
            <Typography
              style={{
                fontSize: MenuForPhones ? 15 : "clamp(10px,1.5vmin,18px)",
              }}>
              {locale === "GR" ? InfoPopupDetails.costumeDesigner.el : InfoPopupDetails.costumeDesigner.en}:
              <>
                <b style={{ marginLeft: "10px" }}>{locale === "GR" ? costume.attributes.creator.el : costume.attributes.creator.en}</b>
              </>
            </Typography>
            <Typography
              style={{
                fontSize: MenuForPhones ? 15 : "clamp(10px,1.5vmin,18px)",
              }}>
              {locale === "GR" ? InfoPopupDetails.director.el : InfoPopupDetails.director.en}:
              <b style={{ marginLeft: "10px" }}>{locale === "GR" ? costume.attributes.director.el : costume.attributes.director.en}</b>
            </Typography>
            <Typography
              style={{
                fontSize: MenuForPhones ? 15 : "clamp(10px,1.5vmin,18px)",
              }}>
              {locale === "GR" ? InfoPopupDetails.actor.el : InfoPopupDetails.actor.en}:
              <b style={{ marginLeft: "10px" }}>{locale === "GR" ? costume.attributes.actor.el : costume.attributes.actor.en}</b>
            </Typography>
          </CardContent>
          <CardContent sx={{ px: PADING_X, textAlign: "justify" }}>
            <Typography
              sx={{
                fontSize: MenuForPhones ? 13 : "clamp(5px,1.3vmin,16px)",
                height: isTextExpanded ? "250%" : "none",
                pr: 1,
                display: "-webkit-box",
                overflow: MenuForPhones ? "auto" : "hidden",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: MenuForPhones ? (isTextExpanded ? 25 : 15) : 35,
              }}
              dangerouslySetInnerHTML={{
                __html: locale === "GR" ? costume.attributes.content.el : costume.attributes.content.en,
              }}></Typography>
          </CardContent>
          {/* <CardActions sx={{ px: PADING_X, display: "flex", justifyContent: "flex-end" }}>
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
              {/* {locale === "GR" ? (
                <Typography fontSize={15} color="grey">
                  {isTextExpanded ? infoPopupShowLess.el : infoPopupShowMore.el}
                </Typography>
              ) : (
                <Typography fontSize={15} color="grey">
                  {isTextExpanded ? infoPopupShowLess.en : infoPopupShowMore.en}
                </Typography>
              )} */}
            {/* </Button> */} */}
          {/* </CardActions> */}
        </Box>
      </Card>
    )
  );
};

export default InfoPopup;
