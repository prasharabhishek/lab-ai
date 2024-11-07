import { Routes, Route } from "react-router-dom";

import routes from "../Routes.jsx";

export function Auth() {
  return (
    <Routes>
      {routes.map(
        (ele) =>
          ele.layout === "auth" &&
          ele.pages.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))
      )}
    </Routes>
  );
}

export default Auth;
