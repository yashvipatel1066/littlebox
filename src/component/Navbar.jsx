import { Link } from "react-router-dom";
import curve from "../assets/curve.webp";
import Dresse from "../assets/Dresse.webp";
import Hoodies from "../assets/Hoodies.webp";
import Hotedeals from "../assets/Hotedeals.webp";
import Men from "../assets/Men.webp";
import New from "../assets/New.webp";
import Sets from "../assets/Sets.webp";
import Tops from "../assets/Tops.webp";
import Trouser from "../assets/Trouser.webp";
import you from "../assets/you.webp";

export const Navbar = () => {
    const Products = [
        { id: "1", img: you, title: "FOR YOU" },
        { id: "2", img: New, title: "NEW" },
        { id: "3", img: Dresse, title: "DRESSES" },
        { id: "4", img: Hotedeals, title: "HOT DEAL" },
        { id: "5", img: Tops, title: "TOPS" },
        { id: "6", img: "https://littleboxindia.com/cdn/shop/files/1731663781-73d4ffa8958225fa.jpg?crop=center&height=60&v=1731663788&width=60", title: "TOP PICKS" },
        { id: "7", img: Sets, title: "SETS" },
        { id: "8", img: Trouser, title: "TROUSERS" },
        { id: "9", img: curve, title: "CURVE" },
        { id: "10", img: Men, title: "MEN" },
        { id: "11", img: Hoodies, title: "HOODIES" },
    ];

    const pickAMoodItems = [
        { name: "Feeling Cozy", path: "/cozy" },
        { name: "Feeling Free", path: "/feeling-free" },
        { name: "Feeling Cute", path: "/feeling-cute" },
        { name: "Feeling Edgy", path: "/feeling-edgy" },
        { name: "Feeling Sexy", path: "/feeling-sexy" },
        { name: "Feeling Minimalist", path: "/feeling-minimalist" },
        { name: "Feeling Elegant", path: "/feeling-elegant" },
        { name: "Feeling K-Pop", path: "/feeling-kpop" },
    ];

    const Drops = ["Get The Celeb Look", "Green Runway"];

    const All = [
        "PC Tops",
        "PC Trousers",
        "PC Skirts",
        "PC Dress",
        "PC Sets"
    ]

    return (
        <>
            {/* Small screen horizontal scroll */}
            <div
                className="bg-white flex md:hidden flex-row items-center gap-2 px-2 py-2 
        overflow-x-auto w-full h-auto
        [scrollbar-width:none] [-ms-overflow-style:none] 
        [&::-webkit-scrollbar]:hidden"
            >
                {Products.map((item) => (
                    <div
                        key={item.id}
                        className="flex flex-col items-center text-center gap-2 min-w-[70px]"
                    >
                        <div className="w-[60px] h-[60px] rounded-full overflow-hidden flex items-center justify-center bg-white shadow-sm">
                            <img
                                src={item.img}
                                alt={item.title}
                                className="w-full h-full object-cover cursor-pointer"
                            />
                        </div>
                        <h1 className="text-sm text-black whitespace-nowrap cursor-pointer">
                            {item.title}
                        </h1>
                    </div>
                ))} 
            </div>

            {/* Large screen navbar */}
            <div className="hidden md:flex md:bg-[#313132] md:text-white md:py-5 md:px-4 md:items-center md:justify-center w-full">
                <ul className="flex flex-wrap justify-center gap-10 text-sm cursor-pointer w-full">
                    {/* Pick A Mood with hover dropdown */}
                    <li className="relative group">
                        {/* Button */}
                        <button
                            className="cursor-pointer relative text-white pb-2 transition-all duration-300
                            after:content-[''] after:absolute after:left-0 after:bottom-0
                            after:w-0 after:h-[2px] after:bg-[#c16d52] after:transition-all after:duration-300
                            hover:text-[#c16d52] hover:after:w-full hover:after:opacity-100"
                        >Pick A Mood</button>

                        {/* Dropdown */}
                        <div className="hidden group-hover:flex absolute left-0 top-full md:w-[800px] lg:w-[1000px] bg-[#353531] text-white shadow-lg z-50">
                            <div className="container mx-auto p-4 md:p-10 flex flex-col md:flex-row gap-6">

                                {/* Column 1 */}
                                <div className="flex-1 flex flex-col gap-2">
                                    <span className="text-gray-300 font-semibold">Pick A Mood</span>
                                    <ul className="flex flex-col gap-1">
                                        {pickAMoodItems.map((item, index) => (
                                            <li key={index}>
                                                <Link
                                                    to={item.path}
                                                    className="block px-2 py-1 hover:bg-gray-700 cursor-pointer text-xs rounded"
                                                >
                                                    {item.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Column 2 */}
                                <div className="flex-1 flex flex-col gap-2">
                                    <span className="text-gray-300 font-semibold">New Drops</span>
                                    <ul className="flex flex-col gap-1">
                                        {Drops.map((item, index) => (
                                            <li
                                                key={index}
                                                className="px-2 py-1 hover:bg-gray-700 cursor-pointer text-xs rounded"
                                            >
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Column 3: Images */}
                                <div className="flex md:flex-row lg:flex-row gap-4 flex-wrap">
                                    <div className="flex flex-col gap-2">
                                        <img
                                            src="https://littleboxindia.com/cdn/shop/files/get_look_460x.jpg?v=1726224301"
                                            alt="Get The Celeb Look"
                                            className="w-full md:w-60 h-auto object-cover rounded"
                                        />
                                        <p className="text-xs">Get The Celeb Look</p>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <img
                                            src="https://littleboxindia.com/cdn/shop/files/feeling_green_mobile_banner_460x.jpg?v=1726137759"
                                            alt="Green Runway"
                                            className="w-full md:w-60 h-auto object-cover rounded"
                                        />
                                        <p className="text-xs">Green Runway</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </li>

                    {/* Pick A Mood with hover dropdown */}
                    <li className="relative group">
                        {/* Button */}
                        <button
                            className="cursor-pointer relative text-white pb-2 transition-all duration-300
                            after:content-[''] after:absolute after:left-0 after:bottom-0
                            after:w-0 after:h-[2px] after:bg-[#c16d52] after:transition-all after:duration-300
                            hover:text-[#c16d52] hover:after:w-full hover:after:opacity-100"
                        >Men's</button>

                        {/* Dropdown */}
                        <div className="hidden group-hover:flex absolute left-0 top-full md:w-[150px] p-6 lg:w-[170px] bg-[#353531] text-white shadow-lg z-50">
                            <ul className="flex flex-col gap-3 ">
                                <li className="text-xs">Men's New Arrivals</li>
                                <li className="text-xs">Clothing</li>
                            </ul>
                        </div>
                    </li>


                    <li className="relative group">
                        {/* Button */}
                        <button
                            className="cursor-pointer relative text-white pb-2 transition-all duration-300
                            after:content-[''] after:absolute after:left-0 after:bottom-0
                            after:w-0 after:h-[2px] after:bg-[#c16d52] after:transition-all after:duration-300
                            hover:text-[#c16d52] hover:after:w-full hover:after:opacity-100"
                        >Clothing</button>

                        {/* Dropdown */}
                        <div className="hidden group-hover:flex absolute left-0 top-full md:w-[500px] lg:w-[800px] bg-[#353531] text-white shadow-lg z-50">
                            <div className="w-full p-6 md:p-8 flex flex-col gap-6">

                                {/* Row 1: Category Bar */}
                                <div className="flex flex-wrap justify-between text-sm font-medium border-b border-gray-600 pb-3">
                                    <span className="text-white">All Clothing</span>
                                    <span className="text-white">Skirts</span>
                                    <span className="text-white">T-Shirts</span>
                                    <span className="text-white">Hoodies & Sets</span>
                                    <span className="text-white">Winter Wear</span>
                                </div>

                                {/* Row 2: Multi-column Section */}
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-xs">

                                    {/* DRESSES */}
                                    <ul className="flex flex-col gap-2">
                                        <li className="text-gray-400 font-semibold mb-1">DRESSES</li>
                                        <li>All Dresses</li>
                                        <li>Cocktail Dresses</li>
                                        <li>Bodycon Dresses</li>
                                        <li>Midi Dresses</li>
                                        <li>Velvet Dresses</li>
                                        <li>Maxi Dresses</li>
                                        <li>Mini Dresses</li>
                                        <li>Floral Dresses</li>
                                        <li>Backless Dresses</li>
                                    </ul>

                                    {/* TOPS */}
                                    <ul className="flex flex-col gap-2">
                                        <li className="text-gray-400 font-semibold mb-1">TOPS</li>
                                        <li>All Tops</li>
                                        <li>Crop Tops</li>
                                        <li>Tank Tops</li>
                                        <li>Corset Tops</li>
                                        <li>Floral Tops</li>
                                        <li>Halter Neck Tops</li>
                                        <li>Sleeveless Tops</li>
                                        <li>Off-Shoulder Tops</li>
                                        <li>Full Sleeve Tops</li>
                                    </ul>

                                    {/* TROUSERS */}
                                    <ul className="flex flex-col gap-2">
                                        <li className="text-gray-400 font-semibold mb-1">TROUSERS</li>
                                        <li>All Trousers</li>
                                        <li>Cargo Pants</li>
                                        <li>Baggy Pants</li>
                                        <li>Korean Pants</li>
                                        <li>Wide Leg Pants</li>
                                    </ul>

                                    {/* COORDS */}
                                    <ul className="flex flex-col gap-2">
                                        <li className="text-gray-400 font-semibold mb-1">COORDS</li>
                                        <li>All Coords</li>
                                        <li>Top & Trouser Coords</li>
                                        <li>Top & Skirt Coords</li>
                                        <li>Blazer & Skirt Coords</li>
                                    </ul>

                                    {/* COMBOS */}
                                    <ul className="flex flex-col gap-2 pl-12">
                                        <li className="text-gray-400 font-semibold mb-1">COMBOS</li>
                                        <li>All Combos</li>
                                        <li>Top Combos</li>
                                        <li>Trouser Combos</li>
                                    </ul>
                                </div>

                                {/* Row 3: Bottom Two Columns */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-xs">
                                    <div>
                                        <p className="text-gray-400 font-semibold mb-1">INTIMATES</p>
                                        <p className="text-white">Lingerie</p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 font-semibold mb-1">JUMPSUITS</p>
                                        <p className="text-white">All Jumpsuits</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </li>

                    <li className="relative group">
                        {/* Button */}
                        <button
                            className="cursor-pointer relative text-white pb-2 transition-all duration-300
                            after:content-[''] after:absolute after:left-0 after:bottom-0
                            after:w-0 after:h-[2px] after:bg-[#c16d52] after:transition-all after:duration-300
                            hover:text-[#c16d52] hover:after:w-full hover:after:opacity-100"
                        >Footwear</button>

                        {/* Dropdown */}
                        <div className="hidden group-hover:flex absolute left-0 top-full md:w-[150px] p-6 lg:w-[170px] bg-[#353531] text-white shadow-lg z-50">
                            <ul className="flex flex-col gap-3 text-xs">
                                <li>New Arrivals</li>
                                <li>Oxfords & Boots</li>
                                <li>Flat & Flatforms</li>
                                <li>Heels & Platforms</li>
                                <li>All Footwear</li>
                            </ul>
                        </div>
                    </li>

                    <li className="relative group">
                        {/* Button */}
                        <button
                            className="cursor-pointer relative text-white pb-2 transition-all duration-300
                            after:content-[''] after:absolute after:left-0 after:bottom-0
                            after:w-0 after:h-[2px] after:bg-[#c16d52] after:transition-all after:duration-300
                            hover:text-[#c16d52] hover:after:w-full hover:after:opacity-100"
                        >Plus-Curve</button>

                        {/* Dropdown */}
                        <div className="hidden group-hover:flex absolute left-0 top-full md:w-[400px] lg:w-[900px] bg-[#353531] text-white shadow-lg z-50">
                            <div className="container mx-auto p-4 md:p-10 flex flex-col md:flex-col lg:flex-row gap-6">

                                {/* Column 1 */}
                                <div className="flex-1 flex flex-col gap-2">
                                    <span className="text-gray-300 font-semibold">New Arrivals</span>
                                </div>

                                {/* Column 2 */}
                                <div className="flex-1 flex flex-col gap-2">
                                    <span className="text-gray-300 font-semibold">All</span>
                                    <ul className="flex flex-col gap-1 text-xs">
                                        {All.map((item, index) => (
                                            <li
                                                key={index}
                                                className="px-2 py-1 hover:bg-gray-700 cursor-pointer text-xs rounded"
                                            >
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Column 3: Images */}
                                <div className="flex md:flex-col lg:flex-row gap-4 flex-wrap">
                                    <div className="flex flex-col gap-2">
                                        <img
                                            src="https://littleboxindia.com/cdn/shop/files/181edcd41c8d997d9617998cad9d8cd2_460x.jpg?v=1724508986"
                                            alt="Get The Celeb Look"
                                            className="w-full md:w-60 h-auto object-cover rounded"
                                        />
                                        <p className="text-xs">See All</p>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <img
                                            src="https://littleboxindia.com/cdn/shop/files/47978df549e7233fdcd49e927633d05f_460x.jpg?v=1741088117"
                                            alt="Green Runway"
                                            className="w-full md:w-60 h-auto object-cover rounded"
                                        />
                                        <p className="text-xs">See All</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </li>

                    <li className="cursor-pointer relative text-white pb-2 transition-all duration-300
                    after:content-[''] after:absolute after:left-0 after:bottom-0
                    after:w-0 after:h-[2px] after:bg-[#c16d52] after:transition-all after:duration-300
                    hover:text-[#c16d52] hover:after:w-full hover:after:opacity-100">
                        New Arrivals</li>

                    <li className="cursor-pointer relative text-white pb-2 transition-all duration-300
                    after:content-[''] after:absolute after:left-0 after:bottom-0
                    after:w-0 after:h-[2px] after:bg-[#c16d52] after:transition-all after:duration-300
                    hover:text-[#c16d52] hover:after:w-full hover:after:opacity-100">
                        Hot Deals</li>

                    <li className="cursor-pointer relative text-white pb-2 transition-all duration-300
                    after:content-[''] after:absolute after:left-0 after:bottom-0 
                    after:w-0 after:h-[2px] after:bg-[#c16d52] after:transition-all after:duration-300
                    hover:text-[#c16d52] hover:after:w-full hover:after:opacity-100">
                        Next Day Dispatch</li>

                    <li className="cursor-pointer relative text-white pb-2 transition-all duration-300
                    after:content-[''] after:absolute after:left-0 after:bottom-0
                    after:w-0 after:h-[2px] after:bg-[#c16d52] after:transition-all after:duration-300
                    hover:text-[#c16d52] hover:after:w-full hover:after:opacity-100">
                        Influencer Program</li>

                    <li className="cursor-pointer relative text-white pb-2 transition-all duration-300
                    after:content-[''] after:absolute after:left-0 after:bottom-0
                    after:w-0 after:h-[2px] after:bg-[#c16d52] after:transition-all after:duration-300
                    hover:text-[#c16d52] hover:after:w-full hover:after:opacity-100">
                        Support</li>

                    <li className="cursor-pointer relative text-white pb-2 transition-all duration-300
                    after:content-[''] after:absolute after:left-0 after:bottom-0
                    after:w-0 after:h-[2px] after:bg-[#c16d52] after:transition-all after:duration-300
                    hover:text-[#c16d52] hover:after:w-full hover:after:opacity-100">
                        Track Your Order</li>

                </ul>
            </div>
        </>
    );
};
