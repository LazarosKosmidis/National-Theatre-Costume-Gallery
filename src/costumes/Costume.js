import React, { useRef } from "react";
import { PlaneGeometry } from "three";
import { useFrame } from "@react-three/fiber";
import { COSTUMEHEIGHT } from "../data/constants";
import { useStateContext } from "../global_context/StateContext";

const geometry = new PlaneGeometry(2.6, 3.9);

const Costume = ({ costume, position }) => {
  const meshRef = useRef();

  const {
    selectedDoll,
    setSelectedDoll,
    mode,
    setOnMove,
    setIsInfoPopupOpen,
  } = useStateContext();

  const mousePosition = useRef([0, 0]);

  useFrame(({ camera }) => {
    if (meshRef.current) {
      meshRef.current.lookAt(
        camera.position.x,
        COSTUMEHEIGHT,
        camera.position.z
      );
    }
  });

  function handlePointerDown(event) {
    mousePosition.current = [event.clientX, event.clientY];
  }

  function handlePointerUp(event) {
    if (mode !== "animate") return;

    if (
      mousePosition.current[0] === event.clientX &&
      mousePosition.current[1] === event.clientY
    ) {
      event.stopPropagation();

      if (selectedDoll?.id === costume.id) {
        return;
      }

      setIsInfoPopupOpen(false);
      setOnMove(true);

      setSelectedDoll({
        id: costume.id,
        position: [position.x, position.y, position.z],
        targetPosition: costume.attributes.targetPosition,
      });
    }
  }

  return (
    <mesh
      ref={meshRef}
      position={[position.x, position.y, position.z]}
      geometry={geometry}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <meshBasicMaterial
        color="white"
        transparent={false}
      />
    </mesh>
  );
};

export default Costume;