import { Routes, Route } from "react-router-dom";

import routes from "../Routes.jsx";
import Header from "../widgets/Vendor/Header.jsx";
import Sidebar from "../widgets/Vendor/SideBar.jsx";

export function VendorLayout() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 overflow-auto scroll-smooth  bg-gray-100 p-6 ">
          <Routes>
            {routes.map(
              (ele) =>
                ele.layout === "Vendor" &&
                ele.pages.map(({ path, element }) => (
                  <Route key={path} path={path} element={element} />
                ))
            )}
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default VendorLayout;
