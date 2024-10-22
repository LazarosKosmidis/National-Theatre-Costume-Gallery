import React, { useEffect, useRef, useState } from "react";
import IconButton from "@mui/material/IconButton";
import Card from "@mui/material/Card"; // Import Card component
import gsap from "gsap";
import { Button, Grid, CardActions, Typography, CardContent, SvgIcon } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InstagramIcon from "@mui/icons-material/Instagram";
import useMediaQuery from "@mui/material/useMediaQuery"; // Import the useMediaQuery hook

import LanguageButton from "../screen_buttons/LanguageButton";
import { fundingButton, costumesButton } from "../../sources/content/app_standard_content/buttonsContent";
import { nationalTheaterDetails } from "../../sources/content/app_standard_content/typographyContent";
// import FundingPopup from "./FundingPopUp";
import AddIcon from "@mui/icons-material/Add";
import { useStateContext } from "../../global_context/StateContext";

const MenuUi = () => {
  const cardRef = useRef();
  const [button, setButton] = useState("menu");

  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [menuIconSize, setMenuIconSize] = useState(28); // Default menuicon size
  // const [showFundingPopup, setShowFundingPopup] = useState(false);

  const menuButtonRef = useRef(null);
  const xButtonRef = useRef(null);
  const langButtonRef = useRef(null);
  const espaRef = useRef(null);
  const infoMuseumRef = useRef(null);

  const costumesButtonRef = useRef(null);
  const financialButtonRef = useRef(null);
  const socailButtonsRef = useRef(null);
  const MenuForPhones = useMediaQuery("(max-width:600px)");
  const RemoveIcons = useMediaQuery("(max-height:670px)");

  const { locale } = useStateContext();
  const firstCardActionsHeight = MenuForPhones ? "20%" : "19%";

  // Animations UseEffect
  useEffect(() => {
    if (isMenuVisible) {
      animateMenuCard();
    }

    const handleDocumentClick = (e) => {
      if (isMenuVisible && cardRef.current && !cardRef.current.contains(e.target)) {
        // The click is outside the card area, so hide the card
        setIsMenuVisible(false);
        // setShowFundingPopup(false);
        setButton("menu");
      }
    };

    document.addEventListener("click", handleDocumentClick);

    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
    // eslint-disable-next-line
  }, [isMenuVisible]);

  // ANIMATIONS FUNCTIONS
  const animateTypography = () => {
    gsap.to(costumesButtonRef.current, {
      opacity: 1,
      duration: 0.5,
    });
    gsap.to(costumesButtonRef.current, {
      top: "15%",
      duration: 0.5,
      onComplete: () => {
        gsap.to(financialButtonRef.current, {
          opacity: 1,
          duration: 0.5,
        });
        gsap.to(financialButtonRef.current, {
          top: "16%",
          duration: 0.5,
          onComplete: () => {
            animateSocialButtons();
            animateEspaRef();
            animateInfoRef();
          },
        });
      },
    });
  };
  const animateMenuCard = () => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.5,
        onComplete: () => {
          animateXButton();
          animateLangButton();
        },
      }
    );
  };

  const animateSocialButtons = () => {
    gsap.to(socailButtonsRef.current, {
      opacity: 1,
      duration: 0.5,
    });
  };
  const animateEspaRef = () => {
    gsap.to(espaRef.current, {
      opacity: 1,
      duration: 0.5,
    });
  };
  const animateInfoRef = () => {
    gsap.to(infoMuseumRef.current, {
      opacity: 1,
      duration: 0.5,
    });
  };

  const animateXButton = () => {
    gsap.to(xButtonRef.current, {
      opacity: 1,
      duration: 0.5,
    });
  };
  const animateLangButton = () => {
    gsap.to(langButtonRef.current, {
      opacity: 1,
      duration: 0.5,
      onComplete: () => {
        animateTypography();
      },
    });
  };

  // --------------------------------------------------------
  const toggleMenu = (e) => {
    e.stopPropagation();
    if (button === "menu") {
      setButton("x");
      setIsMenuVisible(true);
    } else {
      setButton("menu");
      setIsMenuVisible(false);
    }
  };

  const handleWindowResize = () => {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    // Adjust the icon size based on the window width
    const newSizeMenu = windowWidth < 750 || windowHeight < 750 ? 20 : 28;
    setMenuIconSize(newSizeMenu);
  };

  useEffect(() => {
    window.addEventListener("resize", handleWindowResize);
    handleWindowResize(); // Call it initially to set the initial icon size
    return () => {
      window.removeEventListener("resize", handleWindowResize);
    };
  }, []);

  const isSmallScreen = useMediaQuery("(max-width:900px)");

  const menuIconStyle = {
    borderRadius: 0,
    background: "white",
    color: "black",
    minWidth: "fit-content",
    zIndex: 3,
    "&:hover": { backgroundColor: "white" },
    position: "absolute",
    top: MenuForPhones ? "50px" : "100px",
    right: "3%",
  };

  const textStyles = {
    textTransform: "none",
    display: "flex",
    justifyContent: "flex-start",
    color: "black",
    fontSize: isSmallScreen ? 20 : 30, // Adjust font size based on screen width
  };

  // Add this line to disable pinch zooming
  document.documentElement.style.touchAction = "manipulation";
  return (
    <>
      {isMenuVisible && (
        <Card
          ref={cardRef}
          sx={{
            position: MenuForPhones ? "absolute" : "fixed",
            height: "100%",
            top: "0%",
            right: "0%",
            backgroundColor: "white",
            width: MenuForPhones ? "100%" : "22%",
            borderRadius: "0px",
            zIndex: 21,
            overflowY: "auto",
            boxShadow: 0,
          }}>
          <CardActions
            ref={langButtonRef}
            sx={{
              opacity: 0,
              width: "85%",
              position: "relative",
              top: "5%",
              left: "12%",
              display: "flex",
              justifyContent: "space-between",
            }}
            onContextMenu={(e) => e.preventDefault()}>
            <LanguageButton isOnLoading={false} />

            <IconButton
              ref={xButtonRef}
              disableRipple
              sx={{
                backgroundColor: "white",
                position: "absolute",
                top: "10%",
                right: "5%",
                height: "33px",
                "&:hover": { backgroundColor: "white" },
                zIndex: 5,
              }}
              onClick={toggleMenu}>
              <AddIcon sx={{ transform: "rotate(45deg)" }} />
            </IconButton>
          </CardActions>

          <CardActions
            sx={{
              opacity: 0,
              position: "relative",
              top: "26%",
              display: "flex",
              flexDirection: "column",
            }}
            ref={costumesButtonRef}
            onContextMenu={(e) => e.preventDefault()}>
            <Button
              disableRipple
              style={{
                background: "transparent",
              }}
              // href="http://194.177.217.106/"
              target="_blank"
              rel="noopener noreferrer">
              <Typography
                sx={{
                  ...textStyles,
                  fontSize: MenuForPhones ? 26 : "clamp(10px,3vmin,33px)",
                  textAlign: "center",
                }}>
                {locale === "GR" ? costumesButton.el : costumesButton.en}
              </Typography>
            </Button>
          </CardActions>

          <CardActions
            sx={{
              opacity: 0,
              position: "relative",
              top: "27%",
              display: "flex",
              flexDirection: "column",
            }}
            ref={financialButtonRef}
            onContextMenu={(e) => e.preventDefault()}>
            <Button
              disableRipple
              style={{
                background: "transparent",
              }}
              onClick={() => {
                // setShowFundingPopup(true);
                // setIsMenuVisible(false);
              }}>
              <Typography
                sx={{
                  ...textStyles,

                  display: "flex",
                  textAlign: "center",
                  fontSize: MenuForPhones ? 26 : "clamp(10px,3vmin,33px)", // TODO: CHECK
                }}>
                {locale === "GR" ? fundingButton.el : fundingButton.en}
              </Typography>
            </Button>
          </CardActions>

          <CardActions
            sx={{
              opacity: 0,
              display: "fixed",
              width: "70%",
              boxSizing: "border-box",
              position: "absolute",
              bottom: MenuForPhones ? "12%" : "10%",
              left: "15%",
            }}
            ref={socailButtonsRef}
            onContextMenu={(e) => e.preventDefault()}>
            {!RemoveIcons &&
              (MenuForPhones ? (
                <Grid
                  container
                  sx={{
                    justifyContent: "space-evenly",
                    width: "100%",
                  }}>
                  {[
                    {
                      name: "Facebook",

                      icon: (
                        <FacebookIcon
                          sx={{ width: MenuForPhones ? "clamp(80%,3vmin,100%)" : "100%", height: MenuForPhones ? "clamp(80%,3vmin,100%)" : "100%" }}
                        />
                      ),
                      onClick: () => { },
                    },
                    {
                      name: "X",

                      icon: (
                        <SvgIcon
                          sx={{
                            width: "65%",
                            height: "65%",
                          }}>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            shape-rendering="geometricPrecision"
                            text-rendering="geometricPrecision"
                            image-rendering="optimizeQuality"
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            viewBox="0 0 512 462.799">
                            <path
                              fill-rule="nonzero"
                              d="M403.229 0h78.506L310.219 196.04 512 462.799H354.002L230.261 301.007 88.669 462.799h-78.56l183.455-209.683L0 0h161.999l111.856 147.88L403.229 0zm-27.556 415.805h43.505L138.363 44.527h-46.68l283.99 371.278z"
                            />
                          </svg>
                        </SvgIcon>
                      ),
                      onClick: () => {
                        /* Handle Twitter button click */
                      },
                    },
                    {
                      name: "Youtube",

                      icon: (
                        <YouTubeIcon
                          sx={{ width: MenuForPhones ? "clamp(80%,3vmin,100%)" : "100%", height: MenuForPhones ? "clamp(80%,3vmin,100%)" : "100%" }}
                        />
                      ),
                      onClick: () => {
                        /* Handle YouTube button click */
                      },
                    },
                    {
                      name: "Instagram",

                      icon: (
                        <InstagramIcon
                          sx={{ width: MenuForPhones ? "clamp(80%,3vmin,100%)" : "100%", height: MenuForPhones ? "clamp(80%,3vmin,100%)" : "100%" }}
                        />
                      ),
                      onClick: () => {
                        /* Handle Instagram button click */
                      },
                    },
                  ].map((item, index) => (
                    <Grid
                      item
                      key={index}
                      xs={3}
                      md={3}
                      lg={3}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}>
                      <IconButton
                        sx={{
                          color: "#000000",
                          width: "50px",
                          height: "50px",
                        }}
                        onClick={item.onClick}>
                        {item.icon}
                      </IconButton>
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Grid
                  container
                  spacing={2}
                  sx={{
                    justifyContent: "space-evenly",
                    width: "100%",
                    // height: "100px",
                  }}>
                  {[
                    {
                      name: "Facebook",

                      icon: <FacebookIcon />,
                      onClick: () => {
                        // window.open("https://www.facebook.com/EthnikoTheatro/");
                      },
                    },
                    {
                      name: "X",

                      icon: (
                        <SvgIcon>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            shape-rendering="geometricPrecision"
                            text-rendering="geometricPrecision"
                            image-rendering="optimizeQuality"
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            viewBox="0 0 512 462.799">
                            <path
                              fill-rule="nonzero"
                              d="M403.229 0h78.506L310.219 196.04 512 462.799H354.002L230.261 301.007 88.669 462.799h-78.56l183.455-209.683L0 0h161.999l111.856 147.88L403.229 0zm-27.556 415.805h43.505L138.363 44.527h-46.68l283.99 371.278z"
                            />
                          </svg>
                        </SvgIcon>
                      ),
                      onClick: () => {
                        // window.open("https://twitter.com/i/flow/login?redirect_after_login=%2FGNTheatre%2F");
                      },
                    },
                    {
                      name: "Youtube",

                      icon: <YouTubeIcon />,
                      onClick: () => {
                        // window.open("https://www.youtube.com/channel/UCmOXQARlyN5W0iJ3gB7vezA");
                      },
                    },
                    {
                      name: "Instagram",
                      icon: <InstagramIcon />,
                      onClick: () => {
                        // window.open("https://www.instagram.com/g.n.theatre/");
                      },
                    },
                  ].map((item, index) => (
                    <Grid
                      item
                      key={index}
                      xs={3}
                      md={3}
                      lg={3}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}>
                      <IconButton
                        sx={{
                          borderRadius: 0,
                          color: "#000000",
                        }}
                        onClick={item.onClick}>
                        {item.icon}
                      </IconButton>
                    </Grid>
                  ))}
                </Grid>
              ))}
          </CardActions>

          <CardContent
            sx={{
              opacity: 0,
              position: "absolute",
              bottom: firstCardActionsHeight,
              left: "50%",
              transform: "translateX(-50%)",
              width: "50%",
              height: "10%",
              boxSizing: "border-box",
              textAlign: "center",
              padding: 0,
              // Adjust the value based on your preference
            }}
            ref={infoMuseumRef}>
            {/* <div>
              <Typography
                sx={{
                  textOverflow: "ellipsis",
                  height: "100%",
                  fontSize: "clamp(10px, 1.3vmin, 16px)", // Adjusted the clamp values
                }}>
                {locale === "GR" ? nationalTheaterDetails.address.el : nationalTheaterDetails.address.en}
                <br />
                10437, {locale === "GR" ? nationalTheaterDetails.city.el : nationalTheaterDetails.city.en}
                <br />
                {locale === "GR" ? nationalTheaterDetails.phone.el : nationalTheaterDetails.phone.en} 210 5288100
                <br />
                <br />
              </Typography>
              <div style={{ fontWeight: "bold", fontSize: "clamp(10px, 1.4vmin, 20px)" }}>
                © {locale === "GR" ? "Εθνικό Θέατρο 2023" : "National Theatre of Greece 2023"}
              </div>
            </div> */}
          </CardContent>

          <IconButton
            sx={{
              opacity: 0,
              position: "absolute",
              bottom: "3%",
              left: "50%",
              transform: "translateX(-50%)",
            }}
            ref={espaRef}
            href="https://www.espa.gr/el/Pages/Default.aspx"
            target="_blank"
            rel="noopener noreferrer"
            disableRipple
            draggable="false"
            onContextMenu={(e) => e.preventDefault()}>
            <img
              alt="espa"
              src="./textures/Logo/Espa.jpg"
              style={{
                width: "160%", // Adjust the width as needed
                height: "160%", // Maintain aspect ratio
                display: "block", // Remove default image spacing
              }}
            />
          </IconButton>
        </Card>
      )}
      {/* TODO develop this*/}
      {/* <FundingPopup
        showFundingPopup={showFundingPopup}
        setShowFundingPopup={setShowFundingPopup}
        setIsMenuVisible={setIsMenuVisible}
      /> */}
      {button === "menu" && (
        <IconButton
          ref={menuButtonRef}
          aria-label="delete"
          size="large"
          sx={{
            ...menuIconStyle,

            transform: "translate(0,-50%)",
            touchAction: "manipulation", // Disable pinch zooming
          }}
          onClick={toggleMenu}
          onContextMenu={(e) => e.preventDefault()}>
          <svg xmlns="http://www.w3.org/2000/svg" width={menuIconSize} height={menuIconSize} viewBox="0 0 30 30">
            <rect y="3" x="7" width="25" height="2.4" rx="2" fill="#000" />
            <rect y="13" width="30" height="2.4" rx="2" fill="#000" />
            <rect y="23" x="7" width="25" height="2.4" rx="2" fill="#000" />
          </svg>
        </IconButton>
      )}
    </>
  );
};
export default MenuUi;
