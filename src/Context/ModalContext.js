import React, { createContext, useState } from "react";

export const ModalContext = createContext();

export const ModalProvider = ({ children }) => {

    const [isPopupOpen, setPopupOpen] = useState(false);
    const [action, setAction] = useState('');
  
    const openPopup = (actionType) => {
      setAction(actionType);
      setPopupOpen(true);
    };
  
    const closePopup = () => {
      setPopupOpen(false);
    };



return (
    <ModalContext.Provider
      value={{isPopupOpen, openPopup, closePopup, action,setAction}}
    >
      {children}
    </ModalContext.Provider>
  );
}