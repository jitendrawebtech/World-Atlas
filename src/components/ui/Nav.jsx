import { NavLink } from "react-router-dom"

const Nav = () => {
  return (
    <nav>
      <ul className="flex gap-x-5 justify-end [&>*>*]:block [&>*>*]:hover:text-amber-500 [&>*>*]:transition [&>*>*]:duration-300">
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/country">Country</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
      </ul>
    </nav>
  )
}
export default Nav