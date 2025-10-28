import { FiUser, FiSearch } from "react-icons/fi";
import { BsCart3 } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import { MdOutlineMenu } from "react-icons/md";
import { useState } from "react";
import { Search } from "./Search";
import { Login } from "./Login";
import { Cart } from "./Cart";
import { Like } from "./Like";

export const Header = () => {
  const [openmenu, setOpenMenu] = useState(false);
  const [openSearchmenu, setOpenSearchMenu] = useState(false);
  const [openLogin, setLogin] = useState(false);
  const [openCart, setCart] = useState(false);
  const [openLike , setLikeMenu] = useState(false);

  return (
    <>
      {/* 🔹 Header */}
      <div className="bg-[#f7f1f0] flex relative text-[#171717] md:px-[40px] p-4 justify-between items-center">
        {/* Mobile buttons */}
        <div className="flex flex-row gap-2 md:hidden">
          <MdOutlineMenu
            className="w-[24px] h-[24px] cursor-pointer"
            onClick={() => setOpenMenu(true)}
          />
          <FiSearch
            className="w-[24px] h-[24px] cursor-pointer"
            onClick={() => setOpenSearchMenu(true)}
          />
        </div>

        {/* Logo */}
        <div className="w-[130px] h-[33px]">
          <img
            src="https://littleboxindia.com/cdn/shop/files/provicali_new_logo_2_1_260x.png?v=1661172939"
            alt="logo"
            className="w-[130px] h-[33px]"
          />
        </div>

        {/* Right side icons */}
        <div className="flex flex-row gap-2 items-center">
          <div className="cursor-pointer">
            <FiUser
              className="w-[24px] h-[24px]"
              onClick={() => setLogin(true)}
            />
          </div>
          <div className="flex flex-row gap-2">
            <span
              className="hidden text-[12px] mt-1 cursor-pointer md:flex"
              onClick={() => setOpenSearchMenu(true)}
            >
              Search
            </span>
            <FiSearch
              className="hidden w-[24px] h-[24px] cursor-pointer md:flex"
              onClick={() => setOpenSearchMenu(true)}
            />
          </div>
          <div className="flex flex-row gap-2">
            <span className="hidden text-[12px] mt-1 cursor-pointer md:flex" onClick={() => setCart(true)}>
              Cart
            </span>
            <BsCart3 className="w-[24px] h-[24px] cursor-pointer" onClick={() => setCart(true)} />
          </div>
          <div className="flex flex-row gap-2">
            <span className="hidden text-[12px] mt-1 cursor-pointer md:flex" onClick={() => setLikeMenu(true)}>
              Wishlist
            </span>
            <FaRegHeart className="w-[24px] h-[24px] cursor-pointer" onClick={() => setLikeMenu(true)}/>
          </div>
        </div>
      </div>

      {/* 🔹 Sidebar (Menu) */}
      <div
        className={`fixed top-0 left-0 h-full pb-10 w-[80%] bg-[#313132] text-[#FFFFFF] shadow-lg transform transition-transform duration-300 z-50 ${openmenu ? "translate-x-0" : "-translate-x-full"
          } overflow-y-auto`}
      >
        <div className="p-4 border-b border-white flex justify-end">
          <button
            onClick={() => setOpenMenu(false)}
            className="text-white hover:text-gray-200 text-4xl leading-none cursor-pointer"
          >
            &times;
          </button>
        </div>
        <ul className="p-4 space-y-4 cursor-pointer text-xl text-[#FFFFFF]">
          <li>Track Your Order</li>
          <li>Home</li>
          <li>Combos</li>
          <li>Pick A Mood</li>
          <li>New Arrivals</li>
          <li>Clothing</li>
          <li>Footwear</li>
          <li>Men's New</li>
          <li>Plus-Curve</li>
          <li>Shop By Videos</li>
          <li>Get the Celeb look</li>
          <li>Next Day Dispatch</li>
          <li>Influencer Program</li>
          <li>Exchanges</li>
          <li>Support</li>
        </ul>
      </div>

      {/* Overlay for Sidebar/Search/Login */}
      {(openmenu || openSearchmenu || openLogin) && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-40"
          onClick={() => {
            setOpenMenu(false);
            setOpenSearchMenu(false);
            setLogin(false);
          }}
        ></div>
      )}

      {/* 🔹 Search Panel */}
      <div
        className={`fixed top-0 left-0 h-full w-full bg-[#FFFFFF] text-[#313132] shadow-lg transform transition-transform duration-300 z-50 ${openSearchmenu ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="p-4 flex justify-end">
          <button
            onClick={() => setOpenSearchMenu(false)}
            className="text-[#313132] text-4xl leading-none cursor-pointer"
          >
            &times;
          </button>
        </div>
        <div className="h-screen overflow-y-auto pb-20">
          <Search />
        </div>
      </div>

      {/* 🔹 Login Panel */}
      <div
        className={`fixed top-0 left-0 h-full w-full bg-transparent text-[#313132] shadow-lg transform transition-transform duration-300 z-50 ${openLogin ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="p-4 flex justify-end">
          <button
            onClick={() => setLogin(false)}
            className="text-[#FFFFFF] text-4xl leading-none cursor-pointer"
          >
            &times;
          </button>
        </div>

        <Login />

      </div>

      {/* cart panel */}
      <div
        className={`fixed top-0 right-0 h-full w-[25%] bg-white text-[#313132] shadow-lg transform transition-transform duration-300 z-50 ${openCart ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="p-4 flex items-center text-center justify-between border-b-2 border-gray-300" >
          <h1 className="text-black font-bold text-xl ">Shopping Cart</h1>
          <button
            onClick={() => setCart(false)}
            className="text-black text-4xl leading-none cursor-pointer"
          >
            &times;
          </button>
        </div>

        <Cart />
      </div>

        {/* like panel */}
        <div
        className={`fixed top-0 right-0 w-[100%]  md:w-[80%] lg:w-[80%]  absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] bg-white text-[#313132] shadow-lg transform transition-transform duration-300 z-50 ${openLike ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="py-2 px-4 bg-[#333333] text-white flex items-center text-center justify-end border-b-2 border-gray-300" >
          <h1 className="text-white font-bold text-xl ">Login</h1>
          <button
            onClick={() => setLikeMenu(false)}
            className="text-white text-4xl leading-none cursor-pointer hover:bg-[#8c2939] hover:text-white py-1 px-2"
          >
            &times;
          </button>
        </div>

        <Like/>
      </div>
    </>
  );
};
