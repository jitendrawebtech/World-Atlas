import Logo from "../ui/Logo";
import Nav from "../ui/Nav";


const Header = () => {
  return (

    <header className="bg-gray-800 py-4">
      <div className="container">
        <div className="grid grid-cols-2 items-center">
          <Logo />
          <Nav />
        </div>
      </div>
    </header>

  )
}

export default Header;