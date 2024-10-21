import React from "react";
import useMediaQuery from "@mui/material/useMediaQuery";
import { MOBILESCREENMAXWIDTH } from "../../data/constants";
import PlusButtonMobile from "./PlusButtonMobile";
import PlusButtonWeb from "./PlusButtonWeb";

function PlusButton() {
  const isMobileScreen = useMediaQuery(`(max-width:${MOBILESCREENMAXWIDTH}px)`);

  if (isMobileScreen) return <PlusButtonMobile />;

  return <PlusButtonWeb />;
}

export default PlusButton;
