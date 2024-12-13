import { Routes, Route } from "react-router-dom";
import PageNotFound from "../pages/PageNotFound.jsx";

import routes from "../Routes.jsx";
import Header from "../widgets/layouts/Header.jsx";
import hero from "../assets/hero.png";
export function Dashboard() {
  return (
    <Routes>
      {routes.map(
        (ele) =>
          ele.layout === "landing" &&
          ele.pages.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))
      )}

            {/* Catch-all route */}
            <Route path="*" element={<PageNotFound />} />



    </Routes>
  );
}

Dashboard.displayName = "/src/layout/dashboard.jsx";

export default Dashboard;
