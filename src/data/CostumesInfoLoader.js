import axios from "axios";
import { CostumesInfo } from "./CostumesInfo";
//This info are loading inside the ImageScreen.js
export async function CostumesInfoLoaderFromStrapi(setExhibition, exhibition) {
  const api =
    "http://192.168.1.1513:1337/api/costumes?populate=title,alitTitle,costumeType,creator,playTitle,director,actorRole,actor,rotation3DCostume,scale3DCostume,content,author,costumeFrame2D,linkPage"; // local
  // const api = "http://89.116.28.201:5337/api/costumes?populate=title,alitTitle,costumeType,creator,playTitle,director,actorRole,actor,rotation3DCostume,scale3DCostume,content"; // server

  await axios
    .get(api)
    .then((data) => {
      console.log("strapi");
      setExhibition(data.data);
    })
    .catch((error) => console.log("json"), setExhibition(CostumesInfo));
}
