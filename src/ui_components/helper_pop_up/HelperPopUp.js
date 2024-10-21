import React, { useState, useEffect, useRef } from "react";
import { IconButton, Card, Box, Fade, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import useMediaQuery from "@mui/material/useMediaQuery"; // Import the useMediaQuery hook

const HelperPopUp = () => {
  const [buttonVisibility, setButtonVisible] = useState(true);
  const [isCardVisible, setIsCardVisible] = useState(false);
  const helpPopUpRef = useRef(null);
  const blackBackGroundRef = useRef(null);
  // const MenuForPhones = useMediaQuery("(max-width:1750px)");
  const closeHelperPopUp = useMediaQuery("(max-width:1450px)");

  // const { ishelperPopUpVisible, setIshelperPopUpVisible } = useStateContext();

  const handleButtonClick = () => {
    setIsCardVisible(!isCardVisible);
  };

  const handleCloseButtonClick = () => {
    setIsCardVisible(false);
    // setIshelperPopUpVisible(false)
  };

  useEffect(() => {
    const handleResize = () => {
      const screenHeight = window.innerHeight;
      const thresholdHeight = 400;
      setButtonVisible(screenHeight >= thresholdHeight);
      // if (window.innerWidth < 1500) setIshelperPopUpVisible(false)
    };
    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {buttonVisibility && (
        <IconButton
          onClick={() => {
            handleButtonClick();
            // if (!closeHelperPopUp) setIshelperPopUpVisible(true);
          }}
          sx={{
            position: "absolute",
            bottom: "30px",
            borderRadius: 0,
            left: "2%",
            zIndex: 4,
            width: "6vmin",
            height: "6vmin",
            minWidth: "50px",
            minHeight: "50px",
          }}
          disableRipple
          onContextMenu={(e) => e.preventDefault()}>
          <img
            src="./textures/Logo/helper.svg"
            alt="Helper Icon"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
            draggable="false"
          />
        </IconButton>
      )}

      {!closeHelperPopUp && (
        <>
          <Fade in={isCardVisible} timeout={{ enter: 1000, exit: 0 }}>
            <Card
              ref={helpPopUpRef}
              sx={{
                position: "fixed",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                padding: 2,
                width: "80%",
                height: "80%",
                backgroundColor: "white",
                zIndex: 5,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
              onContextMenu={(e) => e.preventDefault()}>
              <IconButton
                onClick={handleCloseButtonClick}
                sx={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  zIndex: 5,
                }}
                disableRipple>
                <CloseIcon />
              </IconButton>
              {/* Content of the Card goes here */}

              {/* Small box in the center */}
              <Box
                sx={{
                  width: "50%",
                  height: "100%",
                  position: "absolute",
                  left: "0%",
                  boxSizing: "border-box",
                }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "30px",
                    position: "absolute",
                    width: "100%",
                    height: "50%",
                    top: "0%",
                    left: "0%",
                    zIndex: 1,
                    paddingX: "20px",
                    boxSizing: "border-box",
                  }}
                  onContextMenu={(e) => e.preventDefault()}>
                  {/* Content of the small box goes here */}
                  <img
                    alt="arrow"
                    src="./textures/HelperPopUp/arrows.png"
                    style={{
                      height: "70%",
                      objectFit: "cover",
                    }}
                    draggable="false"
                    onContextMenu={(e) => e.preventDefault()}
                  />
                  <Typography sx={{ fontSize: "clamp(5px,1.7vmin,15px)" }}>
                    Μπορείτε να χρησιμοποιήσετε τα βελάκια στο κάτω μέρος της οθόνης για να περιηγηθείτε στα εκθέματα (προηγούμενο και επόμενο).
                    Πατώντας το κυκλάκι στο κέντρο η κάμερα επανέρχεται στην αρχική της θέση στο κέντρο της αίθουσας.
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    paddingX: "20px",
                    position: "absolute",
                    gap: "30px",
                    width: "100%",
                    height: "50%",
                    top: "50%",
                    left: "0%",
                    zIndex: 1,
                    boxSizing: "border-box",
                  }}
                  onContextMenu={(e) => e.preventDefault()}>
                  {/* Content of the small box goes here */}
                  <img
                    alt="click"
                    src="./textures/HelperPopUp/click.png"
                    style={{
                      height: "70%",
                      objectFit: "cover",
                    }}
                    draggable="false"
                    onContextMenu={(e) => e.preventDefault()}
                  />

                  <Typography sx={{ fontSize: "clamp(5px,1.7vmin,15px)" }}>
                    Μπορείτε να χρησιμοποιήσετε τα βελάκια στο κάτω μέρος της οθόνης για να περιηγηθείτε στα εκθέματα (προηγούμενο και επόμενο).
                    Πατώντας το κυκλάκι στο κέντρο η κάμερα επανέρχεται στην αρχική της θέση στο κέντρο της αίθουσας.
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  width: "50%",
                  height: "100%",
                  position: "absolute",
                  left: "50%",
                  boxSizing: "border-box",
                }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "30px",
                    position: "absolute",
                    width: "100%",
                    height: "50%",
                    top: "0%",
                    left: "0%",
                    zIndex: 1,
                    paddingX: "20px",
                    boxSizing: "border-box",
                  }}
                  onContextMenu={(e) => e.preventDefault()}>
                  {/* Content of the small box goes here */}
                  <img
                    alt="rotate"
                    src="./textures/HelperPopUp/rotate.png"
                    style={{
                      height: "70%",
                      objectFit: "cover",
                    }}
                    draggable="false"
                    onContextMenu={(e) => e.preventDefault()}
                  />
                  <Typography sx={{ fontSize: "clamp(5px,1.7vmin,15px)" }}>
                    Μπορείτε να περιστρέψετε την κάμερα και να περιηγηθείτε στο χώρο, κάνοντας κλικ σε οποιοδήποτε σημείο στο χώρο και σέρνοντας το
                    ποντίκι. Με παρόμοιο τρόπο, σε περίπτωση που πρόκειται για οθόνη αφής, σύρετε σε οποιοδήποτε σημείο στο χώρο.
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    paddingX: "20px",
                    position: "absolute",
                    gap: "30px",
                    width: "100%",
                    height: "50%",
                    top: "50%",
                    left: "0%",
                    zIndex: 1,
                    boxSizing: "border-box",
                  }}
                  onContextMenu={(e) => e.preventDefault()}>
                  {/* Content of the small box goes here */}
                  <img
                    alt="info"
                    src="./textures/HelperPopUp/moreinfoplus.png"
                    style={{
                      height: "70%",
                      objectFit: "cover",
                    }}
                    draggable="false"
                    onContextMenu={(e) => e.preventDefault()}
                  />
                  <Typography sx={{ fontSize: "clamp(5px,1.7vmin,15px)" }}>
                    Πατώντας το κουμπί με το σύμβολο “+”, ανοίγει μία κάρτα με περαιτέρω πληροφορίες για το επιλεγμένο κοστούμι.
                  </Typography>
                </Box>
              </Box>
            </Card>
          </Fade>

          <Fade
            in={isCardVisible}
            timeout={{ enter: 1000, exit: 0 }}
            style={{
              transition: "opacity 2s",
              opacity: isCardVisible ? 0.6 : 0,
            }}>
            <div
              ref={blackBackGroundRef}
              style={{
                position: "fixed",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "110%",
                height: "110%",
                backgroundColor: "black",
                zIndex: 4,
              }}></div>
          </Fade>
        </>
      )}
    </>
  );
};

export default HelperPopUp;
