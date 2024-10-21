import React, { useState, useEffect, useRef } from "react";
import { IconButton } from "@mui/material";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";

const Volume = () => {
  const myRef = useRef();
  const [isPlaying, setIsPlaying] = useState(false);
  const [buttonVisability, setButtonVisible] = useState(true);

  useEffect(() => {
    // Define a function to handle window resize
    const handleResize = () => {
      const screenHeight = window.innerHeight;
      const thresholdHeight = 400; // Adjust this value as needed

      // Update the state to determine whether the component should render
      setButtonVisible(screenHeight >= thresholdHeight);
    };

    // Add an event listener for window resize
    window.addEventListener("resize", handleResize);

    // Initial check on component mount
    handleResize();

    // Remove the event listener when the component unmounts
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  function playAudio() {
    setIsPlaying((prev) => !prev);
  }

  useEffect(() => {
    if (isPlaying) {
      myRef.current.muted = false;
      myRef.current.play();
      myRef.current.addEventListener("ended", () => {
        myRef.current.currentTime = 0; // Reset the audio to the beginning
        myRef.current.play(); // Play the audio again
      });
    } else {
      myRef.current.muted = true;
    }
  }, [isPlaying]);

  return (
    <>
      <audio ref={myRef} src="./models/audio/museum.mp3"></audio>
      {buttonVisability && (
        <IconButton
          sx={{
            color: "black",
            position: "absolute",
            bottom: "30px",
            borderRadius: 0,
            right: "2%",
            zIndex: 2,
            width: "6vmin",
            height: "6vmin",
            minWidth: "80px",
            minHeight: "40px",
          }}
          onClick={playAudio}
          disableRipple
          onContextMenu={(e) => e.preventDefault()}>
          {isPlaying ? (
            <VolumeUpIcon
              sx={{
                width: "100%",
                height: "100%",
                color: "grey",
              }}
            />
          ) : (
            <VolumeOffIcon
              sx={{
                width: "100%",
                height: "100%",
                color: "grey",
              }}
            />
          )}
        </IconButton>
      )}
    </>
  );
};

export default Volume;
