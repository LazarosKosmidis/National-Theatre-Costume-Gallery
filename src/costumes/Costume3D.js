import React, { useState } from "react";
import { useLoader } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { MeshBasicMaterial } from "three";
import { TextureLoader } from "three/src/loaders/TextureLoader";
import { useStateContext } from "../global_context/StateContext.js";
import { getCoordinatesByPosition } from "../data/getCoordinatesByPosition.js";
import { COSTUMEHEIGHT, COSTUMEMATRIX } from "../data/constants.js";

const Costume3D = ({ costume_3D, targetPosition }) => {
  const { exhibition, selectedDoll, setSelectedDoll, mode, setOnMove, setIsInfoPopupOpen } = useStateContext();
  const [mousePosition, setMousePosition] = useState([]); // mouse position

  const model_3D_materialColider = new MeshBasicMaterial({
    wireframe: false,
    transparent: true,
    opacity: 0,
  });

  const coordinates = getCoordinatesByPosition(costume_3D.attributes.position, exhibition);

  const model_3D_PathColider = "./models/doll/" + costume_3D.attributes.costumeFile + "/colider.glb";
  const model_3D_modelPath = "./models/doll/" + costume_3D.attributes.costumeFile + "/costume.glb";
  const model_3D_texturePath = "./models/doll/" + costume_3D.attributes.costumeFile + "/texture.webp";

  const model_3D_modelColider = useLoader(GLTFLoader, model_3D_PathColider);
  const model_3D_texture = useLoader(TextureLoader, model_3D_texturePath);
  const model_3D = useLoader(GLTFLoader, model_3D_modelPath);
  model_3D_texture.flipY = false;

  const material = new MeshBasicMaterial({
    map: model_3D_texture,
    wireframe: false,
  });

  model_3D_modelColider.scene.traverse((child) => {
    child.material = model_3D_materialColider;
  });

  model_3D.scene.traverse((child) => {
    child.material = material;
    child.castShadow = false;
    child.receiveShadow = false;
    child.customDepthMaterial = false;
    child.customDistanceMaterial = false;
  });

  const handlePointerDown = (event) => {
    setMousePosition([event.clientX, event.clientY]);
  };

  const handlePointerUp = (event) => {
    if (mode === "animate") {
      event.stopPropagation();
      if (
        // check if the mouse position has changed from pointerDown to pointerUp
        mousePosition[0] === event.clientX &&
        mousePosition[1] === event.clientY
      ) {
        // prevent the same costume to be clicked
        if (selectedDoll.id === costume_3D.id) {
          return;
        }
        setIsInfoPopupOpen(false); // if there is a card open close it
        setOnMove(true); // set moveState true -> for Camera

        setSelectedDoll({
          id: costume_3D.id,
          position: [coordinates.x * COSTUMEMATRIX, coordinates.y * COSTUMEHEIGHT, coordinates.z * COSTUMEMATRIX], // orbit control position
          targetPosition: targetPosition,
        });
      }
    }
  };

  return (
    <>
      <primitive
        object={model_3D_modelColider.scene}
        rotation={[costume_3D.attributes.rotation3DCostume.x, costume_3D.attributes.rotation3DCostume.y, costume_3D.attributes.rotation3DCostume.z]}
        scale={[costume_3D.attributes.scale3DCostume.x, costume_3D.attributes.scale3DCostume.y, costume_3D.attributes.scale3DCostume.z]}
        position={[coordinates.x * COSTUMEMATRIX, costume_3D.attributes.costume3D_Y, coordinates.z * COSTUMEMATRIX]}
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
        }}
      />
      <primitive
        object={model_3D.scene}
        rotation={[costume_3D.attributes.rotation3DCostume.x, costume_3D.attributes.rotation3DCostume.y, costume_3D.attributes.rotation3DCostume.z]}
        scale={[costume_3D.attributes.scale3DCostume.x, costume_3D.attributes.scale3DCostume.y, costume_3D.attributes.scale3DCostume.z]}
        position={[coordinates.x * COSTUMEMATRIX, costume_3D.attributes.costume3D_Y, coordinates.z * COSTUMEMATRIX]}></primitive>
    </>
  );
};
export default Costume3D;
