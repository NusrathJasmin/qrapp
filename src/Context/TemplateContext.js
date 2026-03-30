import React, { createContext, useMemo, useState } from "react";
import PropTypes from "prop-types";
import Password from "../pages/ResultPages/BusinessCard/Password";

const TemplateContext = createContext({});

export const TemplateContextProvider = ({ children }) => {
  const initialItems = {
    id: "02", // Default value
    colors: {
      primaryColor: "",
      secondaryColor: "",
      primaryProfileTextColor: "",
      secondaryProfileTextColor: "",
      primaryTextColor: "",
      secondaryTextColor: "",
    },
    card: {
      primaryColor: "",
      secondaryColor: "",
      borderRange: "",
      shadow: {
        color: "#000000",
        range: {
          x: 0,
          y: 0,
          blur: 0,
          spread: 0,
          final:""
        },
      },
    },
    fonts: {
      name: "Inter",
      className: "font-inter",
      size: "",
    },
    passcode: {
      passcodeEnable: false,
      code: null,
      timeout: null,
      heading: "Password",
      description: "Enter password to unlock your page",
      inputLabel: null,
      buttonLabel: "Submit",
    },
  };
  const [tempData, setTempData] = useState(initialItems);

  const resetTemplateData=()=>{
    setTempData(initialItems)
  }

  const updatePrimaryColor = (color) => {
    setTempData((prevState) => ({
      ...prevState,
      colors: {
        ...prevState.colors,
        primaryColor: color,
      },
    }));
  };
  const updateSecondaryColor = (color) => {
    setTempData((prevState) => ({
      ...prevState,
      colors: {
        ...prevState.colors,
        secondaryColor: color,
      },
    }));
  };

  const updatePrimaryProfileTextColor = (color) => {
    setTempData((prevState) => ({
      ...prevState,
      colors: {
        ...prevState.colors,
        primaryProfileTextColor: color,
      },
    }));
  };
  const updateSecondaryProfileTextColor = (color) => {
    setTempData((prevState) => ({
      ...prevState,
      card: {
        ...prevState.card,
        secondaryProfileTextColor: color,
      },
    }));
  };
  const updatePrimaryTextColor = (color) => {
    setTempData((prevState) => ({
      ...prevState,
      colors: {
        ...prevState.colors,
        primaryTextColor: color,
      },
    }));
  };
  const updateSecondaryTextColor = (color) => {
    setTempData((prevState) => ({
      ...prevState,
      colors: {
        ...prevState.colors,
        secondaryTextColor: color,
      },
    }));
  };
  const updateCardPrimaryColor = (color) => {
    setTempData((prevState) => ({
      ...prevState,
      card: {
        ...prevState.card,
        primaryColor: color,
      },
    }));
  };
  const updateCardSecondaryColor = (color) => {
    setTempData((prevState) => ({
      ...prevState,
      card: {
        ...prevState.card,
        secondaryColor: color,
      },
    }));
  };
  const updateBorderRange = (range) => {
    setTempData((prevState) => ({
      ...prevState,
      card: {
        ...prevState.card,
        borderRange: range,
      },
    }));
  };
  const updateFontStyle = (name, className, size) => {
    setTempData((prevState) => ({
      ...prevState,
      fonts: {
        name: name,
        className: className,
        size: size,
      },
    }));
  };
  const updateBoxShadowColor = (color) => {
    setTempData((prevState) => ({
      ...prevState,
      card: {
        ...prevState.card,
        shadow: {
          ...prevState.card.shadow,
          color: color,
        },
      },
    }));
  };
  const updateBoxShadowRange = (x, y, blur, spread) => {
    setTempData((prevState) => ({
      ...prevState,
      card: {
        ...prevState.card,
        shadow: {
          ...prevState.card.shadow,
          range: {
            x: x,
            y: y,
            blur: blur,
            spread: spread,
            final: `${x}px ${y}px ${blur}px ${spread}px`,
          },
        },
      },
    }));
  };
  const updatePasscodeData = (name, value) => {
    setTempData((prevState) => ({
      ...prevState,
      passcode: {
        ...prevState.passcode,
        [name]: value,
      },
    }));
  };
  const value = useMemo(
    () => ({
      tempData,
      setTempData,
      updatePrimaryColor,
      updatePrimaryTextColor,
      updateSecondaryColor,
      updateSecondaryTextColor,
      updatePrimaryProfileTextColor,
      updateSecondaryProfileTextColor,
      updateCardPrimaryColor,
      updateCardSecondaryColor,
      updateBorderRange,
      updateFontStyle,
      updateBoxShadowColor,
      updateBoxShadowRange,
      updatePasscodeData,
      resetTemplateData
    }),
    [tempData]
  );

  return (
    <TemplateContext.Provider value={value}>
      {children}
    </TemplateContext.Provider>
  );
};

export default TemplateContext;
