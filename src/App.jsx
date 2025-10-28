import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { Applayout } from "./component/Applayout"
import { Home } from "./Pages/Home";
import { Cozy } from "./Pages/Cozy";


function App() {
  const router = createBrowserRouter([
    {
      path:"/",
      element:<Applayout/>,
      children:[
        {
          path:"/",
          element:<Home/>,
        },
        {
          path:"/cozy",
          element:<Cozy/>
        }
      ]
    }
  ])

  return(<RouterProvider router={router}/>);
}

export default App
