import React from "react";
import indiaflag from "../assets/Indiaflag.png";

export const Login = () => {
    const texts = [
        "COD Available",
        "Easy Exchange & Return",
        "Free Shipping *T&C Applied",
    ];

    const [index, setIndex] = React.useState(0);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % texts.length);
        }, 2000); // text change every 2 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <div className="bg-black w-[340px] lg:w-[900px] text-white p-4 pt-10 lg:p-10 lg:p-3 flex flex-col lg:flex-row gap-4   rounded-xl absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
                <div className="lg:w-[550px] ">
                    {/* Logo Section */}
                    <div className="flex flex-row gap-4 justify-center items-center">
                        <img
                            src="https://assets.gokwik.co/uploads/1752042913609_Untitled%20design%20(2).png"
                            alt="logo"
                            className="max-w-[153px] w-full h-auto lg:max-w-[200px]"
                        />
                        <img
                            src="https://assets.gokwik.co/images/powered_by_kp_4px.svg"
                            alt="logo"
                            className="w-[52px]"
                        />
                    </div>

                    {/* Heading */}
                    <h1 className="text-center text-white font-bold">
                        Outfits for every mood
                    </h1>

                    {/* Rotating Box */}
                    <div className="relative flex justify-center lg:hidden">
                        <div className="relative flex flex-row  items-center gap-3 text-center bg-[linear-gradient(90deg,rgba(255,255,255,0.16)_0%,rgba(0,0,0,0)_var(--gradientPercent))] text-white border-[0.4px] border-[rgba(255,255,255,var(--borderOpacity))] py-2 px-5 rounded-3xl text-sm w-fit min-w-[300px] transition-all duration-500">
                            <div className="mr-7">&#127775;</div>
                            {texts[index]}

                            {/* Indicator Dots inside bottom border */}
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 flex gap-2 bg-black px-2 py-1 border-none rounded-full">
                                {texts.map((_, i) => (
                                    <span
                                        key={i}
                                        className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${i === index ? "bg-white scale-110" : "bg-gray-500 opacity-60"
                                            }`}
                                    ></span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* lg screen box */}
                    <div className="hidden lg:flex flex-row gap-4 mt-10">
                        <div className="text-center items-center  px-3 py-6 border border-white rounded-lg flex flex-col gap-3 w-[157px]">
                            <p className="w-15 ">&#127775;</p>
                            <h1 className="text-sm">COD Available</h1>
                            <p className="text-sm text-gray-400">COD Available across India.</p>
                        </div>

                        <div className="text-center items-center px-3 py-6 border border-white rounded-lg flex flex-col gap-3 w-[157px]">
                            <p className="w-15 ">&#127775;</p>
                            <h1 className="text-sm">Easy Exchange & Return</h1>
                            <p className="text-sm text-gray-400">Easy exchange & return items under 7 days return policy.</p>
                        </div>

                        <div className="text-center items-center px-3 py-6 border border-white rounded-lg flex flex-col gap-3 w-[157px]">
                            <p className="w-15 ">&#127775;</p>
                            <h1 className="text-sm">Free Shipping *T&C Applied</h1>
                            <p className="text-sm text-gray-400">Free Shipping on prepaid orders above ₹2000.</p>
                        </div>
                    </div>
                </div>

                {/* login  */}
                <div className="bg-[#FFFFFF] text-black text-center px-4 py-3 rounded-lg flex flex-col gap-3 lg:w-[350px]">
                    <h1 className="text-black text-center font-bold mt-13">Login</h1>
                    <p className="text-gray-500 text-center text-md">Enter Mobile Number</p>
                    <div className="flex flex-row gap-2 border border-[#d0d5dd] rounded-xl">
                        <div className="flex mr-2 items-center border border-[#d0d5dd] p-1  rounded-l-xl ">
                            <img src={indiaflag} alt="flag" className="lg:w-[15px]" />
                            <p className="text-gray-700">+91</p>
                        </div>

                        <input type="number" placeholder="Enter Mobile Number" className="focus:outline-none focus:ring-0 [appearance:textfield] 
                [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
                    </div>
                    <div className="flex flex-row gap-2 items-center ">
                        <input type="checkbox" className="w-4 h-4" />
                        <label htmlFor="">Notify me with offers & updates</label>
                    </div>
                    <button className="bg-black px-2 py-2 text-white rounded-lg">Submit</button>
                    <div className="flex flex-col lg:mt-15">
                        <p className="text-gray-600 text-center text-xs mt-3">I accept that I have read & understood GoKwik's</p>
                        <a className="text-gray-600 text-center text-xs">Privacy Policy and T&Cs.</a>
                    </div>
                </div>
            </div>
        </>
    );
};
