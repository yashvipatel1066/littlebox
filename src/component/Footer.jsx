import visa from "../assets/visa.png";
import rupay from "../assets/rupay.png";
import paytm from "../assets/paytm.png";
import mastercard from "../assets/mastercard.png";
import americancard from "../assets/americancard.png";
import { FaFacebook, FaInstagramSquare, FaYoutube, FaSnapchatSquare } from "react-icons/fa";

export const Footer = () => {
  return (
    <div className="bg-[#2b2b2b] text-white flex flex-col">
      {/* ---- MAIN FOOTER CONTENT ---- */}
      <div className="flex flex-row lg:flex-row md:flex-row justify-around sm:justify-around  md:justify-between  md:items-start border-b border-gray-500 p-6 md:px-16 md:py-10 gap-10">

        {/* Left Section - Logo & Social Icons */}
        <div className=" hidden lg:flex flex-col items-center md:items-start gap-4">
          <img
            src="https://cdn.shopify.com/s/files/1/0604/6957/5837/files/littleboxlogo.png?v=1753083720"
            alt="logo"
            className="w-40 h-auto"
          />
          <div className="flex flex-row gap-4">
            <FaFacebook className="w-6 h-6 cursor-pointer hover:text-[#FDAF44]" />
            <FaYoutube className="w-6 h-6 cursor-pointer hover:text-[#FDAF44]" />
            <FaInstagramSquare className="w-6 h-6 cursor-pointer hover:text-[#FDAF44]" />
            <FaSnapchatSquare className="w-6 h-6 cursor-pointer hover:text-[#FDAF44]" />
          </div>
        </div>

        {/* Center Section - Shop */}
        <div className="flex flex-col text-left md:text-left gap-3">
          <h2 className="text-[#FDAF44] font-semibold border-b border-[#FDAF44] w-fit pb-1">Shop</h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-10">
            <ul className="flex flex-col gap-2">
              <li className="hover:text-[#FDAF44] cursor-pointer">New Arrivals</li>
              <li className="hover:text-[#FDAF44] cursor-pointer">Tops</li>
              <li className="hover:text-[#FDAF44] cursor-pointer">Flats & Flatforms</li>
              <li className="hover:text-[#FDAF44] cursor-pointer">T-Shirts</li>
              <li className="hover:text-[#FDAF44] cursor-pointer">Trousers</li>
            </ul>
            <ul className="flex flex-col gap-2">
              <li className="hover:text-[#FDAF44] cursor-pointer">Oxfords & Boots</li>
              <li className="hover:text-[#FDAF44] cursor-pointer">Heels & Platforms</li>
              <li className="hover:text-[#FDAF44] cursor-pointer">Matching Sets</li>
              <li className="hover:text-[#FDAF44] cursor-pointer">Best Selling</li>
            </ul>
          </div>
        </div>

        {/* Right Section - Support */}
        <div className="flex flex-col text-left md:text-left gap-3">
          <h2 className="text-[#FDAF44] font-semibold border-b border-[#FDAF44] w-fit pb-1">Support</h2>
          <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-2 gap-x-10">
            <ul className="flex flex-col gap-2">
              <li className="hover:text-[#FDAF44] cursor-pointer">Return & Exchange</li>
              <li className="hover:text-[#FDAF44] cursor-pointer">Return & Exchange Policy</li>
              <li className="hover:text-[#FDAF44] cursor-pointer">Privacy Policy</li>
              <li className="hover:text-[#FDAF44] cursor-pointer">FAQ</li>
            </ul>
            <ul className="flex flex-col gap-2">
              <li className="hover:text-[#FDAF44] cursor-pointer">Support</li>
              <li className="hover:text-[#FDAF44] cursor-pointer">Shipping</li>
              <li className="hover:text-[#FDAF44] cursor-pointer">Terms of Service</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ---- BOTTOM PAYMENT & COPYRIGHT ---- */}
      <div className="flex flex-col lg:flex-row lg:justify-between items-left justify-left py-5 px-10 gap-4 mb-10 ">
        <div className="flex flex-row flex-wrap justify-left lg:justify-left gap-2">
          {[visa, mastercard, americancard, paytm, rupay].map((card, index) => (
            <div key={index} className="bg-white rounded-lg w-12 h-8 flex justify-center items-center p-1">
              <img src={card} alt="payment" className="object-contain h-full" />
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-300 text-left lg:text-right">
          © 2025 Good Tribe Private Limited. All rights Reserved.
        </p>

        <div className=" flex lg:hidden flex-col items-start md:items-start gap-4">
          <img
            src="https://cdn.shopify.com/s/files/1/0604/6957/5837/files/littleboxlogo.png?v=1753083720"
            alt="logo"
            className="w-40 h-auto"
          />
          <div className="flex flex-row gap-4">
            <FaFacebook className="w-6 h-6 cursor-pointer hover:text-[#FDAF44]" />
            <FaYoutube className="w-6 h-6 cursor-pointer hover:text-[#FDAF44]" />
            <FaInstagramSquare className="w-6 h-6 cursor-pointer hover:text-[#FDAF44]" />
            <FaSnapchatSquare className="w-6 h-6 cursor-pointer hover:text-[#FDAF44]" />
          </div>
        </div>
      </div>
    </div>
  );
};
