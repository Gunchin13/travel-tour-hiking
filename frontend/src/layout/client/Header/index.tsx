import { SlBasket } from "react-icons/sl";
import logoImage from "../../../../public/assets/images/logo-hiking-1.png";
import logoMobile from "../../../../public/assets/images/logo-hiking-mobile-1.png";
import { RxHamburgerMenu } from "react-icons/rx";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { FaAngleDown } from "react-icons/fa";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPagesOpen, setIsPagesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSubMenuOpen, setIsMobileSubMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Click xaricinə tıklananda bağlanması üçün
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const menu = document.getElementById("pages-menu");
      if (menu && !menu.contains(event.target as Node)) {
        setIsPagesOpen(false);
      }
    };
    if (isPagesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isPagesOpen]);
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  }, [isMobileMenuOpen]);
  return (
    <div>
      <div
        className={`overflow:hidden lg:mt-10 mt-3 p-6 flex sticky top-0 right-0 w-full items-end lg:justify-center justify-between z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md py-7" : "bg-transparent"
        }`}
      >
        <ul className="items-end gap-10 hidden lg:flex">
          <li>
            <Link
              to="/"
              className="text-gray-500 font-bold text-sm uppercase tracking-widest"
            >
              home
            </Link>
          </li>
          <li>
            <Link
              to="tourlist"
              className="text-gray-500 font-bold text-sm uppercase tracking-widest"
            >
              tour list
            </Link>
          </li>
          <li>
            <Link
              to="toursearch"
              className="text-gray-500 font-bold text-sm uppercase tracking-widest"
            >
              tour search
            </Link>
          </li>
          <li>
            <img
              src={logoImage}
              alt="Logo"
              className={`lg:flex hidden mx-5 mb-2 ${
                isScrolled ? "w-32" : "w-43"
              }`}
            />
          </li>
          <li>
            <Link
              to="destinations"
              className="text-gray-500 font-bold text-sm uppercase tracking-widest"
            >
              destinations
            </Link>
          </li>
          <li className="relative" id="pages-menu">
            <button
              type="button"
              onClick={() => setIsPagesOpen((prev) => !prev)}
              className="text-gray-500 cursor-pointer font-bold text-sm uppercase tracking-widest focus:outline-none"
            >
              pages
            </button>
            <ul
              className={`absolute mt-6 bg-[#303030] py-3 px-4 w-44 transition-all duration-300 ease-in-out flex flex-col z-50
              ${
                isPagesOpen
                  ? "opacity-100 translate-y-0 visible"
                  : "opacity-0 translate-y-2 invisible"
              }`}
            >
              <li>
                <Link
                  to="contact"
                  className="text-white capitalize block w-full"
                  onClick={() => setIsPagesOpen(false)}
                >
                  contact
                </Link>
              </li>
              <li>
                <Link
                  to="portfolio"
                  className="text-white capitalize block w-full"
                  onClick={() => setIsPagesOpen(false)}
                >
                  portfolio
                </Link>
              </li>
              <li>
                <Link
                  to="gallery"
                  className="text-white capitalize block w-full"
                  onClick={() => setIsPagesOpen(false)}
                >
                  gallery
                </Link>
              </li>
              <li>
                <Link
                  to="services"
                  className="text-white capitalize block w-full"
                  onClick={() => setIsPagesOpen(false)}
                >
                  services
                </Link>
              </li>
              <li>
                <Link
                  to="team"
                  className="text-white capitalize block w-full"
                  onClick={() => setIsPagesOpen(false)}
                >
                  team
                </Link>
              </li>
              <li>
                <Link
                  to="about"
                  className="text-white capitalize block w-full"
                  onClick={() => setIsPagesOpen(false)}
                >
                  about
                </Link>
              </li>
            </ul>
          </li>
          <li>
            <Link
              to="blog"
              className="text-gray-500 font-bold text-sm uppercase tracking-widest"
            >
              blog
            </Link>
          </li>
        </ul>
        <div className="lg:hidden">
          <img src={logoMobile} alt="" className="w-45" />
        </div>
        <div className="flex items-end gap-5 static right-0 lg:absolute lg:right-32">
          <div className="relative">
            <SlBasket className="text-2xl text-amber-400 font-black text-center" />
            <span className="bg-[#E2E2E2] rounded-full px-1.5 absolute -top-2 -right-2 text-[12px]">
              0
            </span>
          </div>
          <button
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <RxHamburgerMenu className="text-2xl text-amber-400 flex font-black" />
          </button>
        </div>
      </div>
      <div
        className={`sub-nav-menu bg-[#202020] h-screen w-full fixed top-0 transition-all duration-300 ${
          isMobileMenuOpen ? "left-0" : "-left-full"
        } z-50 flex lg:hidden flex-col gap-12 py-6 px-6`}
      >
        <button
          className="w-full flex items-center justify-end"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <IoMdCloseCircleOutline className="text-[#ada7a7] text-4xl" />
        </button>
        <ul className="flex flex-col items-start justify-start h-[90%] overflow-y-scroll">
          <li className="border-y w-full py-4 border-[#ebdddd]">
            <a href="#" className="text-[#ebdddd] capitalize text-xl">
              home
            </a>
          </li>
          <li className="border-b w-full py-4 border-[#ebdddd]">
            <a href="#" className="text-[#ebdddd] capitalize text-xl">
              tour list
            </a>
          </li>
          <li className="border-b w-full py-4 border-[#ebdddd]">
            <a href="#" className="text-[#ebdddd] capitalize text-xl">
              tour search
            </a>
          </li>
          <li className="border-b w-full py-4 border-[#ebdddd]">
            <a href="#" className="text-[#ebdddd] capitalize text-xl">
              destinations
            </a>
          </li>
          <li className="border-b w-full py-4 border-[#ebdddd]">
            <div
              className="flex items-center justify-between w-full cursor-pointer"
              onClick={() => setIsMobileSubMenuOpen((prev) => !prev)}
            >
              <span className="text-[#ebdddd] capitalize text-xl">pages</span>
              <FaAngleDown className="text-2xl text-[#aea9a9]" />
            </div>
            <ul
              className={`transition-all duration-300 ease-in-out overflow-hidden
                ${
                  isMobileSubMenuOpen
                    ? "max-h-96 opacity-100 visible mt-4"
                    : "h-0 opacity-0 invisible"
                }`}
            >
              <li className="py-4 border-t border-[#ebdddd]">
                <a href="#" className="text-[#ebdddd] capitalize text-xl">
                  contact
                </a>
              </li>
              <li className="py-4 border-t border-[#ebdddd]">
                <a href="#" className="text-[#ebdddd] capitalize text-xl">
                  portfolio
                </a>
              </li>
              <li className="py-4 border-t border-[#ebdddd]">
                <a href="#" className="text-[#ebdddd] capitalize text-xl">
                  gallery
                </a>
              </li>
              <li className="py-4 border-t border-[#ebdddd]">
                <a href="#" className="text-[#ebdddd] capitalize text-xl">
                  services
                </a>
              </li>
              <li className="py-4 border-t border-[#ebdddd]">
                <a href="#" className="text-[#ebdddd] capitalize text-xl">
                  team
                </a>
              </li>
              <li className="pt-4 border-t border-[#ebdddd]">
                <a href="#" className="text-[#ebdddd] capitalize text-xl">
                  about
                </a>
              </li>
            </ul>
          </li>
          <li className="border-b w-full py-4 border-[#ebdddd]">
            <a href="#" className="text-[#ebdddd] capitalize text-xl">
              blog
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};
export default Header;
