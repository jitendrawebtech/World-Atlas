import { FaLongArrowAltRight } from 'react-icons/fa'

const ButtonForm = ({ type, value, arrow }) => {
  return (
    <button className="cursor-pointer py-2 px-4 border border-amber-500 rounded-lg text-amber-500" type={type}><span className="inline-block mr-2"> {value}</span> {arrow} </button>
  )
}

export default ButtonForm
