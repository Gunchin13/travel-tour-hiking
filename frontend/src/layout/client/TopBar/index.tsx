import { FaFacebook, FaInstagram, FaPhoneAlt, FaRegUser } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { GoMail } from "react-icons/go";
import { PiLockKeyLight } from "react-icons/pi";
import { Link } from "react-router";

const Topbar = () => {
  return (
    <>
      <div className="flex justify-between relative items-center lg:px-10 px-6 py-6 text-gray-500 text-sm bg-gray-100 lg:bg-white">
        <div className="hidden items-center gap-9  lg:flex">
          <a href="tel:+994558794091" className="flex items-center gap-2">
            <FaPhoneAlt className="text-sm font-semibold" />
            <span className="text-base font-semibold">+994517547303</span>
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&to=www.Travelora.com"
            className="flex items-center gap-2"
          >
            <GoMail className="text-xl font-semibold" />
            <span className="text-base font-semibold">www.Travelora.com</span>
          </a>
        </div>
        <div className="flex items-center justify-between md:justify-end gap-12 w-full lg:w-auto">
          <div className="flex items-center gap-3">
            <a href="https://facebook.com/">
              <FaFacebook className="text-sm md:text-lg" />
            </a>
            <a href="https://instagram.com/">
              <FaInstagram className="text-sm md:text-lg" />
            </a>
            <a href="https://twitter.com/">
              <FaXTwitter className="text-sm md:text-lg" />
            </a>
          </div>
          <div className="flex items-center gap-6">
            <Link to="login" className="flex lg:items-end items-center lg:justify-end justify-center cursor-pointer gap-2">
              <PiLockKeyLight className="text-xl" />
              <span className="text-base font-semibold capitalize">login</span>
            </Link>
            <Link
              to="register"
              className="flex justify-center items-center cursor-pointer gap-2"
            >
              <FaRegUser className="text-xl"/>
              <span className="text-base  font-semibold capitalize">
                sign up
              </span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Topbar;
