import React, { useEffect } from "react";
import { useLoader } from "@react-three/fiber";
import { MeshBasicMaterial } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { TextureLoader } from "three/src/loaders/TextureLoader";

const Model = ({ modelPath, texturePath, position, color, onModelLoad }) => {
  // Load model and texture
  const model = useLoader(GLTFLoader, modelPath);
  const texture = useLoader(TextureLoader, texturePath);

  useEffect(() => {
    onModelLoad(); // Call the callback when the model and texture are loaded
    return () => {
      // Clean up resources on component unmount
      model.dispose(); // Dispose of the loaded model
      texture.dispose(); // Dispose of the loaded texture
    };
    // eslint-disable-next-line
  }, [model, texture]);

  texture.flipY = false;
  const material = new MeshBasicMaterial({
    map: texture,
    color: color,
    wireframe: false,
  });

  model.scene.traverse((child) => {
    child.material = material;
  });

  if (modelPath === "./models/Plane/Fitted_Floor_31-10-23.glb") {
    model.scene.scale.set(1.0, 1.0, 1.0);
  } else {
    model.scene.scale.set(2.0, 2.0, 2.0);
  }

  return <primitive object={model.scene} position={position} />;
};

export default Model;
