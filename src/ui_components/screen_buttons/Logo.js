import { IconButton } from "@mui/material";
import React from "react";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useStateContext } from "../../global_context/StateContext";

const Logo = () => {
  const MenuForPhones = useMediaQuery("(max-width:480px)");
  const { locale } = useStateContext();
  const imgStyle = {
    position: "absolute",
    top: MenuForPhones ? "50px" : "100px",
    left: "2%",
    borderRadius: 0,
    filter: "brightness(0) invert(1)", // This will make the image white
    zIndex: 2,
  };

  return (
    <>
      {locale === "GR" ? (
        <IconButton
          style={{
            ...imgStyle,
            transform: "translate(0,-50%)",
          }}
          href="https://www.n-t.gr/"
          target="_blank"
          rel="noopener noreferrer"
          disableRipple
          draggable="false" // Disable drag-and-drop for the entire button
          onContextMenu={(e) => e.preventDefault()}>
          <img
            style={{
              width: MenuForPhones ? "78px" : "120px",
              height: MenuForPhones ? "48px" : "80px",
            }}
            src={"./textures/Logo/ntlogo.svg"}
            alt="Logo"
            draggable="false" // Disable drag-and-drop
          />
        </IconButton>
      ) : (
        <IconButton
          style={{
            ...imgStyle,
            transform: "translate(0,-50%)",
          }}
          href="https://www.n-t.gr/"
          target="_blank"
          rel="noopener noreferrer"
          disableRipple
          draggable="false" // Disable drag-and-drop for the entire button
          onContextMenu={(e) => e.preventDefault()}>
          <img
            style={{
              width: MenuForPhones ? "78px" : "120px",
              height: MenuForPhones ? "48px" : "80px",
            }}
            src={"./textures/Logo/nt_logo_en.png"}
            alt="Logo"
            draggable="false" // Disable drag-and-drop
          />
        </IconButton>
      )}
    </>
  );
};

export default Logo;
