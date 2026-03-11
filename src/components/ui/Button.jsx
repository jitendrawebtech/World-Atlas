import { FaLongArrowAltRight } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

const Button = ({ goto, text }) => {
  const navigate = useNavigate();
  return (
    <button className="mt-6 cursor-pointer py-2 px-4 border border-amber-500 rounded-4xl text-amber-500 hover:bg-amber-500 hover:text-white transition duration-300" onClick={() => navigate(goto)}><span className="inline-block mr-2">{text}</span> <FaLongArrowAltRight className="inline-block" /> </button>
  )
}

export default Button
