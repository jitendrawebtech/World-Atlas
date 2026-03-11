import { FaPaperPlane } from "react-icons/fa"
import ButtonForm from "./ButtonForm"

const Form = () => {

  const handleFormSubmit = (formData) => {
    const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData);
  }

  return (
    <form action={handleFormSubmit} className="grid grid-cols-1 *:w-md justify-items-center gap-y-5">
      <input className="text-sm p-2 focus:border-sky-500 focus:outline focus:outline-sky-500 border border-white rounded-lg" type="text" name="username" required placeholder="Enter Name" />

      <input className="text-sm p-2 focus:border-sky-500 focus:outline focus:outline-sky-500 border border-white rounded-lg" type="email" name="email" required placeholder="Enter Email" />

      <textarea className="text-sm p-2 focus:border-sky-500 focus:outline focus:outline-sky-500 border border-white rounded-lg" name="message" required placeholder="Enter Your Message..." rows="10"></textarea>

      <ButtonForm type="submit" value="Send" arrow={<FaPaperPlane className="inline-block" />} />
    </form>
  )
}

export default Form
