import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import ServiceDetails from "../pages/ServiceDetails";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Profile from "../pages/Profile";
import ForgotPassword from "../pages/ForgotPassword";
import ProtectedRoute from "./ProtectedRoute";


export const router = createBrowserRouter([
{
path: "/",
element: <App />,
children: [
{ index: true, element: <Home /> },
{
path: "services/:id",
element: (
<ProtectedRoute>
<ServiceDetails />
</ProtectedRoute>
),
},
{ path: "login", element: <Login /> },
{ path: "signup", element: <Signup /> },
{ path: "forgot-password", element: <ForgotPassword /> },
{
path: "profile",
element: (
<ProtectedRoute>
<Profile />
</ProtectedRoute>
),
},
],
},
]);