import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import AppRoutes from "./Routes";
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
