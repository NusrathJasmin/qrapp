import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { RouterProvider } from "react-router-dom";
import AppRoutes from "./Routes";
import { FormProvider } from "./Context/DataContext";
import { QRProvider } from "./Context/QRContext";
import { ModalProvider } from "./Context/ModalContext";
import { TemplateContextProvider } from "./Context/TemplateContext";
import AppContextProvider from "./Context/AppContext";

function App() {
  return (
    <>
  
      <ToastContainer
        style={{ zIndex: 200000 }}
        autoClose={4000}
        closeOnClick={false}
        limit={3}
        hideProgressBar={false}
      />
      <AppContextProvider>
        <AppRoutes />
      </AppContextProvider>
      
    </>
  );
}

export default App;
