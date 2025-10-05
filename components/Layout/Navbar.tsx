"use client";
import Link from "next/link";
import { CiViewList } from "react-icons/ci";
import { PiUserList } from "react-icons/pi";
import { usePathname } from "next/navigation";
import React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MdArrowBackIos, MdArrowForwardIos } from "react-icons/md";
import { IoIosList } from "react-icons/io";
export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const [isSmallMenu, setIsSmallMenu] = useState(false);
    const [isOpenMenu, setIsOpenMenu] = useState(false);
    return (
        <>
        {/* Trạng thái nguyên bản và thu nhỏ */}
            <nav className={`h-full bg-white pt-4 text-white justify-center hidden lg:inline ${isSmallMenu ? "w-18" : "w-50"} duration-500 ease-in-out   `}>
                <Link className="" href="/albums">
                    <img
                        src="/geekup-logo.svg"
                        alt="Logo"
                        className={`cursor-pointer ${isSmallMenu ? "h-4 ml-1" : "h-7 ml-4"}`}
                    />
                </Link>
                <div className="flex flex-col mt-5">
                    <div className={`flex py-3 mx-1 px-5 rounded-md cursor-pointer border-gray-300  items-center ${pathname.includes("/albums") ? "text-blue-500 bg-blue-100" : "text-black"} `} onClick={() => router.push("/albums")}>
                        <CiViewList className="block w-5 h-5" />
                        {!isSmallMenu && <span className="text-base font-extralight leading-5 translate-y-[0.5px] ml-2"> Albums </span>}

                    </div>
                    <div className={`flex py-3 mx-1 px-5 rounded-md cursor-pointer border-gray-300  items-center ${pathname.includes("/user") ? "text-blue-600 bg-blue-100" : "text-black"} `} onClick={() => router.push("/users")}>
                        <PiUserList className="block w-5 h-5" />
                        {!isSmallMenu && <span className="text-base font-extralight leading-5 translate-y-[0.5px] ml-2"> Users </span>}
                    </div>
                    <div className="mt-5 flex justify-center items-center w-full h-fit">
                        {isSmallMenu ? (
                            <MdArrowForwardIos className="text-blue-600 cursor-pointer p-1 w-6 h-6 hover:bg-blue-100 rounded-full" onClick={() => setIsSmallMenu(false)} />
                        ) : (
                            <MdArrowBackIos className="text-blue-600 cursor-pointer p-1 w-6 h-6 hover:bg-blue-100 rounded-full" onClick={() => setIsSmallMenu(true)} />
                        )}
                    </div>
                </div>
            </nav>
        {/* icon menu thu nhỏ */}
            <div className="fixed top-15 left-0 w-10 h-10 bg-white border border-gray-300 z-50 items-center justify-center flex 
            rounded-r-xl cursor-pointer text-black hover:text-blue-400 hover:border-blue-400 lg:hidden"
                onClick={() => setIsOpenMenu(true)} >
                <IoIosList size={24} className=" " />
            </div>
            {/* menu overlay */}
            <div className={`absolute inset-0 bg-background/50 z-1000 flex lg:hidden ${!isOpenMenu && "hidden"}`}>
                <nav className={`h-full bg-white text-white justify-center w-50 duration-500 ease-in-out pt-5   `}>
                    <Link href="/albums">
                        <img
                            src="/geekup-logo.svg"
                            alt="Logo"
                            className="h-7 cursor-pointer ml-4"
                        />
                    </Link>
                    <div className="flex flex-col mt-5">
                        <div className={`flex py-3 mx-1 px-5 rounded-md cursor-pointer border-gray-300  items-center ${pathname.includes("/albums") ? "text-blue-500 bg-blue-100" : "text-black"} `} onClick={() => { router.push("/albums"); setIsOpenMenu(false) }}>
                            <CiViewList className="block w-5 h-5" />
                            <span className="text-base font-extralight leading-5 translate-y-[0.5px] ml-2"> Albums </span>

                        </div>
                        <div className={`flex py-3 mx-1 px-5 rounded-md cursor-pointer border-gray-300  items-center ${pathname.includes("/user") ? "text-blue-600 bg-blue-100" : "text-black"} `} onClick={() => { router.push("/users"); setIsOpenMenu(false) }}>
                            <PiUserList className="block w-5 h-5" />
                            <span className="text-base font-extralight leading-5 translate-y-[0.5px] ml-2"> Users </span>
                        </div>
                    </div>
                </nav>
                <div className="flex-1 h-full w-full"
                    onClick={() => setIsOpenMenu(false)} />
            </div>
        </>

    )
}