import { createBrowserRouter } from "react-router";
import RootLayout from "../../RootLayout";

import AuthLayout from "../Auth/AuthLayout";
import Login from "../Auth/Login";
import Register from "../Auth/Register";
import Home from "../Home/Home";
import AddProduct from "../AddProduct";

export const   router =createBrowserRouter([
    {
        path:"/",
        element: <RootLayout></RootLayout>,
        children :[
            {
                index:true,
                element : <Home></Home>
            },
            {
                path:"/add-product",
               element:<AddProduct></AddProduct> 
            },
            {
               
                element:<AuthLayout></AuthLayout>,
                children: [
                    {
                        path:"login",
                        element:<Login></Login>
                    },
                    {
                        path:"register",
                        element:<Register></Register>
                    }
                ]
            }
        ]
    }
])