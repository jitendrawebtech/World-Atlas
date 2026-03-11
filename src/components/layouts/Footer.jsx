import { FaMapMarkerAlt, FaPhoneAlt, FaRegEnvelope } from "react-icons/fa"
import apiFooter from "../../../public/api/apiFooter.json";
import { Link } from "react-router-dom";
import NavFooter from "../ui/NavFooter";

const Footer = () => {
  const iconData = {
    FaMapMarkerAlt: <FaMapMarkerAlt />,
    FaPhoneAlt: <FaPhoneAlt />,
    FaRegEnvelope: <FaRegEnvelope />
  }
  return (
    <footer>
      <div className="py-3 bg-gray-900">
        <div className="container">
          <div className="grid grid-cols-3">

            {
              apiFooter.map((data, i) => (
                <div className="flex items-center gap-x-2.5" key={i}>
                  <div className="[&>svg]:text-2xl [&>svg]:text-blue-500">{iconData[data.icon]}</div>
                  <div>
                    <h2 className="font-bold text-lg">{data.title}</h2>
                    <p className="text-gray-400">{data.details}</p>
                  </div>
                </div>
              ))
            }

          </div>
        </div>
      </div>
      <div className="py-4 bg-gray-800">
        <div className="container">
          <div className="grid grid-cols-2 bg-gray-800">
            <div className="text-xs">
              &copy; {new Date().getFullYear()}. All Rights Reserved.
              <Link className="text-blue-500" to={'/'}> @jitendrawebtech</Link>
            </div>
            <div>
              <NavFooter />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
