import { Box, Typography } from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import { findCostumeById } from "../../data/findCostumeById";
import { useStateContext } from "../../global_context/StateContext";

const mobileScreenMaxWidth = 600;

const CostumeUiLabel = ({ selectedDoll }) => {
  const isMobileScreen = useMediaQuery(`(max-width:${mobileScreenMaxWidth}px)`);
  const { exhibition, locale } = useStateContext();

  const costume = findCostumeById(selectedDoll.id, exhibition);

  return (
    <Box
      sx={{
        marginTop: "50px",
        maxWidth: isMobileScreen ? "90%" : "25%",
        paddingX: isMobileScreen ? 0 : 0,
        height: "fit-content",
        // border: "1px solid black",
        position: "fixed",
        left: "61.5%",
        top: isMobileScreen ? null : "40%",
        bottom: isMobileScreen ? "8%" : null,
        transform: isMobileScreen ? "translate(-50%,-50%)" : null,
        textAlign: isMobileScreen ? "center" : null,
        // backdropFilter: "blur(10px)", // Add this line
      }}
      onContextMenu={(e) => e.preventDefault()}>
      {/* <Typography
        color="#76A4AC"
        sx={{
          fontSize: isMobileScreen ? "30px" : "53px",
          letterSpacing: 0,
          whiteSpace: 0,
          userSelect: "none",
        }}>
        {costume.attributes.playYear}
      </Typography> */}
      <Typography
        color="#000000"
        sx={{
          // fontSize: isMobileScreen ? "15px" : "23px",
          fontSize: isMobileScreen ? "30px" : "40px",
          letterSpacing: 0,
          userSelect: "none",
        }}>
        {locale === "GR" ? costume.attributes.title.el : costume.attributes.title.en}
      </Typography>
    </Box>
  );
};
export default CostumeUiLabel;
