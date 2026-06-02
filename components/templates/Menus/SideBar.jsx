import Link from "next/link";
import { useState } from "react";

export default function Sidebar({ sideBarOpen, setSideBarOpen }) {
  const [enabled, setEnabled] = useState(false);
  return (
    <div
      className={`
          fixed w-full  top-0 left-0 h-full md:w-118 overflow-y-scroll bg-white shadow-xl z-50 transform transition-transform duration-300
          ${sideBarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
    >
      <div className="flex sticky top-0 bg-white z-10 justify-between items-center py-8 px-12 ">
        <button
          className="font-light text-md flex justify-center items-center gap-3 cursor-pointer"
          onClick={() => setSideBarOpen(false)}
        >
          <span>X</span> <span>Close</span>
        </button>
      </div>
      <nav className="flex flex-col mt-4 gap-4 px-11 font-[0] group  text-2xl whitespace-nowrap">
        <Link
          className="group-hover:text-gray-400 hover:text-black transition-colors duration-150 ease-in"
          href="/"
        >
          Monogram Anniversary
        </Link>
        <Link
          className="group-hover:text-gray-400 hover:text-black transition-colors duration-150 ease-in"
          href="/women"
        >
          Gifts and Personalization
        </Link>
        <Link
          className="group-hover:text-gray-400 hover:text-black transition-colors duration-150 ease-in"
          href="/men"
        >
          New
        </Link>
        <Link
          className="group-hover:text-gray-400 hover:text-black transition-colors duration-150 ease-in"
          href="/men"
        >
          Bags and Small Leather Goods
        </Link>
        <Link
          className="group-hover:text-gray-400 hover:text-black transition-colors duration-150 ease-in"
          href="/sale"
        >
          Women
        </Link>
        <Link
          className="group-hover:text-gray-400 hover:text-black transition-colors duration-150 ease-in"
          href="/sale"
        >
          Men
        </Link>
        <Link
          className="group-hover:text-gray-400 hover:text-black transition-colors duration-150 ease-in"
          href="/sale"
        >
          Perfumes and Beauty
        </Link>
        <Link
          className="group-hover:text-gray-400 hover:text-black transition-colors duration-150 ease-in"
          href="/sale"
        >
          Jewelry
        </Link>
        <Link
          className="group-hover:text-gray-400 hover:text-black transition-colors duration-150 ease-in"
          href="/sale"
        >
          Watches
        </Link>
        <Link
          className="group-hover:text-gray-400 hover:text-black transition-colors duration-150 ease-in"
          href="/sale"
        >
          Trunks, Travels and Home
        </Link>
        <Link
          className="group-hover:text-gray-400 hover:text-black transition-colors duration-150 ease-in"
          href="/sale"
        >
          Services
        </Link>
        <Link
          className="group-hover:text-gray-400 hover:text-black transition-colors duration-150 ease-in"
          href="/sale"
        >
          The Maison Louis Vuitton
        </Link>
      </nav>
      <div className="mb-13 mt-16 p-13 flex flex-col justify-center items-start gap-3 border-y-2 border-gray-200">
        <p>Can we help you?</p>
        <p>+98 0912 809 6297</p>
      </div>
      <div className="flex flex-col justify-center items-start gap-10 mb-60 px-11">
        <div className="flex flex-col justify-center items-start gap-2">
          <p>Sustainability</p>
          <p>Locate a store</p>
          <p>Ship to: Iran</p>
        </div>
        <div className="flex justify-between items-center w-full ">
          <p>Accesibility: Enhanced contrast</p>
          <button
            onClick={() => setEnabled(!enabled)}
            className={` cursor-pointer
          relative w-12 h-7 rounded-full transition-colors duration-300
          ${enabled ? "bg-black" : "bg-gray-300"}
        `}
          >
            <span
              className={`
            absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-md
            transition-transform duration-300
            ${enabled ? "translate-x-5" : ""}
          `}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
