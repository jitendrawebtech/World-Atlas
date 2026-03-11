import { Link } from 'react-router-dom'

const NavFooter = () => {
  return (
    <nav className="flex gap-x-4 justify-end *:hover:text-amber-400 *:text-xs">
      <Link to="/">Home</Link>
      <Link to="social">Social</Link>
      <Link to="https://front.ct.ws/">Source Code</Link>
      <Link to="contact">Contact</Link>
    </nav>
  )
}

export default NavFooter