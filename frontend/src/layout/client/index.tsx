import { Outlet } from "react-router"
import Header from "./Header"
import Topbar from "./TopBar"
import Footer from "./Footer"

const ClientLayout = () => {
  return (
    <>
    <Topbar />
    <Header />
    <Outlet />
    <Footer />
    </>
  )
}

export default ClientLayout
