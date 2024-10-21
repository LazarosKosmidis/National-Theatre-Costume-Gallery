import Typography from "@mui/material/Typography";
import React from "react";

function InfoPopupText({ fontSize, title, content }) {
  return (
    <Typography style={{ fontSize: fontSize }}>
      {`${title}:`}
      <b style={{ marginLeft: "10px" }}>{content}</b>
    </Typography>
  );
}

export default InfoPopupText;
