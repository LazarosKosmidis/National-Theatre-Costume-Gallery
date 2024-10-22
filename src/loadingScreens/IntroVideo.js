import React, { useRef, useEffect } from "react";
import { Box } from "@mui/material";
import Logo from "../ui_components/screen_buttons/Logo";
import { gsap } from "gsap";
// import { videoSkipButton } from "../sources/content/app_standard_content/buttonsContent";

const IntroVideo = ({ setRenderScreen }) => {
  const videoRef = useRef(null);
  // const [SkipIconViisible, setVisibleSkip] = useState(true); // Default menuicon size
  // const skipRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.addEventListener("ended", handleVideoEnded);
    }
  });
  const handleVideoEnded = () => {
    if (videoRef.current) {
      gsap.to(videoRef.current, {
        opacity: 0.2,
        duration: 1.5,
        onComplete: () => {
          setRenderScreen("imageScreen");
        },
      });
    }
  };

  return (
    <Box
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
      }}>
      <video
        autoPlay
        ref={videoRef}
        muted={true}
        width="100%"
        height="100%"
        style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }}
        onContextMenu={(e) => e.preventDefault()}>
        <source src="./video/etniko_intro.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {/* <Logo /> */}
      {/* <Box
        sx={{
          width: "100%",
          position: "absolute",
          bottom: "5%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {SkipIconViisible && (
          <Button
            variant="outlined"
            size="large"
            sx={{
              marginLeft: "5%",
              color: "white",
              border: "1px solid white",
              fontSize: "calc(7px + 2vmin)",
              // transform: "translate(-50%,50%)",
              // width: "auto",
              // height: "5vmin",
              // minWidth: "60px",
              // minHeight: "30px",
              backgroundColor: "inherit",
              "&:hover": {
                color: "white", // Specify the new color you want on hover
                border: "1px solid white",
              },
            }}
            ref={skipRef}
            onClick={() => {
              setRenderScreen("imageScreen");
            }}
            onContextMenu={(e) => e.preventDefault()}
          >
            {lang === "GR" ? videoSkipButton.el : videoSkipButton.en}
          </Button>
        )}

      </Box> */}
    </Box>
  );
};
export default IntroVideo;
