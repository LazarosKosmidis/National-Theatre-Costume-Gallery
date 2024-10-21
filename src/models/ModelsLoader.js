import { useState, useEffect } from "react";
import { models } from "../sources/sources";
import Model from "./Model";

const ModelsLoader = ({ setIsLoaded }) => {
  const [loadedModels, setLoadedModels] = useState(1);

  useEffect(() => {
    if (loadedModels === models.length) {
      setTimeout(() => {
        setIsLoaded(true);
      }, 400);
    }
    // eslint-disable-next-line
  }, [loadedModels]);

  return models.map((model, i) => (
    <Model
      key={i}
      modelPath={model.modelPath}
      texturePath={model.texturePath}
      position={model.position}
      color={model.color}
      onModelLoad={() => setLoadedModels(loadedModels + 1)}
    />
  ));
};

export default ModelsLoader;
