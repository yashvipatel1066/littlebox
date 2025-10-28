// Home.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import React, { useRef } from "react";
import fastdelivery from "../assets/fastdelivery.png";
import style from "../assets/style.png";
import fit from "../assets/fit.png";
import exchange from "../assets/exchange.png";

export const Home = () => {
    const clothes = [
        {
            id: 1,
            img: "https://littleboxindia.com/cdn/shop/files/Ruched_Side_Tie_A-Line_Midi_Dress_in_Burgundy_720x.webp?v=1757683006",
            Hoverimg: "https://littleboxindia.com/cdn/shop/files/Ruched_Side_Tie_A-Line_Midi_Dress_in_Burgundy_2_720x.webp?v=1757683007",
            name: "Ruched Side Tie A-Line Midi Dress in Burgundy",
            price: "1,249.00",
            checked: "2,999",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 2,
            img: "https://littleboxindia.com/cdn/shop/files/d6a983233ca13493b955779cbbac5cfc_720x.webp?v=1760334502",
            Hoverimg: "https://littleboxindia.com/cdn/shop/files/c103aacb874e4e3ab5f6edfe616c0bbb_720x.webp?v=1760334503",
            name: "Draped Neck Belted A-Line Sleeveless Midi Dress in Burgundy",
            price: " 1,299.00",
            checked: "2,999",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 3,
            img: "https://littleboxindia.com/cdn/shop/files/62bba6c6425613410f95738e2d6311a3_720x.webp?v=1753086270",
            Hoverimg: "https://littleboxindia.com/cdn/shop/files/14ee1d54bd6b33c99455be3d70aaf70f_720x.webp?v=1753086272",
            name: "Sleeveless Square Neck Tops Combo in White, Black and Vanilla",
            price: "1,199.00",
            checked: "1,799.00",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 4,
            img: "https://littleboxindia.com/cdn/shop/files/07e9e52c28a8d0573a26ae93e70780af_720x.jpg?v=1741078185",
            Hoverimg: "https://littleboxindia.com/cdn/shop/files/d010f923becc3f62c66515922e35c589_720x.jpg?v=1741078185",
            name: "Collar Solid Button Knotted Crop Blazer And High Rise Solid Pocket Straight Leg Trousers",
            price: "1,749.00",
            checked: "3,298.00",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 5,
            img: "https://littleboxindia.com/cdn/shop/files/ce19561ec7d0076a8491b22d0d995f87_720x.webp?v=1749474590",
            Hoverimg: "https://littleboxindia.com/cdn/shop/files/5de761cd29ceadc14ff63948fa9ad4cc_720x.webp?v=1749474591",
            name: "V Neck Wrap Front With Lantern Sleeve Top In Cherry Red",
            price: "499",
            checked: "998",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 6,
            img: "https://littleboxindia.com/cdn/shop/files/a7d4dba58a754d01ceb53c5c73e27054_720x.webp?v=1760335107",
            Hoverimg: "https://littleboxindia.com/cdn/shop/files/6e2692bb1d5e6ead05ea6494d7f8306e_720x.webp?v=1760335108",
            name: "High-Waist Wide-Leg Trousers in French Blue",
            price: "1,349.00",
            checked: " 1,999.00",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 7,
            img: "https://littleboxindia.com/cdn/shop/files/Cap_Sleeve_Fit_Flare_A-Line_Midi_Dress_in_Vanilla_1_DR3110_720x.webp?v=1757682199",
            Hoverimg: "https://littleboxindia.com/cdn/shop/files/Cap_Sleeve_Fit_Flare_A-Line_Midi_Dress_in_Vanilla_2_DR3110_720x.webp?v=1757682200",
            name: "Cap Sleeve Fit & Flare A-Line Midi Dress in Vanilla",
            price: " 899.00",
            checked: "2,999.00",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
        {
            id: 8,
            img: "https://littleboxindia.com/cdn/shop/products/Tie_Dye_Sheer_Mesh_Slit_Sleeveless_Maxi_Dress_720x.jpg?v=1744111705",
            Hoverimg: "https://littleboxindia.com/cdn/shop/files/Tie_Dye_Sheer_Mesh_Slit_Sleeveless_Maxi_Dress_e823fff5-43e6-4021-8779-729dddddcfab_720x.png?v=1757679786",
            name: "Tie Dye Sheer Mesh Slit Sleeveless Maxi Dress",
            price: "999.00",
            checked: " 2,598.00",
            sizes: ["XS", "S", "M", "L", "XL"],
        },
    ];

    // Example JSON data for products
    const products = [
        { id: 1, img: "https://littleboxindia.com/cdn/shop/files/ed32c6232972cdf7bb1681adcf4c3c60_720x.webp?v=1760335123", hoverImg: "https://littleboxindia.com/cdn/shop/files/2bea812c0a853bdaff85f4ec860b2c66_460x.webp?v=1760335121", name: "Two Tone Wrap Tie Full Sleeve Top in Navy & Apricot", price: "₹ 849.00 " },
        { id: 2, img: "https://littleboxindia.com/cdn/shop/files/49e0a0298f0bc3abe2bff920bdc2f375_460x.webp?v=1760335114", hoverImg: "https://littleboxindia.com/cdn/shop/files/e56b00b8cbc71556b326b0612fd2c511_720x.webp?v=1760335118", name: "Long Sleeve Button Top & Wide-Leg Trousers Matching Set in French Blue", price: "₹ 1,549.00" },
        { id: 3, img: "https://littleboxindia.com/cdn/shop/files/a7d4dba58a754d01ceb53c5c73e27054_460x.webp?v=1760335107", hoverImg: "https://littleboxindia.com/cdn/shop/files/6e2692bb1d5e6ead05ea6494d7f8306e_720x.webp?v=1760335108", name: "High-Waist Wide-Leg Trousers in French Blue", price: "₹ 1,349.00" },
        { id: 4, img: "https://littleboxindia.com/cdn/shop/files/8cb30c47152cbc0e3fcf43fa68dd36d9_460x.webp?v=1760335102", hoverImg: "https://littleboxindia.com/cdn/shop/files/0af5de811cd1a34218dcd553b4477208_720x.webp?v=1760335103", name: "Sleeveless Button Vest & Relaxed Fit Trousers Set in Black", price: "₹ 1,549.00" },
        { id: 5, img: "https://littleboxindia.com/cdn/shop/files/d1337cfbd32b970497bbdf04906cd125_460x.webp?v=1760335086", hoverImg: "https://littleboxindia.com/cdn/shop/files/eadf62876560a93b49c2f0ac31e7f225_720x.webp?v=1760335088", name: "Structured Corset Style Halter Neck Top in Maroon", price: "₹ 599.00" },
        { id: 6, img: "https://littleboxindia.com/cdn/shop/files/b5b790862f914bbf85ffc51832d7120a_460x.webp?v=1760335072", hoverImg: "https://littleboxindia.com/cdn/shop/files/c45d75d2c48329dcbf63b9f810166b7d_720x.webp?v=1760335074", name: "Ruched Wrap Front Halter Top in Maroon", price: "₹ 499.00" },
        { id: 7, img: "https://littleboxindia.com/cdn/shop/files/b90682e40b1bc0bb1d9c6d182b5e640f_460x.webp?v=1760335067", hoverImg: "https://littleboxindia.com/cdn/shop/files/6889d6228c541e7c6c89af970670cb35_720x.webp?v=1760335069", name: "Boat Neck Bow Tie And Long Ruffled Sleeve Top in Ice Blue", price: "₹ 699.00" },
        { id: 8, img: "https://littleboxindia.com/cdn/shop/files/59a025fe5b166c5e50e55f04b96d5467_460x.webp?v=1760335062", hoverImg: "https://littleboxindia.com/cdn/shop/files/6499c5017d2ae78863eb17ff9570d4fc_720x.webp?v=1760335064", name: "Boat Neck Solid Bowknot Maxi Dress In Ice Blue", price: "₹ 999.00" },
        { id: 9, img: "https://littleboxindia.com/cdn/shop/files/a4c14610cad0a53c3ec447596f2f36b6_460x.webp?v=1760335050", hoverImg: "https://littleboxindia.com/cdn/shop/files/a3d477333bd48ab4d7244411f8f9697b_720x.webp?v=1760335054", name: "Ruched Waist Sleeveless Burgundy Maxi Dress", price: "₹ 1,399.00" },
        { id: 10,img: "https://littleboxindia.com/cdn/shop/files/27d799c2059268a54adf4c02f645be12_460x.webp?v=1760335044", hoverImg: "https://littleboxindia.com/cdn/shop/files/fb02f182bb37f62abdd7b355db8ba73e_720x.webp?v=1760335045", name: "Dual Strap Off Shoulder Halter Neck Top in Powder Blue and Navy Blue", price: "₹ 599.00" },
        { id: 11,img: "https://littleboxindia.com/cdn/shop/files/e0ed5a25057f014c830df4d522b6bb04_460x.webp?v=1760335028", hoverImg: "https://littleboxindia.com/cdn/shop/files/9e46b71d86c56fcb5fdb7ad0fb7039ea_720x.webp?v=1760335029", name: "Latte One Shoulder Ruched Top & Wide-Leg Trousers Set", price: "₹ 2,399.00" },
        { id: 12,img: "https://littleboxindia.com/cdn/shop/files/861032325073eb3f600035a5b07b63bf_460x.webp?v=1760335023", hoverImg: "https://littleboxindia.com/cdn/shop/files/34d4f9309d56555cd8a96fb72b210538_720x.webp?v=1760335026", name: "High-Rise Drawstring Wide Leg Pants in Chocolate", price: "₹ 799.00" },
        { id: 13,img: "https://littleboxindia.com/cdn/shop/files/edb7b7f57f6ea448757c765076eb5456_460x.webp?v=1760334994", hoverImg: "https://littleboxindia.com/cdn/shop/files/76c2875c4c23abf0920e33c629c0449d_720x.webp?v=1760334995", name: "One-Shoulder Ruched Waist Wide Leg Jumpsuit in Dark Navy Blue", price: "₹ 1,099.00" },
        { id: 14,img: "https://littleboxindia.com/cdn/shop/files/7a50d9a7ffe3a9f272fbaf5fd0017f05_460x.webp?v=1760334981", hoverImg: "https://littleboxindia.com/cdn/shop/files/a3cdc8f0e7bd7cc0acaad5c3f5aeec1c_720x.webp?v=1760334983", name: "Striped Button Down Sleeveless Collar Top ", price: "₹ 649.00" },
        { id: 15,img: "https://littleboxindia.com/cdn/shop/files/7c96bcb990c50340fe5debc09e4362d5_460x.webp?v=1760334968", hoverImg: "https://littleboxindia.com/cdn/shop/files/b1cc4ba1a6a73d804a16d22f35b49703_720x.webp?v=1760334970", name: "Ruched Halter Neck Gingham Mini Dress in Blue", price: "₹ 1,048.00" },
        { id: 16,img: "https://littleboxindia.com/cdn/shop/files/d486b03f34c618d704a71e1ff086bb8e_460x.webp?v=1760334960", hoverImg: "https://littleboxindia.com/cdn/shop/files/Striped_Collar_Neck_Oversized_Baggy_T-Shirt_3_TP3335_720x.webp?v=1760334964", name: "Striped Collar Neck Oversized Baggy T-Shirt ", price: "₹ 799.00" },
        { id: 17,img: "https://littleboxindia.com/cdn/shop/files/567889f08d274647414a6fbe141b5b1d_460x.webp?v=1760334954", hoverImg: "https://littleboxindia.com/cdn/shop/files/4dabf92258981cf408be620736f38062_720x.webp?v=1760334958", name: "Striped Crew Neck Oversized Cropped T-Shirt", price: "₹ 499.00" },
        { id: 14,img: "https://littleboxindia.com/cdn/shop/files/e31b3c40e483669e9701e40a5c760be3_460x.webp?v=1760334946", hoverImg: "https://littleboxindia.com/cdn/shop/files/a9fe39c8f56201092bcbe9e69243e6eb_720x.webp?v=1760334950", name: "Striped Scoop Neck Fitted Cami Top With Spaghetti Straps", price: "₹ 499.00" },
        { id: 15,img: "https://littleboxindia.com/cdn/shop/files/e4debaf27fd8bde62218c8498d9bd976_460x.webp?v=1760334942", hoverImg: "https://littleboxindia.com/cdn/shop/files/fb2c4f04ec49be3c2e8611225c8daf4e_720x.webp?v=1760334943", name: "High Neck Zipper Front Tank Top in Black", price: "₹ 949.00" },
        { id: 16,img: "https://littleboxindia.com/cdn/shop/files/5ea287d10504f27e74d45989cae61544_460x.webp?v=1760334930", hoverImg: "https://littleboxindia.com/cdn/shop/files/076216d64d1f3026d9972f575410a6c6_720x.webp?v=1760334932", name: "Striped Button Down Off The Shoulder Top ", price: "₹ 549.00" },

    ];

    const carouselRef = useRef(null);

    const scrollNext = () => {
        carouselRef.current.scrollBy({ left: 300, behavior: "smooth" });
    };

    const scrollPrev = () => {
        carouselRef.current.scrollBy({ left: -300, behavior: "smooth" });
    };

    return (
        <>
            <div className="w-full bg-[#FFFFFF]">
                {/* Slider Section */}
                <div className="w-full h-auto bg-[#f2f2f2]">
                    <Swiper
                        spaceBetween={30}
                        centeredSlides={true}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        pagination={{ clickable: true }}
                        navigation={true}
                        modules={[Autoplay, Pagination, Navigation]}
                        className="mySwiper w-full h-[600px] md:h-[450px] lg:h-[600px]"
                    >
                        {/* Slide 1 */}
                        <SwiperSlide>
                            <img
                                src="https://littleboxindia.com/cdn/shop/files/Friyaay_Suede_Launch_Mob_V7_D3.png?v=1760193861&width=1080"
                                alt="slide1-small"
                                className="w-full h-full object-contain md:hidden cursor-pointer"
                            />
                            <img
                                src="https://littleboxindia.com/cdn/shop/files/Friyaay_Suede_Launch_WEB_V1_D1.png?v=1760193862&width=1920"
                                alt="slide1-large"
                                className="w-full h-full object-cover hidden md:block cursor-pointer"
                            />
                        </SwiperSlide>

                        {/* Slide 2 */}
                        <SwiperSlide>
                            <img
                                src="https://littleboxindia.com/cdn/shop/files/TAYLOR_SWIFT_MOB_BANNER_V1_D1.png?v=1758985321&width=1080"
                                alt="slide2-small"
                                className="w-full h-full object-contain md:hidden cursor-pointer"
                            />
                            <img
                                src="https://littleboxindia.com/cdn/shop/files/TS_BANNER_WEB_V1_D1.png?v=1758985319&width=1920"
                                alt="slide2-large"
                                className="w-full h-full object-cover hidden md:block cursor-pointer"
                            />
                        </SwiperSlide>

                        {/* Slide 3 */}
                        <SwiperSlide>
                            <img
                                src="https://littleboxindia.com/cdn/shop/files/Plaids_Banner_V1_D1.png?v=1758383142&width=1080"
                                alt="slide3-small"
                                className="w-full h-full object-contain md:hidden cursor-pointer"
                            />
                            <img
                                src="https://littleboxindia.com/cdn/shop/files/PLAID_TREND_WEB_V2_cbc3f577-110f-4ab2-bcce-4723d2309640.png?v=1758383140&width=1920"
                                alt="slide3-large"
                                className="w-full h-full object-cover hidden md:block cursor-pointer"
                            />
                        </SwiperSlide>
                    </Swiper>

                    <style>
                        {`
                            .swiper-button-next,
                            .swiper-button-prev {
                                color: #000 !important;
                            }
                            .swiper-button-next::after,
                            .swiper-button-prev::after {
                                font-size: 22px !important;
                            }
                            .swiper-pagination-bullet {
                                background: #000 !important;
                            }
                        `}
                    </style>
                </div>

                {/* Second Section */}
                <div className="justify-center items-center flex flex-col gap-5 mt-6">
                    <h1 className="text-semibold text-md md:text-xl p-3 text-center">
                        Therapy helps you understand your moods. We help you dress for them.
                    </h1>
                    <div className="flex flex-col gap-5">
                        <div className="flex flex-row gap-4">
                            <div className="flex flex-col gap-4">
                                <img
                                    src="https://littleboxindia.com/cdn/shop/files/DRESSES_45ff830a-be5c-494f-b0a5-a121d9742085.png?v=1758385830&width=420"
                                    alt="dresses"
                                    className="w-[298px] h-auto cursor-pointer"
                                />
                            </div>
                            <div className="flex flex-col gap-4">
                                <img
                                    src="https://littleboxindia.com/cdn/shop/files/TROUSERS_c720fc3d-3d10-4e74-bc92-ad4ff6cb0d09.png?v=1758385829&width=420"
                                    alt="trouser"
                                    className="w-[298px] h-auto cursor-pointer"
                                />
                            </div>
                            <div className="flex flex-col gap-4">
                                <img
                                    src="https://littleboxindia.com/cdn/shop/files/TOPS_e8024f23-2aec-4347-812c-4967aed51a0c.png?v=1758385830&width=420"
                                    alt="tops"
                                    className="w-[298px] h-auto cursor-pointer"
                                />
                            </div>
                        </div>
                        <div className="flex flex-row gap-4">
                            <div className="flex flex-col gap-4">
                                <img
                                    src="https://littleboxindia.com/cdn/shop/files/COORDS_037408f8-9b2e-42b0-9344-2337d8b9ec1f.png?v=1758385830&width=420"
                                    alt="dresses"
                                    className="w-[298px] h-auto cursor-pointer"
                                />
                            </div>
                            <div className="flex flex-col gap-4">
                                <img
                                    src="https://littleboxindia.com/cdn/shop/files/FOOTWEAR_99f54f47-d0f4-4e16-8c95-b9c7d2d7f533.png?v=1758385830&width=420"
                                    alt="trouser"
                                    className="w-[298px] h-auto cursor-pointer"
                                />
                            </div>
                            <div className="flex flex-col gap-4">
                                <img
                                    src="https://littleboxindia.com/cdn/shop/files/SKIRTS_7db414ce-bcec-4f18-9f57-1b3d9f7cac49.png?v=1758385829&width=420"
                                    alt="tops"
                                    className="w-[298px] h-auto cursor-pointer"
                                />
                            </div>
                        </div>
                        <div className="flex flex-row gap-4">
                            <div className="flex flex-col gap-4">
                                <img
                                    src="https://littleboxindia.com/cdn/shop/files/WINTER_WEAR_ca3b1210-197f-46ea-abaf-5ce089ae3fa6.png?v=1758385830&width=420"
                                    alt="dresses"
                                    className="w-[298px] h-auto cursor-pointer"
                                />
                            </div>
                            <div className="flex flex-col gap-4">
                                <img
                                    src="https://littleboxindia.com/cdn/shop/files/HOODIES_AND_SETS_ffa8ef5f-f7df-4514-aeed-54768878c993.png?v=1758385829&width=420"
                                    alt="trouser"
                                    className="w-[298px] h-auto cursor-pointer"
                                />
                            </div>
                            <div className="flex flex-col gap-4">
                                <img
                                    src="https://littleboxindia.com/cdn/shop/files/JUMPSUITS_c95668a4-2325-45e9-b177-05f9d7f56f3b.png?v=1758385830&width=420"
                                    alt="tops"
                                    className="w-[298px] h-auto cursor-pointer"
                                />
                            </div>
                        </div>

                    </div>
                </div>

                {/* Third Section: NEW ARRIVALS Carousel */}
                <div className="flex flex-col gap-4 m-4">
                    <div className="flex  flex-col justify-center items-center px-4">

                        <div className="flex gap-6 justify-center items-center">
                            <button
                                onClick={scrollPrev}
                                className=" px-3 py-1 text-2xl cursor-pointer"
                            >
                                &#60;
                            </button>
                            <h1 className="text-xl font-semibold">NEW ARRIVALS</h1>
                            <button
                                onClick={scrollNext}
                                className=" px-3 py-1 text-2xl cursor-pointer"
                            >
                                &#62;
                            </button>
                        </div>
                        <a href="#" className="text-center text-[#727278] underline text-sm">VIEW ALL</a>
                    </div>

                    <div
                        ref={carouselRef}
                        className="flex gap-5 overflow-x-hidden overflow-y-hidden px-4 m-5"
                    >
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="relative flex-shrink-0 w-[280px] lg:w-[342px] bg-white rounded flex flex-col group transition-all duration-300"
                            >
                                <div className="relative w-[250px] lg:w-full h-auto overflow-hidden">
                                    {/* Default Image */}
                                    <img
                                        src={product.img}
                                        alt={product.name}
                                        className="w-[280px] lg:w-full lg:h-full object-cover transition-opacity duration-300 group-hover:opacity-0 cursor-pointer"
                                    />
                                    {/* Hover Image */}
                                    <img
                                        src={product.hoverImg}
                                        alt={product.name}
                                        className="w-[280px] lg:w-full lg:h-full  object-cover absolute top-0 left-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 cursor-pointer"
                                    />

                                    {/* 🔼 Prev Button */}
                                    <button className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth={2}
                                            stroke="#c16d52"
                                            className="w-5 h-5 cursor-pointer"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                                        </svg>
                                    </button>

                                    {/* 🔼 Next Button */}
                                    <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth={2}
                                            stroke="#c16d52"
                                            className="w-5 h-5 cursor-pointer"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                        </svg>
                                    </button>

                                    <button className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth="1.5"
                                            stroke="#c16d52"
                                            className="w-5 h-5 hover:fill-[#c16d52] cursor-pointer"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M21 8.25c0-2.485-2.014-4.5-4.5-4.5a4.494 4.494 0 00-3.905 2.25A4.494 4.494 0 008.69 3.75C6.205 3.75 4.19 5.765 4.19 8.25c0 7.272 7.31 11.558 7.31 11.558s7.5-4.286 7.5-11.558z"
                                            />
                                        </svg>
                                    </button>

                                    {/* Button on Hover */}
                                    <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#f5f2f2] text-black w-[80%] border border-white px-5 py-2 rounded opacity-0 group-hover:opacity-100 transition-all duration-300">
                                        Quick View
                                    </button>
                                </div>



                                {/* Product Info */}
                                <h2 className="mt-2 text-sm font-medium text-left p-2">{product.name}</h2>
                                <p className="text-sm font-semibold text-left mt-1 p-2">{product.price}</p>
                            </div>



                        ))}
                    </div>
                </div>

                {/* fourth section */}
                <div className="flex flex-col gap-4 m-9">
                    {/* Heading */}
                    <h1 className="text-center text-[#171717] text-2xl font-bold mt-6">
                        STILL THINKING ABOUT THIS?
                    </h1>
                    {/* Scrollable Cards */}
                    <div className="flex gap-6 overflow-x-auto px-6 py-4 w-full max-w-full scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
                        {clothes.map((item) => (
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

                {/* fifth section */}
                <div className="flex flex-col gap-6 m-9">
                    <h1 className="text-center text-[#171717] text-2xl font-bold">
                        SHOP THE MOOD
                    </h1>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <img
                            src="https://littleboxindia.com/cdn/shop/files/FEELING_EDGY_NEW_V2_D1_14cb8820-0e4a-4e28-95e5-0b3e112e3517_460x.png?v=1758384123"
                            alt="img1"
                            className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                        />
                        <img
                            src="https://littleboxindia.com/cdn/shop/files/FEELING_ELEGANT_NEW_V2_D1_e9e2040f-0ea6-45bd-adac-63940897f182_460x.png?v=1758384123"
                            alt="img2"
                            className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                        />
                        <img
                            src="https://littleboxindia.com/cdn/shop/files/FEELING_CUTE_NEW_V2_D1_9776a373-9ca1-405d-844f-366cac9bebac_460x.png?v=1758384122"
                            alt="img3"
                            className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                        />
                        <img
                            src="https://littleboxindia.com/cdn/shop/files/FEELING_SEXY_New_V2_D1_f426361f-fff4-42ca-aa4a-4b8e2a5eef70_460x.png?v=1758384124"
                            alt="img4"
                            className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                        />
                    </div>
                </div>

                {/* sixth section */}
                <div className="flex flex-col gap-6 m-9">
                    <h1 className="text-center text-[#171717] text-2xl font-bold">
                        Collections
                    </h1>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        <div className = "flex flex-col gap-3">
                        <img
                            src="https://littleboxindia.com/cdn/shop/files/dgaghh_360x.jpg?v=1684258524"
                            alt="img1"
                            className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                        />
                        <span className="text-center cursor-pointer">Combos</span>
                        </div>
                        <div className = "flex flex-col gap-3">
                        <img
                            src="https://littleboxindia.com/cdn/shop/files/Hoodies_360x.jpg?v=1682057260"
                            alt="img2"
                            className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                        />
                        <span className="text-center cursor-pointer">Hoodies & Set</span>
                        </div>
                        <div className = "flex flex-col gap-3">
                        <img
                            src="https://littleboxindia.com/cdn/shop/files/Heels___Platforms_360x.jpg?v=1682057308"
                            alt="img3"
                            className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                        />
                        <span className="text-center cursor-pointer">Heels & Platform</span>
                        </div>
                        <div className = "flex flex-col gap-3">
                        <img
                            src="https://littleboxindia.com/cdn/shop/files/Tops_360x.jpg?v=1682057309"
                            alt="img4"
                            className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                        />
                        <span className="text-center cursor-pointer">Tops</span>
                        </div>
                        <div className = "flex flex-col gap-3">
                        <img
                            src="https://littleboxindia.com/cdn/shop/files/Boots___Oxford_360x.jpg?v=1682057308"
                            alt="img5"
                            className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                        />
                        <span className="text-center cursor-pointer">Oxfords & Boots</span>
                        </div>
                        <div className = "flex flex-col gap-3">
                        <img
                            src="https://littleboxindia.com/cdn/shop/files/Macthing_sets_360x.jpg?v=1682057308"
                            alt="img6"
                            className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                        />
                        <span className="text-center cursor-pointer">Coords</span>
                        </div>
                        <div className = "flex flex-col gap-3">
                        <img
                            src="https://littleboxindia.com/cdn/shop/files/Flats___Flatforms_360x.jpg?v=1682057308"
                            alt="img7"
                            className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                        />
                        <span className="text-center cursor-pointer">Flats & Flatforms</span>
                        </div>
                        <div className = "flex flex-col gap-3">
                        <img
                            src="https://littleboxindia.com/cdn/shop/files/Trousers_360x.jpg?v=1682057308"
                            alt="img8"
                            className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                        />
                        <span className="text-center cursor-pointer">Trousers</span>
                        </div>
                        <div className = "flex flex-col gap-3">
                        <img
                            src="https://littleboxindia.com/cdn/shop/files/Dresses_b93281e5-67f0-4d7a-9cd7-1853fb413266_360x.jpg?v=1682057308"
                            alt="img7"
                            className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                        />
                        <span className="text-center cursor-pointer">Dresses</span>
                        </div>
                        <div className = "flex flex-col gap-3">
                        <img
                            src="https://littleboxindia.com/cdn/shop/files/Men_s_shoes_360x.jpg?v=1682057308"
                            alt="img7"
                            className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                        />
                        <span className="text-center cursor-pointer">Men's Shoes</span>
                        </div>
                    
                    </div>
                </div>
                
                {/* seventh section */}
                <div className="justify-center flex flex-col items-center ml-auto mr-auto">
                        <h1 className="text-center font-bold text-lg mb-6">When you shop at Littlebox, you take a stand against</h1>
                        <div className="flex flex-col md:flex-row gap-6">
                            <img src="https://littleboxindia.com/cdn/shop/files/DZSVJ_D_2abc926d-bf93-44fb-941c-6de67c0ac980_280x.jpg?v=1660984773" alt="img1" />
                            <img src="https://littleboxindia.com/cdn/shop/files/DJCV_DSZA_4f86312a-8ddf-4777-b3e4-347bdbcad1d6_280x.jpg?v=1660985017" alt="img2" />
                            <img src="https://littleboxindia.com/cdn/shop/files/SDVKJ_ADS_6a92718f-7b44-4665-8ae3-99f7f10794d6_280x.jpg?v=1660985030" alt="img3" />
                        </div>
                        <div className="items-center mt-6 ">
                            <img src="https://littleboxindia.com/cdn/shop/files/provicali_new_logo_2_460x.png?v=1661160470" alt="logo" className="w-60 "  />
                        </div>
                        <p className="text-center text-[#313132] font-bold">#GoBeYou</p>
                        <p className="text-center text-[#313132] w-[350px] md:w-[700px] text-sm">The ultimate fashion destination for trendsetters who want the insta ready, celeb worthy looks & they want them now.With daily drops of fresh styles, fast free delivery & easy peasy returns , your best fit is right here.</p>
                        <div className="flex flex-col gap-5 md:flex-row justify-between mt-6 ">
                            <img src={fastdelivery} alt="img1" className="h-55" />
                            <img src={style} alt="img2" className="h-52"/>
                            <img src={fit} alt="img3" className="h-50" />
                            <img src={exchange} alt="img4" className="h-54"/>
                        </div>
                </div>
            </div>
        </>
    );
};
