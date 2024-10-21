import { useEffect, useRef, useState } from "react";
// import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { CameraControls } from "@react-three/drei";
import { useStateContext } from "./global_context/StateContext";

const Camera = () => {
  const cameraRef = useRef(CameraControls);
  const { camera } = useThree();

  const { selectedDoll, mode, setMode, onMove, setOnMove } = useStateContext();

  const [firstMove, setFirstMove] = useState(true); // for initial movement
  const [distance, setDistance] = useState(1);

  const POLAR_ANGLE = Math.PI * 0.44;
  const hasSelectedDoll = selectedDoll.id !== null;

  // Position For Camera to move
  const CAMERA_TARGET_POSITION = {
    x: selectedDoll.targetPosition.x,
    y: 2.75,
    z: selectedDoll.targetPosition.z,
  };

  // camera look_At and orbit target Point
  // panel center
  const CAMERA_TARGET_LOOK_AT = {
    x: selectedDoll.position[0],
    y: selectedDoll.position[1],
    z: selectedDoll.position[2],
  };

  useEffect(() => {
    if (selectedDoll.position.length > 0) {
      calculateDistance(camera.position, selectedDoll.targetPosition);
    }
  }, [selectedDoll, camera.position]);

  useFrame(() => {
    // When camera stop Moving enable buttons
    cameraRef.current.addEventListener("rest", () => {
      enableCameraButtons();
      setOnMove(false);
      if (mode === "navigate") {
        setMode("animate");
      }
    });

    if (mode === "navigate" && onMove) {
      if (firstMove) {
        disableCameraButtons();
        // check if it is the 1st movement
        initialMovement();
      } else {
        disableCameraButtons(); // disable buttons on animate mode
        moveToCenter();
      }
    } else if (mode === "animate" && onMove) {
      if (selectedDoll.position.length > 0) {
        disableCameraButtons();
        moveToDoll();
      }
    }
  });

  function initialMovement() {
    // disableCameraButtons();
    moveToCenter();
    setFirstMove(false);
  }

  function moveToCenter() {
    cameraRef.current.setLookAt(0.1, 2.75, 0, 0, 2.75, 0, true);
    releasePolarAngle();
  }

  function moveToDoll() {
    cameraRef.current.setLookAt(
      CAMERA_TARGET_POSITION.x,
      CAMERA_TARGET_POSITION.y,
      CAMERA_TARGET_POSITION.z,
      CAMERA_TARGET_LOOK_AT.x,
      CAMERA_TARGET_LOOK_AT.y,
      CAMERA_TARGET_LOOK_AT.z,
      true
    );
    lockPolarAngle();
  }

  function lockPolarAngle() {
    if (selectedDoll.id === 32) {
      cameraRef.current.minPolarAngle = Math.PI * 0.45;
      cameraRef.current.maxPolarAngle = Math.PI * 0.45;
    } else {
      cameraRef.current.minPolarAngle = POLAR_ANGLE;
      cameraRef.current.maxPolarAngle = POLAR_ANGLE;
    }
  }

  function releasePolarAngle() {
    cameraRef.current.minPolarAngle = 0.001;
    cameraRef.current.maxPolarAngle = Math.PI;
  }

  function disableCameraButtons() {
    cameraRef.current.mouseButtons = {
      left: 0,
      middle: 0,
      right: 0,
      wheel: 0,
    };
  }

  function enableCameraButtons() {
    cameraRef.current.mouseButtons = {
      left: 1,
      middle: 8,
      right: 0,
      wheel: 8,
    };
  }

  function calculateDistance(point1, point2) {
    const deltaX = point2.x - point1.x;
    const deltaY = point2.y - point1.y;
    const deltaZ = point2.z - point1.z;

    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY + deltaZ * deltaZ);
    setDistance(distance);
  }

  function calculateSmoothTime() {
    if (mode === "animate") return distance / 20;
    if (mode === "navigate") return 1;
    return 2;
  }

  function calculateRotateSpeed() {
    if (hasSelectedDoll) return 0.25;
    return 0.2;
  }

  return (
    <CameraControls
      ref={cameraRef}
      smoothTime={calculateSmoothTime()}
      dollySpeed={0} // disable zoom with wheel
      truckSpeed={0}
      restThreshold={mode === "animate" ? 0.5 : 0.0025}
      mouseButtons={{ left: 1, middle: 8, right: 10, wheel: 8 }} // disable right Click
      azimuthRotateSpeed={calculateRotateSpeed()}
      polarRotateSpeed={calculateRotateSpeed()}
    />
  );
};
export default Camera;
