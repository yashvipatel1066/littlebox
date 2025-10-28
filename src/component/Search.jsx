import { FiSearch } from "react-icons/fi";
import React from "react";

export const Search = () => {
    const products = [
        {
            id: 1,
            img: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/Collar_Striped_Long_Sleeve_Shirt.jpg?v=1742282553",
            Hoverimg: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/Collar_Striped_Long_Sleeve_Shirt_1.png?v=1751957657",
            name: "Collar Striped Long Sleeve Shirt",
            price: "699",
            checked: "998",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 2,
            img: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/V-neck_Solid_Button_Vest_Mid_Rise_Pocket_Wide_Leg_Trousers_In_Black.jpg?v=1742037682",
            Hoverimg: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/V-neck_Solid_Button_Vest_Mid_Rise_Pocket_Wide_Leg_Trousers_In_Black.png?v=1754392059",
            name: "V-Neck Solid Button Vest & Mid Rise Pocket Wide Leg Trousers In Black",
            price: "1349",
            checked: "2098",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 3,
            img: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/b65cc79028d9bea274caf0f1f84236e8.webp?v=1750671396",
            Hoverimg: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/Contrast_Collar_V-Neck_Knit_Fitted_Top_in_Navy_Blue_96502dd5-a378-4b3f-9e83-c8a07d5233e2.png?v=1757681125",
            name: "Contrast Collar V-Neck Knit Fitted Top In Navy Blue",
            price: "599",
            checked: "998",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 4,
            img: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/DR1680_1_1.jpg?v=1745304003",
            Hoverimg: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/Square_Neck_Floral_Corset_Lace_Up_Midi_Dress_d395262f-9b62-45fe-831a-871bf24eaba4.png?v=1757680128",
            name: "Square Neck Floral Corset Lace Up Midi Dress",
            price: "999",
            checked: "2298",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 5,
            img: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/V_Neck_Top_Wrap_Front_With_Lantern_Sleeve_in_Cherry_Red.jpg?v=1742284071",
            Hoverimg: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/V_Neck_Wrap_Front_With_Lantern_Sleeve_Top_in_Cherry_Red.png?v=1757680277",
            name: "V Neck Wrap Front With Lantern Sleeve Top In Cherry Red",
            price: "499",
            checked: "998",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 6,
            img: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/Burgundy_V-Neck_Fishtail_Midi_Dress.webp?v=1755516153",
            Hoverimg: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/Burgundy_V-Neck_Fishtail_Midi_Dress_1.png?v=1755516173",
            name: "Burgundy V-Neck Fishtail Midi Dress",
            price: "949",
            checked: "2999",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 7,
            img: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/Solid_Ruched_Sleeveless_Ribbed_Knit_Dress_In_Cherry_Red.jpg?v=1741078654",
            Hoverimg: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/Solid_Ruched_Sleeveless_Ribbed_Knit_Dress_In_Cherry_Red_2.png?v=1757680438",
            name: "Solid Ruched Sleeveless Ribbed Knit Dress In Cherry Red",
            price: "999",
            checked: "1498",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 8,
            img: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/Light_Blue_Asymmetrical_Ruched_Side_Tie_Sleeveless_Top_1_TP3002.webp?v=1757681402",
            Hoverimg: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/Light_Blue_Asymmetrical_Ruched_Side_Tie_Sleeveless_Top.png?v=1757681404",
            name: "Light Blue Asymmetrical Ruched Side Tie Sleeveless Top",
            price: "499",
            checked: "1499",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 9,
            img: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/Scoop_Neckline_Solid_Bowknot_Backless_Burgundy_Bodycon_Dress.webp?v=1743425286",
            Hoverimg: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/Scoop_Neck_Backless_Bodycon_Dress_in_Burgundy_2.png?v=1757680707",
            name: "Scoop Neck Backless Bodycon Dress In Burgundy",
            price: "999",
            checked: "1498",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 10,
            img: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/Cap_Sleeve_Fit_Flare_A-Line_Midi_Dress_in_Vanilla_1_DR3110.webp?v=1757682199",
            Hoverimg: "https://cdn.shopify.com/s/files/1/0604/6957/5837/files/Cap_Sleeve_Fit_Flare_A-Line_Midi_Dress_in_Vanilla_2_DR3110.webp?v=1757682200",
            name: "Cap Sleeve Fit & Flare A-Line Midi Dress in Vanilla",
            price: "899",
            checked: "2999",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
    ];

    return (
        <div className="flex flex-col gap-4 justify-center items-center mb-10 bg-white">
            {/* Search Bar */}
            <div className="flex flex-row gap-4 items-center">
                <div className="flex items-center bg-[#f0f0f0] rounded-md overflow-hidden px-5 py-3 w-80 md:w-[700px]">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="flex-grow bg-transparent outline-none text-gray-700 placeholder-[#171717]"
                    />
                    <FiSearch className="text-[#171717] w-5 h-5 cursor-pointer" />
                </div>
            </div>

            {/* Heading */}
            <h1 className="text-center text-[#171717] text-2xl font-bold mt-6">
                RECOMMENDED FOR YOU
            </h1>

            {/* Scrollable Cards */}
            <div className="flex gap-6 overflow-x-auto px-6 py-4 w-full max-w-[1000px] scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
                {products.map((item) => (
                    <div
                        key={item.id}
                        className="min-w-[327px] h-auto bg-[#FFFFFF] flex flex-col gap-4"
                    >
                        {/* Hover Image */}
                        <div className="relative w-full cursor-pointer">
                            <img
                                src={item.img}
                                alt={item.name}
                                className="w-full h-auto object-cover transition duration-300 ease-in-out hover:opacity-0"
                            />
                            <img
                                src={item.Hoverimg}
                                alt={item.name}
                                className="absolute top-0 left-0 w-full h-auto object-cover opacity-0 transition duration-300 ease-in-out hover:opacity-100"
                            />
                        </div>

                        {/* Name */}
                        <h3 className="text-[#171717] text-md text-left">{item.name}</h3>

                        {/* Price + Checked */}
                        <div className="flex items-left justify-left gap-2">
                            <span className="text-gray-800 font-medium">RS.{item.price}.00</span>
                            <span className="text-gray-400 text-sm line-through ">
                                RS.{item.checked}.00
                            </span>
                        </div>

                        {/* Size + Add to Cart */}
                        <div className="flex items-center gap-2 mt-2">
                            <select className="flex-1 border border-gray-300 rounded-md px-2 py-2 text-sm cursor-pointer">
                                <option>XS</option>
                                {item.sizes.map((size) => (
                                    <option key={size}>{size}</option>
                                ))}
                            </select>
                            <button className="bg-[#171717] text-white px-4 py-2 rounded-md hover:bg-[#333] transition cursor-pointer">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
