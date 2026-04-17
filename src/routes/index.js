import React from "react";

// import Login from "../containers/Authentication/Login";
import Home from "../pages/Home/Home";
import Profile from "../pages/Profile/Profile";
import LandingPage from "../components/layouts/LandingPage";
import DashBoard from "../pages/DashBoard/DashBoard";
import ResultPages from "../pages/ResultPages/BusinessCard/index";
import EditPages from "../pages/Edit/EditPages";
import Analytics from "../pages/DashBoard/Analytics";
import TestPage from "../pages/chatbot/test";
import TagList from "../pages/chatbot/test2";
import EditForm from "../pages/chatbot/Edit";
import ParkingApp from "../pages/chatbot/Parking";
import DefaultDbcDesign from "../pages/DashBoard/DefaultDbcDesign";
import MyFiles from "../pages/Files/MyFiles";
import ActivateAccount from "../pages/ActivateAccount";

// --PROJECT MANAGMENT COMPONENTS ---

const authProtectedRoutes = [
  {
    path: "/home",
    component: <Home />,
    name: "Home",
    allowedTo: ["Admin", "User"],
  },
  {
    path: "/editurl/:id",
    component: <EditPages />,
    name: "Home",
    allowedTo: ["Admin", "User"],
  },
  {
    path: "/editbusinesscard/:id",
    component: <EditPages />,
    name: "Home",
    allowedTo: ["Admin", "User"],
  },
  {
    path: "/editpdf/:id", 
    component: <EditPages />,
    name: "Home",
    allowedTo: ["Admin", "User"],
  },
  {
    path: "/editpdfgallery/:id",
    component: <EditPages />,
    name: "Home",
    allowedTo: ["Admin", "User"],
  },
  {
    path: "/profile",
    component: <Profile />,
    name: "Profile",
    allowedTo: ["Admin", "User"],
  },
  {
    path: "/dashboard",
    component: <DashBoard />,
    name: "Dashboard",
    allowedTo: ["Admin", "User"],
  },
  {
    path: "/dashboard/default-dbc-design",
    component: <DefaultDbcDesign />,
    name: "Default DBC Design",
    allowedTo: ["Admin"],
  },
  {
    path: "/analytics/:id",
    component: <Analytics />,
    name: "Analytics",
    allowedTo: ["Admin", "User"],
  },
  {
    path: "/my-files",
    component: <MyFiles />,
    name: "My Files",
    allowedTo: ["Admin", "User"],
  },

  // --PUBLIC ROUTES--
];

const publicRoutes = [
  { path: "/", component: <LandingPage /> },
  { path: "/activate-account", component: <ActivateAccount /> },

  { path: "/test", component: <ParkingApp /> },
  { path: "/taglist", component: <TagList /> },
  { path: "/edit", component: <EditForm /> }
  


];
const publicResultRoute = [
  { path: "/pages/:pageId", component: <ResultPages /> },
];

export { authProtectedRoutes, publicRoutes, publicResultRoute };
