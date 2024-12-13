import { Routes, Route } from "react-router-dom";
import PageNotFound from "../pages/PageNotFound.jsx";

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

            {/* Catch-all route */}
            <Route path="*" element={<PageNotFound />} />



    </Routes>
  );
}

export default Auth;
