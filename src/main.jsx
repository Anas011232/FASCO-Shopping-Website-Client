import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './Components/Home/Home.jsx';
import AddProducts from './AddProducts/AddProducts.jsx';
import SignIn from './Components/SignIn/SignIn.jsx';
import SignUp from './Components/SignUp/SignUp.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
    loader:()=>fetch('http://localhost:3000/addProducts')
  },
  {
    path:"/add",
    Component:AddProducts
  },
  {
    path:'/signIn',
    Component: SignIn
  },
  {
    path:'/signUp',
    Component: SignUp
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
