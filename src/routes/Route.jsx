import { createBrowserRouter } from "react-router-dom";
import Root from "../root/Root";
import PrivetRoute from "./PrivetRoute";
import Not_Found from "../pages/Not_Found";
import React, { Suspense } from "react";
import Loading from "../Utility/Loading";
import UserProfile from "../Dashboard/UserProfile";
import Dashboard from "../root/Dashboard";

const Home = React.lazy(() => import("../components/Home/Home"));
const Login = React.lazy(() => import("../pages/Login"));
const Register = React.lazy(() => import("../pages/Register"));
const Services = React.lazy(() => import("../pages/Services"));
const View_Details = React.lazy(() => import("../pages/View_Details"));
const Manage_Appointment = React.lazy(() =>
  import("../Dashboard/Manage_Appointment")
);
const Your_Booked = React.lazy(() =>
  import("../Dashboard/Your_Booked")
);
const Patients_Booked = React.lazy(() => import("../Dashboard/Patients_Booked"));

const Update_Appointment = React.lazy(() =>
  import("../Dashboard/Update_Appointment")
);

const AddAppointment = React.lazy(() => import("../Dashboard/AddAppointment"));
const Payment = React.lazy(() => import("../Utility/Payment/Payment"));
const Router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <Not_Found></Not_Found>,
    children: [
      {
        path: "/",
        loader: async () => fetch(`${import.meta.env.VITE_API_URL}/Services`),
        element: (
          <Suspense fallback={<Loading></Loading>}>
            <Home></Home>
          </Suspense>
        ),
      },
      {
        path: "/Services",
        element: (
          <Suspense fallback={<Loading></Loading>}>
            <Services></Services>
          </Suspense>
        ),
      },
      {
        path: "/View_Details/:id",
        loader: async ({ params }) =>
          fetch(`${import.meta.env.VITE_API_URL}/View_Details/${params.id}`),
        element: (
          <PrivetRoute>
            <Suspense fallback={<Loading></Loading>}>
              <View_Details></View_Details>
            </Suspense>
          </PrivetRoute>
        ),
      },
      {
        path: "/Payment/:id",
        loader: async ({ params }) =>
          fetch(`${import.meta.env.VITE_API_URL}/Payment/${params.id}`),
        element: (
          <Suspense fallback={<Loading></Loading>}>
            <Payment></Payment>
          </Suspense>
        ),
      },
    ],
  },

  }
]);

export default route;
