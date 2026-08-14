import { useState } from 'react'

import './App.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Directory from "./pages/Directory";
import Appointment from "./pages/Appointment";
import Contact from "./pages/Contact";


 const router = createBrowserRouter([

    {
      path: "/",
      element: <Home/>
    },
    {
      path:"/About",
      element: <About/>
    },
    {
      path:"/services",
      element: <Services/>
    },
    {
      path:"/directory",
      element: <Directory/>
    },
    {
      path:"/appointment",
      element: <Appointment/>
    },
    {
      path:"/contact",
      element: <Contact/>
    },

  ])


function App() {
  
  return <RouterProvider router={router} />
       
}

export default App