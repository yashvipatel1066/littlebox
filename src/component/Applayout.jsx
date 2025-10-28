import { Outlet } from "react-router-dom"
import { Header } from "./Header"
import { Footer } from "./Footer"
import { Navbar } from "./Navbar"

export const Applayout = () => {
    return(
        <>
        <Header />
        <Navbar/>
         <Outlet/>
        <Footer/>
      </>  
    )
}