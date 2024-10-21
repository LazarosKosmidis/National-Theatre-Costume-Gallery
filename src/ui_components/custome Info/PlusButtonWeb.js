import { IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CostumeUiLabel from "./CostumeUiLabel";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useStateContext } from "../../global_context/StateContext";

function PlusButtonWeb() {
  const [showTypography, setShowTypography] = useState(true);
  const webPlusButtonRef = useRef();
  const { selectedDoll, isInfoPopupOpen, setIsInfoPopupOpen } = useStateContext();
  useEffect(() => {
    if (isInfoPopupOpen) animateOnOpenWeb();
    // eslint-disable-next-line
  }, []);

  function handleWebPlusButtonClick(e) {
    e.preventDefault();
    if (isInfoPopupOpen) animateOnCloseWeb();
    else animateOnOpenWeb();
  }

  function animateOnOpenWeb() {
    gsap.to(webPlusButtonRef.current, {
      top: "8%",
      rotation: 45,
      onComplete: () => {
        setIsInfoPopupOpen(true);
        setShowTypography(false);
        gsap.to(webPlusButtonRef.current, {
          rotation: -135,
          duration: 0.9,
        });
      },
    });
  }

  function animateOnCloseWeb() {
    setIsInfoPopupOpen(false);
    gsap.to(webPlusButtonRef.current, {
      top: "40%",
      rotation: 90,
      onComplete: () => {
        setShowTypography(true);
      },
    });
  }

  return (
    <>
      <IconButton
        ref={webPlusButtonRef}
        sx={{
          backgroundColor: "white",
          position: "absolute",
          left: "61.5%",
          top: "40%",
          width: "33px",
          height: "33px",
          "&:hover": { backgroundColor: "white" },
          zIndex: 5,
        }}
        onClick={handleWebPlusButtonClick}
        onContextMenu={(e) => e.preventDefault()}>
        <AddIcon />
      </IconButton>
      {showTypography && <CostumeUiLabel selectedDoll={selectedDoll} />}
    </>
  );
}

export default PlusButtonWeb;
