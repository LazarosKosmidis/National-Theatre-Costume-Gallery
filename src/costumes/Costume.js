import React, { useState, useRef } from "react";
import * as THREE from "three";
import { TextureLoader } from "three/src/loaders/TextureLoader";
import { PlaneGeometry } from "three";
import { useLoader, useFrame, useThree } from "@react-three/fiber";
import { useDispatch } from "react-redux";
import { changePercentage } from "../redux/loadingSlice";
import { COSTUMEHEIGHT } from "../data/constants";
import { useStateContext } from "../global_context/StateContext";

const Costume = ({ costume, position, onCostumeLoad }) => {
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  const geometry = new PlaneGeometry(2.6, 3.9);

  const meshRef = useRef();
  const matRef = useRef();

  const { selectedDoll, setSelectedDoll, mode, setOnMove, setIsInfoPopupOpen, setLoadingPercentage } = useStateContext();
  const [currentIndex, setCurrentIndex] = useState(costume.attributes.costumeFrame2D);
  const [startingIndex, setStartingIndex] = useState(costume.attributes.costumeFrame2D);
  const [mousePosition, setMousePosition] = useState([]);

  const { camera } = useThree();
  const dispatch = useDispatch();

  const calculateCostumeFramesCorrectOrder = () => {
    const costumeFrames = [];
    const costumePath = "./textures/costumes/" + costume.attributes.costumeFile + "/";

    // push all costume  frame to an array
    for (let i = costume.attributes.costumeFrame2D; i >= 1; i--) {
      const frame = costumePath + costume.attributes.forema + i + ".webp";
      costumeFrames.push(frame);
    }

    for (let i = 72; i > costume.attributes.costumeFrame2D; i--) {
      const frame = costumePath + costume.attributes.forema + i + ".webp";
      costumeFrames.push(frame);
    }
    return costumeFrames;
  };

  // Define your costumeFrames array here
  // const costumeTextures = useLoader(TextureLoader, calculateCostumeFramesCorrectOrder());

  const costumeTextures = useLoader(TextureLoader, calculateCostumeFramesCorrectOrder());

  const loader = new TextureLoader();
  loader.manager.onProgress = (_, itemsLoaded, itemsTotal) => {
    const progressPercentage = ((itemsLoaded / itemsTotal) * 100).toFixed(2) * 0.8;
    dispatch(changePercentage(progressPercentage));
    setLoadingPercentage(progressPercentage);
  };

  useFrame(({ camera }) => {
    meshRef.current.lookAt(camera.position.x, COSTUMEHEIGHT, camera.position.z); // make mesh look at the camera
    changeOpacity(camera);
    calculateFrame(camera);
  });

  function calculateFrame(camera) {
    const delta_x = camera.position.x - position.x;
    const delta_z = camera.position.z - position.z;
    const angle = -Math.atan2(delta_x, delta_z) + Math.PI;
    let index = Math.floor((angle * 72) / (2 * Math.PI));

    const distance = calculateDistance(position, camera.position);

    // only in one Case if -> the angle is exactly 0 it renders white
    if (index === 72) {
      index = 0;
    }

    const angleThreshold = 0.05; // Tweak this threshold as needed
    if (Math.abs(index - startingIndex) > angleThreshold) {
      setCurrentIndex(index);
      setStartingIndex(index);

    }
  }

  function changeOpacity(camera) {
    const distance = Math.sqrt((camera.position.x - position.x) ** 2 + (camera.position.z - position.z) ** 2);

    if (distance < 2.8) {
      matRef.current.opacity *= 0.8;
    } else if (distance > 2.7) {
      matRef.current.opacity = 1;
    } else if (distance > 2 && matRef.current.opacity > 0.5 && matRef.current.opacity < 0.8) {
      matRef.current.opacity *= 1.2;
    } else if (distance > 2 && matRef.current.opacity > 0.2 && matRef.current.opacity < 0.4) {
      matRef.current.opacity *= 1.3;
    }
  }

  // distance between camera and costume
  const calculateDistance = (point1, point2) => {
    const dx = point1.x - point2.x;
    const dy = point1.y - point2.y;
    const dz = point1.z - point2.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  };

  // Click down
  function handlePointerDown(event) {
    setMousePosition([event.clientX, event.clientY]); // needed when click is Up
  }

  // clickUp
  function handlePointerUp(event) {
    if (mode === "animate") {
      const alpha = reycastWithAlpha(event);
      if (alpha > 0) {
        event.stopPropagation();
        if (
          // check if the mouse position has changed from pointerDown to pointerUp
          mousePosition[0] === event.clientX &&
          mousePosition[1] === event.clientY
        ) {
          // prevent the same costume to be clicked
          if (selectedDoll.id === costume.id) {
            return;
          }

          setIsInfoPopupOpen(false); // if there is a card open close it
          setOnMove(true); // set moveState true -> for Camera
          setSelectedDoll({
            id: costume.id,
            position: [position.x, position.y, position.z], // position
            targetPosition: costume.attributes.targetPosition,
          });
        }
      }
    }
  }

  function reycastWithAlpha(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObject(meshRef.current);
    const pixelCoordinates = intersects[0].uv;
    const canvasCopy = document.createElement("canvas");

    canvasCopy.width = meshRef.current.material.map.image.width;
    canvasCopy.height = meshRef.current.material.map.image.height;
    const contextCopy = canvasCopy.getContext("2d");
    contextCopy.drawImage(meshRef.current.material.map.image, 0, 0);
    const xCoord = Math.floor(pixelCoordinates.x * canvasCopy.width);
    const yCoord = Math.floor((1 - pixelCoordinates.y) * canvasCopy.height);
    const pixelData = contextCopy.getImageData(xCoord, yCoord, 1, 1).data;
    return pixelData[3];
  }

  return (
    <>
      <mesh
        key={costumeTextures[currentIndex]}
        ref={meshRef}
        name={costume.attributes.costumeFile}
        geometry={geometry}
        scale={[1.0, 1.0, 1.0]}
        position={[position.x, position.y, position.z]}
        onPointerDown={(event) => {
          try {
            handlePointerDown(event);
          } catch (error) {
            console.log(error);
          }
        }}
        onPointerUp={(event) => {
          try {
            handlePointerUp(event);
          } catch (error) {
            console.log(error);
          }
        }}>
        <meshBasicMaterial
          map={costumeTextures[currentIndex]} // frame inside plane
          transparent={true}
          premultipliedAlpha={true}
          precision="highp"
          ref={matRef}
        />
      </mesh>
    </>
  );
};

export default Costume;
