import { Button, Typography } from "@mui/material";
import { useStateContext } from "../../global_context/StateContext";

function LanguageButton({ isOnLoading }) {
  const { locale, setLocale } = useStateContext();
  const BoxStyle = {
    width: "30px",
    height: "30px",
    fontSize: "calc(10px + 2vmin)",
    fontWeight: "bold",
    border: "2px solid black",
    color: "black",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    "&:hover": {
      backgroundColor: "transparent",
    },
  };

  const handleClick = () => {
    setLocale(locale === "GR" ? "EN" : "GR");
  };

  return (
    <>
      <Button
        sx={{
          position: isOnLoading ? "relative" : "absolute",
          top: "5%",
          // right: '35%',
          display: "flex",
          justifyContent: "flex-start",
          zInder: 5,
          "&:hover": { backgroundColor: "transparent" },
        }}
        onClick={handleClick}
        disableRipple
        onContextMenu={(e) => e.preventDefault()}>
        <div
          style={{
            ...BoxStyle,
            backgroundColor: locale !== "GR" ? "black" : "white",
          }}>
          <Typography sx={{ textTransform: "none" }}>{"Ελ"}</Typography>
        </div>
        <div
          style={{
            ...BoxStyle,
            backgroundColor: locale === "GR" ? "black" : "white",
          }}>
          <Typography sx={{ textTransform: "none" }}>{"En"}</Typography>
        </div>
      </Button>
    </>
  );
}

export default LanguageButton;
