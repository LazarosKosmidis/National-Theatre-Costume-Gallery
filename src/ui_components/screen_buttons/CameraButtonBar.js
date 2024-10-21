import React, { useState, useEffect } from "react";
import { Box, IconButton } from "@mui/material";
import CircleIcon from "@mui/icons-material/Circle";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import useMediaQuery from "@mui/material/useMediaQuery"; // Import the useMediaQuery hook
import { useStateContext } from "../../global_context/StateContext";

const CameraButtonBar = () => {
  const MenuForPhones = useMediaQuery("(max-width:600px)");

  const { selectedDoll, setSelectedDoll, setMode, onMove, setOnMove, setIsInfoPopupOpen, exhibition } = useStateContext();
  const [shouldRender, setShouldRender] = useState(true);

  const isButtonDisabled = onMove;
  const costumesTable = exhibition.data.slice().sort((doll1, doll2) => (doll1.attributes.position > doll2.attributes.position ? 1 : -1));
  useEffect(() => {
    // Define a function to handle window resize
    const handleResize = () => {
      const screenHeight = window.innerHeight;
      const thresholdHeight = 400; // Adjust this value as needed

      // Update the state to determine whether the component should render
      setShouldRender(screenHeight >= thresholdHeight);
    };

    // Add an event listener for window resize
    window.addEventListener("resize", handleResize);

    // Initial check on component mount
    handleResize();

    // Remove the event listener when the component unmounts
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  function findIndex() {
    return costumesTable.findIndex((doll) => {
      return doll.id === selectedDoll.id;
    });
  }

  function storeSelectedDollData(selectedDoll) {
    return {
      id: selectedDoll.id,
      position: [selectedDoll.attributes.costumePosition.x, selectedDoll.attributes.costumePosition.y, selectedDoll.attributes.costumePosition.z],
      targetPosition: selectedDoll.attributes.targetPosition,
    };
  }

  return (
    shouldRender && (
      <Box
        sx={{
          position: "fixed",
          // border: "1px solid black",
          display: "flex",
          justifyContent: "space-between",
          bottom: "30px",
          left: "50%",
          width: MenuForPhones ? "200px" : "500px",
          transform: "translateX(-50%)",
        }}>
        <IconButton
          sx={{ borderRadius: 0, width: "40%" }}
          disabled={isButtonDisabled}
          variant="contained"
          style={{ color: isButtonDisabled ? "grey" : "grey" }}
          onContextMenu={(e) => e.preventDefault()}
          onClick={() => {
            setOnMove(true);
            setIsInfoPopupOpen(false);
            setSelectedDoll(
              findIndex() - 1 < 0
                ? storeSelectedDollData(costumesTable[costumesTable.length - 1])
                : storeSelectedDollData(costumesTable[findIndex() - 1])
            );
          }}>
          <ArrowBackIosNewIcon sx={{ color: "grey", fontSize: MenuForPhones ? 35 : 50 }} />
        </IconButton>

        <IconButton
          sx={{ width: "20%", borderRadius: 0 }}
          disabled={isButtonDisabled || selectedDoll.id === null}
          onClick={() => {
            setMode("navigate");
            setOnMove(true);
            setIsInfoPopupOpen(false);
            setSelectedDoll({
              position: [],
              id: null,
              targetPosition: {},
            });
          }}
          style={{
            color: isButtonDisabled || selectedDoll.id === null ? "grey" : "black",
          }}
          onContextMenu={(e) => e.preventDefault()}>
          <CircleIcon sx={{ color: "grey", fontSize: MenuForPhones ? 25 : 30 }} />
        </IconButton>

        <IconButton
          sx={{ borderRadius: 0, width: "40%" }}
          disabled={isButtonDisabled}
          variant="contained"
          style={{ color: isButtonDisabled ? "grey" : "grey", letterSpacing: "3px" }}
          onContextMenu={(e) => e.preventDefault()}
          onClick={() => {
            setOnMove(true);
            setIsInfoPopupOpen(false);
            setSelectedDoll(
              findIndex() + 1 > costumesTable.length - 1
                ? storeSelectedDollData(costumesTable[0])
                : storeSelectedDollData(costumesTable[findIndex() + 1])
            );
          }}>
          <ArrowForwardIosIcon sx={{ color: "grey", fontSize: MenuForPhones ? 35 : 50 }} />
        </IconButton>
      </Box>
    )
  );
};

export default CameraButtonBar;
