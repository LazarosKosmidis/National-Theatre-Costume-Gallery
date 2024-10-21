import { useEffect, useState } from "react";
import Costume from "./Costume.js";
import { getCoordinatesByPosition } from "../data/getCoordinatesByPosition.js";
import { useStateContext } from "../global_context/StateContext.js";
import { COSTUMEHEIGHT, COSTUMEMATRIX } from "../data/constants.js";

const CostumeLoader = () => {
  const { exhibition } = useStateContext();
  const [costumePositions, setCostumePositions] = useState([]);

  useEffect(() => {
    calculateCostumesPosition();
    //eslint-disable-next-line
  }, []);

  function calculateCostumesPosition() {
    let positionDoll = [];

    exhibition.data.forEach((costume) => {
      const coordinates = getCoordinatesByPosition(costume.attributes.position, exhibition);

      if (costume.attributes.filecode !== "3D") {
        const costumePositionX = coordinates.x * COSTUMEMATRIX;
        const costumePositionY = coordinates.y * COSTUMEHEIGHT + costume.attributes.costume3D_Y;
        const costumePositionZ = coordinates.z * COSTUMEMATRIX;

        positionDoll.push({ x: costumePositionX, y: costumePositionY, z: costumePositionZ });

        costume.attributes.targetPosition = calculateCameraTarget(costume.attributes.costumeFrame2D, {
          x: costumePositionX,
          y: costumePositionY,
          z: costumePositionZ,
        });
      } else {
        positionDoll.push({ x: 0, y: 0, z: 0 });
      }
    });
    setCostumePositions(positionDoll);
  }

  function calculateCameraTarget(textureFrame, position) {
    const targetX = -Math.cos(((textureFrame + 18) * 5 * Math.PI) / 180) * 6 + position.x;
    const targetZ = -Math.sin(((textureFrame + 18) * 5 * Math.PI) / 180) * 6 + position.z;

    return { x: targetX, y: COSTUMEHEIGHT, z: targetZ };
  }

  function isModel(costume) {
    return costume.attributes.filecode === "3D";
  }

  // TODO: DELETE WHEN ALL CONTENT ADDED
  const ifContextNull =
    "Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur.";

  return (
    <>
      {exhibition.data.map((costume, index) => {
        // TODO: DELETE WHEN FULL CONTENT ADDED
        if (costume.attributes.content !== null) {
          if (costume.attributes.content.el === null) {
            costume.attributes.content.el = ifContextNull;
          }
          if (costume.attributes.content.en === null) {
            costume.attributes.content.en = ifContextNull;
          }
        }
        if (costume.attributes.content === null) {
          costume.attributes.content = ifContextNull;
        }
        // -------------------------------------

        if (costumePositions.length === 0) return null;
        if (isModel(costume)) return null;

        costume.attributes.costumePosition = costumePositions[index];

        return <Costume key={index} position={costumePositions[index]} costume={costume} />;
      })}
    </>
  );
};

export default CostumeLoader;
