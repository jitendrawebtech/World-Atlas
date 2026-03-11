import { Outlet } from "react-router-dom"
import Header from "./components/layouts/Header"
import Footer from "./components/layouts/Footer"

const App = () => {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}

export default App