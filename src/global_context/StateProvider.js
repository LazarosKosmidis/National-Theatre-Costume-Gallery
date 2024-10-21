import { StateContext } from "./StateContext";
import { useState } from "react";

function StateProvider(props) {
  const [exhbition, setExhibition] = useState({});
  const [ishelperPopUpVisible, setIshelperPopUpVisible] = useState(false);
  const [locale, setLocale] = useState("GR");
  const [selectedDoll, setSelectedDoll] = useState({
    id: null,
    position: [],
    targetPosition: {},
  }); // selected Doll informations
  const [mode, setMode] = useState("navigate");
  const [onMove, setOnMove] = useState(true); // when camera moving
  const [isInfoPopupOpen, setIsInfoPopupOpen] = useState(false); // triger to show Card
  const [loadingPercentage, setLoadingPercentage] = useState(0);

  return (
    <StateContext.Provider
      value={{
        exhibition: exhbition,
        setExhibition: setExhibition,
        ishelperPopUpVisible: ishelperPopUpVisible,
        setIshelperPopUpVisible: setIshelperPopUpVisible,
        locale: locale,
        setLocale: setLocale,

        selectedDoll: selectedDoll,
        setSelectedDoll: setSelectedDoll,
        mode: mode,
        setMode: setMode,
        onMove: onMove,
        setOnMove: setOnMove,
        isInfoPopupOpen: isInfoPopupOpen,
        setIsInfoPopupOpen: setIsInfoPopupOpen,
        loadingPercentage: loadingPercentage,
        setLoadingPercentage: setLoadingPercentage,
      }}>
      {props.children}
    </StateContext.Provider>
  );
}

export default StateProvider;
