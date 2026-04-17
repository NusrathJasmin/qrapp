import React from "react";
import { Provider } from "react-redux";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { AuthContextProvider } from "./Context/AuthContext";
import { BrowserRouter as Router } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import store from "./Store";


const children = (
  <Provider store={store}>
    <Router>
      <App />
    </Router>
  </Provider>
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(children);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
