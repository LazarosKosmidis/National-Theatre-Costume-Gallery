import React, { useState, useEffect } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import useMediaQuery from "@mui/material/useMediaQuery";
import { INITIAL_CAMERA_POSITION } from "./sources/config";
import Camera from "./Camera";
import ModelsLoader from "./models/ModelsLoader";
import CostumeLoader from "./costumes/CustomeLoader";
import Costume3DLoader from "./costumes/Costume3DLoader";
import InfoPopup from "./ui_components/custome Info/InfoPopup";
import CameraButtonBar from "./ui_components/screen_buttons/CameraButtonBar";
import PlusButton from "./ui_components/custome Info/PlusButton";
import MenuUi from "./ui_components/menu/MenuUi";
import Logo from "./ui_components/screen_buttons/Logo";
import LoadingScreen from "./loadingScreens/LoadingScreen";
// import { Stats } from "@react-three/drei";
import { MOBILESCREENMAXWIDTH } from "./data/constants";
import Volume from "./ui_components/screen_buttons/Volume";
import HelperPopUp from "./ui_components/helper_pop_up/HelperPopUp";
import { useStateContext } from "./global_context/StateContext";
import Costumes_Catalogue from "./ui_components/screen_buttons/Costumes_Catalogue";

export default function Experience() {
  useEffect(() => {
    // Add an event listener to the document to capture right-click events
    const handleContextMenu = (e) => {
      e.preventDefault(); // Prevent the default right-click context menu
    };

    document.addEventListener("contextmenu", handleContextMenu);

    // Cleanup the event listener when the component unmounts
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);

  const { ishelperPopUpVisible, onMove, isInfoPopupOpen, selectedDoll } = useStateContext();
  const [loadedModels, setLoadedModels] = useState(false);

  const isMobileScreen = useMediaQuery(`(max-width:${MOBILESCREENMAXWIDTH}px)`);

  return (
    <div>
      <Canvas
        frameloop="demand"
        style={{
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
        }}
        camera={{
          position: [INITIAL_CAMERA_POSITION.x, INITIAL_CAMERA_POSITION.y, INITIAL_CAMERA_POSITION.z],
          fov: isMobileScreen ? 65 : 45,
          aspect: window.innerWidth / window.innerHeight,
          near: 0.1,
          far: 1000,
        }}
        gl={{
          antialias: true,
          toneMapping: THREE.LinearToneMapping,
          outputColorSpace: THREE.LinearSRGBColorSpace,
        }}
        dpr={1}
        onLoadedData={() => {
          setLoadedModels(true);
        }}>
        {/*CAMERA*/}
        {/* SCENE */}
        {loadedModels && <Camera />}
        <CostumeLoader />
        <Costume3DLoader />
        <ModelsLoader setIsLoaded={setLoadedModels} />
      </Canvas>

      {/* UI */}
      {!ishelperPopUpVisible && <InfoPopup />}

      {!onMove && selectedDoll.id !== null && !ishelperPopUpVisible && <PlusButton />}

      {!isInfoPopupOpen && <MenuUi />}
      <CameraButtonBar />
      <Volume />

      {/* <Logo /> */}
      {/* <HelperPopUp /> */}
      {!loadedModels && <LoadingScreen />}
      {/* <Costumes_Catalogue /> */}

    </div>
  );
}
