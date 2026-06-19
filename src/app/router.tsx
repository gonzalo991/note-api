import { createBrowserRouter } from "react-router-dom";

import Login from "../pages/Login";
// import Register from "../pages/Register";
import Notes from "../pages/Notes";
import ProtectedRoute from "../components/ProtectedRoute";
import AppLayout from "../components/layout/AppLayout";

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    /*  {
         path: "/register",
         element: <Register />
     }, */
    {
        path: "/",
        element:
            <ProtectedRoute>
                <AppLayout />
            </ProtectedRoute>,
        children: [
            {
                index: true,
                element: <Notes />
            }
        ]
    }
]);