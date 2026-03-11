const ButtonClick = ({ onclick, text }) => {
  return (
    <button className="cursor-pointer py-2 px-4 border border-amber-500 rounded-4xl text-amber-500 hover:bg-amber-500 hover:text-white transition duration-300" onClick={onclick}>{text}</button>
  )
}

export default ButtonClick;