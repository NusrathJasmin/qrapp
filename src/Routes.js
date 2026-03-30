import React from "react";
// import ErrorBoundary from "./ErrorBoundary";
import { Route, Routes as Switch } from "react-router-dom";
import {
  authProtectedRoutes,
  publicRoutes,
  publicResultRoute,
} from "./routes/";
// import VerticalLayout from "./components/VerticalLayout/";
// import HorizontalLayout from "./components/HorizontalLayout/";

// import Test from "./helpers/Test"
import Error404 from "./pages/Error404";
import { AuthContextProvider } from "./Context/AuthContext";
import { DashboardSettingsProvider } from "./Context/DashboardSettingsContext";

export default function Routes() {
  return (
    <AuthContextProvider>
      <Switch>
        {publicRoutes.map((route, idx) => (
          <Route exact path={route.path} element={route.component} key={idx} />
        ))}
        {publicResultRoute.map((route, idx) => (
          <Route exact path={route.path} element={route.component} key={idx} />
        ))}
        {authProtectedRoutes.map((route, idx) => (
          <Route
            exact
            path={route.path}
            element={
              <DashboardSettingsProvider>
                {route.component}
              </DashboardSettingsProvider>
            }
            key={idx}
          />
        ))}
        <Route path="*" element={<Error404 />} />
      </Switch>
    </AuthContextProvider>
  );
}

// const Layout = ({ component, layout_wrapper_required }) => {
//   if (layout_wrapper_required) {
//     return <VerticalLayout>{component}</VerticalLayout>;
//   } else {
//     return component;
//   }
// };
