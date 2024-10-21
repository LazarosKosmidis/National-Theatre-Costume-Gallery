import AddIcon from "@mui/icons-material/Add";
import { Fade, IconButton } from "@mui/material";
import React, { useRef } from "react";
import { useStateContext } from "../../global_context/StateContext";

function PlusButtonMobile() {
  // const [showTypography, setShowTypography] = useState(true);
  const mobilePlusButtonRef = useRef();
  const { isInfoPopupOpen, setIsInfoPopupOpen } = useStateContext();
  function handleMobilePlusButtonClick(e) {
    e.preventDefault();
    if (isInfoPopupOpen) animateOnCloseMobile();
    else animateOnOpenMobile();
  }

  function animateOnOpenMobile() {
    setIsInfoPopupOpen(true);
    // TODO do we want year & title labels in mobile?
    // setShowTypography(false);
  }

  function animateOnCloseMobile() {
    setIsInfoPopupOpen(false);
    // TODO do we want year & title labels in mobile?
    // setShowTypography(true);
  }

  return (
    <>
      <Fade in={true} timeout={{ enter: 1000, exit: 500 }}>
        <IconButton
          ref={mobilePlusButtonRef}
          disableRipple
          sx={{
            backgroundColor: "white",
            position: "absolute",
            bottom: isInfoPopupOpen ? "90%" : "20%",
            left: isInfoPopupOpen ? "85%" : "47.5%",
            width: "33px",
            height: "33px",
            "&:hover": { backgroundColor: "white" },
            zIndex: 5,
          }}
          onClick={handleMobilePlusButtonClick}
          onContextMenu={(e) => e.preventDefault()}>
          <AddIcon sx={{ transform: isInfoPopupOpen ? "rotate(45deg)" : "" }} />
        </IconButton>
      </Fade>
      {/* TODO do we want year & title labels in mobile? */}
      {/*{showTypography && <CostumeUiLabel selectedDoll={selectedDoll} />}*/}
    </>
  );
}

export default PlusButtonMobile;
