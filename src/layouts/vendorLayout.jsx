import { Routes, Route } from "react-router-dom";

import routes from "../Routes.jsx";
import Header from "../widgets/Vendor/Header.jsx";
import Sidebar from "../widgets/Vendor/SideBar.jsx";
import PageNotFound from "../pages/PageNotFound.jsx";
import { useLocation } from "react-router-dom";

// export function VendorLayout() {
//   return (
//     <div className="flex h-screen">
//       <Sidebar />
//       <div className="flex flex-col flex-1">
//         <Header />
//         <main className="flex-1 overflow-auto scroll-smooth  bg-gray-100 p-6 ">
//           <Routes>
//             {routes.map(
//               (ele) =>
//                 ele.layout === "Vendor" &&
//                 ele.pages.map(({ path, element }) => (
//                   <Route key={path} path={path} element={element} />
//                 ))
//             )}

//             {/* Catch-all route */}
//             <Route path="*" element={<PageNotFound />} />


//           </Routes>
//         </main>
//       </div>
//     </div>
//   );
// }

  export function VendorLayout() {
  const location = useLocation();

  // Check if the current route is invalid under the Vendor path
  const isNotFound =
    location.pathname.startsWith("/labai/vendor") &&
    location.pathname !== "/labai/vendor" && // Exclude the valid base path
    !routes.some(
      (ele) =>
        ele.layout === "Vendor" &&
        ele.pages.some(({ path }) => location.pathname === `/labai/vendor${path}`)
    );

  if (isNotFound) {
    return <PageNotFound />; // Render PageNotFound without Sidebar and Header
  }

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 overflow-auto scroll-smooth bg-gray-100 p-6">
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
