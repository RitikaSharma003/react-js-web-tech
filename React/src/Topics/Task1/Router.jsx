import React from 'react'
import {createBrowserRouter ,RouterProvider} from "react-router-dom"; 
//RouterProvider ->Component

// createBrowserRouter->function
import Dashboard from "./Dashboard.jsx"
import CreateUser from './CreateUser.jsx';
import AllUsers from './AllUsers.jsx';
import EditUser from './EditUser.jsx';

const myRoutes=createBrowserRouter([
    
    {
path:"/",
element:<Dashboard/>,
children:[

{
path:"/",
element:<CreateUser/>,
},{
    
path:"/all-emp",
element:<AllUsers/>,

},{
    path:"/edit-emp/:id",
    element:<EditUser/>
}

]
    }
]);



const Router=()=>{
    return <RouterProvider router={myRoutes} />
   
};


export default Router
