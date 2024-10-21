import React, { useState } from 'react';
import { IconButton } from "@mui/material";
import { useStateContext } from "../../global_context/StateContext";
import { useThree } from '@react-three/fiber';

const Costumes_Catalogue = () => {
    const { selectedDoll, setSelectedDoll, setMode, onMove, setOnMove, setIsInfoPopupOpen, exhibition } = useStateContext();
    const costumesTable = exhibition.data.slice().sort((doll1, doll2) => (doll1.attributes.position > doll2.attributes.position ? 1 : -1));
    const [disableButton, setDisableButton] = useState(Array(34).fill(false));

    if (exhibition.data[33].attributes.costumePosition == null) {
        return null; // Return null if exhibition data is not ready
    }

    const handleClick = () => {
        console.log('Div clicked');
    };

    function storeSelectedDollData(selectedDoll) {
        console.log(selectedDoll);
        return {
            id: selectedDoll.id,
            position: [selectedDoll.attributes.costumePosition.x, selectedDoll.attributes.costumePosition.y, selectedDoll.attributes.costumePosition.z],
            targetPosition: selectedDoll.attributes.targetPosition,
        };
    }

    function disableSelectedButtonCostume(selectedButton) {
        const newArray = Array(34).fill(false); // Create a new array to avoid directly mutating state
        newArray[selectedButton] = true; // Enable the selected button
        setDisableButton(newArray); // Update the state
    }

    return (
        <>
            {/* <IconButton
                disabled={disableButton[4] || onMove} // Use state directly

                style={{
                    width: '200px',
                    height: '200px',
                    backgroundColor: 'white',
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                }}
                onClick={() => {
                    disableSelectedButtonCostume(4); // Call the function to disable button
                    setOnMove(true);
                    setSelectedDoll(storeSelectedDollData(costumesTable[4]));
                }}
            > */}
            {/* Add the icon you want to display inside the IconButton here */}
            {/* </IconButton> */}

            {/* <IconButton
                disabled={disableButton[3] || onMove} // Use state directly

                style={{
                    width: '200px',
                    height: '200px',
                    backgroundColor: 'white',
                    position: 'absolute',
                    top: '50%',
                    left: '20%',
                    transform: 'translate(-50%, -50%)',
                }}
                onClick={() => {
                    disableSelectedButtonCostume(3); // Call the function to disable button
                    setOnMove(true);
                    setSelectedDoll(storeSelectedDollData(costumesTable[3]));
                }}
            > */}
            {/* Add the icon you want to display inside the IconButton here */}
            {/* </IconButton> */}
            {/* <IconButton
                disabled={disableButton[5] || onMove} // Use state directly

                style={{
                    width: '200px',
                    height: '200px',
                    backgroundColor: 'white',
                    position: 'absolute',
                    top: '50%',
                    left: '80%',
                    transform: 'translate(-50%, -50%)',
                }}
                onClick={() => {
                    disableSelectedButtonCostume(5); // Call the function to disable button
                    setOnMove(true);
                    setSelectedDoll(storeSelectedDollData(costumesTable[5]));
                }}
            > */}
            {/* Add the icon you want to display inside the IconButton here */}
            {/* </IconButton> */}


            {/* Display the SVG image independently */}
            <img src={"./textures/Map/Map1.svg"} alt="Icon" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '70%', height: '70%' }} />

        </>
    );
};

export default Costumes_Catalogue;
