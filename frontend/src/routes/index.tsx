import ClientLayout from "../layout/client";
import Home from "../pages/client/Home";
import type { RouteObject } from "react-router-dom";

const ROUTES: RouteObject[] = [
// client
{
   path: "/",
   element:<ClientLayout />,
   children:[
      {
         index:true,
         element:<Home />
      }
   ]
}
]

export default ROUTES;