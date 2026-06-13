import { useEffect, useState, useCallback } from "react";
import Costume3D from "./Costume3D.js";
import { getCoordinatesByPosition } from "../data/getCoordinatesByPosition.js";
import { useStateContext } from "../global_context/StateContext.js";
import { COSTUMEHEIGHT, COSTUMEMATRIX } from "../data/constants.js";

const Costume3DLoader = () => {
  return null;
  // const [costumePositions, setCostumePositions] = useState([]);
  // const { exhibition } = useStateContext();

  // useEffect(() => {
  //   calculateCostumesPosition();
  //   // eslint-disable-next-line
  // }, []);

  // const calculateCostumesPosition = useCallback(() => {
  //   let positionDoll = [];
  //   exhibition.data.forEach((costume) => {
  //     if (costume.attributes.filecode === "3D") {
  //       const coordinates = getCoordinatesByPosition(costume.attributes.position, exhibition);

  //       const costumePositionX = coordinates.x * COSTUMEMATRIX;
  //       const costumePositionY = coordinates.y * COSTUMEHEIGHT;
  //       const costumePositionZ = coordinates.z * COSTUMEMATRIX;

  //       positionDoll.push({ x: costumePositionX, y: costumePositionY, z: costumePositionZ });

  //       costume.attributes.targetPosition = {
  //         x: coordinates.x * COSTUMEMATRIX + 6,
  //         y: coordinates.y * COSTUMEHEIGHT,
  //         z: coordinates.z * COSTUMEMATRIX - 1,
  //       };
  //       costume.attributes.costumePosition = { x: costumePositionX, y: costumePositionY, z: costumePositionZ };
  //     }
  //   });
  //   setCostumePositions(positionDoll);
  //   // eslint-disable-next-line
  // }, []);

  // function isModel(costume) {
  //   return costume.attributes.filecode === "3D";
  // }

  // return (
  //   <>
  //     {exhibition.data.map((costume, index) => {
  //       if (costumePositions.length === 0) return null;
  //       if (isModel(costume)) return <Costume3D key={index} costume_3D={costume} targetPosition={costume.attributes.targetPosition} />;
  //       return null;
  //     })}
  //   </>
  // );
};

export default Costume3DLoader;
