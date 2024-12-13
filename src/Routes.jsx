import { ServerStackIcon } from "@heroicons/react/24/solid";
import Landing from "./pages/Landing/Landing";

import Pricing from "./pages/Landing/Pricing";

import Purchaseplan from './pages/Landing/Purchaseplan'

import Contactus from "./pages/Landing/Contactus";
import VendorLayout from "./layouts/vendorLayout";
import Dashboard from "./pages/Vendor/Dashboard";
import TryNow from "./pages/Landing/TryNow";
import ManageCustomer from "./pages/Vendor/ManageCustomer";
import { loadStripe } from "@stripe/stripe-js";

import { Elements } from "@stripe/react-stripe-js";
import SignUp from "./widgets/Auth/SignUp";
import UserReports from "./pages/Vendor/UserReports";
import SignIn from "./widgets/Auth/SignIn";
import UserSubscription from "./pages/Vendor/UserSubscription";
import UserApiKeys from "./pages/Vendor/UserApiKeys";
import ProtectedRoute from '../src/components/ProtectedRoute.jsx';
import PublicRoute from "../src/components/PublicRoute.jsx";
import Profile from "./pages/Vendor/Profile";
import ForgotPassword from "./widgets/Auth/ForgotPassword.jsx";
import ResetPassword from "./widgets/Auth/ResetPassword.jsx";
const stripePromise = loadStripe(
  "pk_test_51OOwdlSE17r0QKkUg0Z5G0t6hMhxFhbDIL1ALHzJ53HvmS7Vdlbbw9r18CQOjzoKylH5QJ6jufRfbirbYqxz2yWg00uR1PE7gV"
);
const icon = {
  className: "w-5 h-5 text-inherit",
};

const routes = [
  {
    title: "landing",
    layout: "landing",
    pages: [
      {
        icon: <ServerStackIcon {...icon} />,
        name: "landing",
        path: "/",
        // element: (
        //   <>
        //     <Landing />
        //   </>
        // ),
        element: (
          <PublicRoute>
            <Landing />
          </PublicRoute>
        ),
      },
      {
        icon: <ServerStackIcon {...icon} />,
        name: "Pricing",
        path: "/pricing",
        // element: (
        //   <Elements stripe={stripePromise}>
        //     <Pricing />
        //   </Elements>
        // ),
        element: (
          <PublicRoute>
              <Pricing />
          </PublicRoute>
        ),
      },


      {
        icon: <ServerStackIcon {...icon} />,
        name: "Purchaseplan",
        path: "/purchaseplan",
        // element: (
        //   <Elements stripe={stripePromise}>
        //     <Purchaseplan />
        //   </Elements>
        // ),
        element: (
          <PublicRoute>
            <Elements stripe={stripePromise}>
              <Purchaseplan />
            </Elements>
          </PublicRoute>
        ),
      },



      {
        icon: <ServerStackIcon {...icon} />,
        name: "Contactus",
        path: "/contactus",
        // element: (
        //   <>
        //     <Contactus />
        //   </>
        // ),
        element: (
          <PublicRoute>
            <Contactus />
          </PublicRoute>
        ),
      },
      {
        icon: <ServerStackIcon {...icon} />,
        name: "Try",
        path: "/try",
        // element: (
        //   <>
        //     <TryNow />
        //   </>
        // ),
        element: (
          <PublicRoute>
            <TryNow />
          </PublicRoute>
        ),
      },
    ],
  },

  {
    title: "Vendor",
    layout: "Vendor",
    pages: [
      {
        icon: <ServerStackIcon {...icon} />,
        name: "Dashboard",
        path: "/",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      {
        icon: <ServerStackIcon {...icon} />,
        name: "Vendor",
        path: "/manage-customer",
        element: (
          <ProtectedRoute>
            <ManageCustomer />
          </ProtectedRoute>
        ),
      },
      {
        icon: <ServerStackIcon {...icon} />,
        name: "report",
        path: "/report/subscription",
        element: (
          <ProtectedRoute>
            <UserSubscription />
          </ProtectedRoute>
        ),
      },
      {
        icon: <ServerStackIcon {...icon} />,
        name: "report",
        path: "/report/api",
        element: (
          <ProtectedRoute>
            <UserApiKeys />
          </ProtectedRoute>
        ),
      },
      {
        icon: <ServerStackIcon {...icon} />,
        name: "report",
        path: "/profile",
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    title: "Auth Pages",
    layout: "auth",
    pages: [
      {
        icon: <ServerStackIcon {...icon} />,
        name: "Sign In",
        path: "/sign-in/:name",
        // element: <SignIn />,
        element: (
          <PublicRoute>
            <SignIn />
          </PublicRoute>
        ),
      },
      {
        icon: <ServerStackIcon {...icon} />,
        name: "Sign Up",
        path: "/sign-up",
        // element: <SignUp />,
        element: (
          <PublicRoute>
            <SignUp />
          </PublicRoute>
        ),
      },
      {
        icon: <ServerStackIcon {...icon} />,
        name: "Forgot password",
        path: "/forgot-password",
        // element: <ForgotPassword />,
        element: (
          <PublicRoute>
            <ForgotPassword />
          </PublicRoute>
        ),
      },
      {
        icon: <ServerStackIcon {...icon} />,
        name: "Reset password",
        path: "/reset-password",
        element: <ResetPassword />,
      },
    ],
  },
];

export default routes;
