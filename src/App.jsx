import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout'
import Home from './Components/Home'
import About from './Components/About'
import Protfolio from './Components/Protfolio'
import Contact from './Components/Contact'

function App() {

const routers = createBrowserRouter([
  { path: '/' , element: <Layout/> , children : [
    {index: true , element : <Home/>},
    {path : '/about' , element : <About/>},
    {path : '/protfolio' , element : <Protfolio/>},
    {path : '/contact' , element : <Contact/>},
  ] }


])





  return (
    <>
      <RouterProvider router={routers}></RouterProvider>
    </>
  )
}

export default App
