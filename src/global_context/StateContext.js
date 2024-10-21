import { createContext, useContext } from "react";

export const StateContext = createContext({
  exhibition: {},
  ishelperPopUpVisible: false,
  locale: "",
  setLocale: () => {},

  selectedDoll: {},
  setSelectedDoll: () => {},
  mode: "",
  setMode: () => {},
  onMove: false,
  setOnMove: () => {},
  isInfoPopupOpen: false,
  setIsInfoPopupOpen: () => {},
  loadingPercentage: 0,
  setLoadingPercentage: () => {},
});

export const useStateContext = () => useContext(StateContext);
