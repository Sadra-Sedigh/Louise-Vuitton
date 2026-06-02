import {
  FaCreditCard,
  FaGoogle,
  FaRegHeart,
  FaRegEyeSlash,
  FaRegEye,
} from "react-icons/fa";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaBriefcase, FaRegEnvelope } from "react-icons/fa6";
import { useForm } from "@/context/FormContext";

export default function Form({ formOpen, setFormOpen }) {
  const { email, setEmail, password, setPassword } = useForm();
  const inputType = "password";
  const isPassword = inputType === "password";
  const [show, setShow] = useState();
  useEffect(() => {
    if (formOpen) {
      document.body.style.overflowY = "hidden";
    } else {
      document.body.style.overflowY = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [formOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setEmail(email)
    setPassword(password)
    setFormOpen(false)
  }
  return (
    <div
      className={`
          fixed w-full  top-0 right-0 h-full md:w-188 overflow-y-scroll bg-white shadow-xl z-50 transform transition-transform duration-300
          ${formOpen ? "translate-x-0" : "translate-x-full"}
        `}
    >
      <div className="sticky top-0 right-0 z-100  bg-white w-full flex justify-between items-center text-xl py-8 md:py-15 md:px-30 px-8">
        <p className="text-gray-600">Identification</p>
        <button onClick={() => setFormOpen((prev) => !prev)}>X</button>
      </div>
      <div className=" flex justify-start gap-4 w-full items-center flex-col px-10">
        <p className="text-lg md:mr-70 mr-50 text-start">
          I already have an account
        </p>
        <button className="rounded-full  border border-black md:px-40 md:py-3 py-3 px-28  flex items-center justify-center gap-3  hover:shadow-[0_0_0_1px_black] cursor-pointer transition-shadow duration-300 ease-in-out ">
          <FaGoogle size="1.5rem" />
          Sign in with Google
        </button>
      </div>
      <div className="flex justify-center items-center text-md m-5">Or</div>
      <div className="flex justify-center items-center gap-0 flex-col">
        <div className="flex justify-end items-center w-120">
          <p>Mandatory Fields *</p>
        </div>
        <form onSubmit={handleSubmit} className="flex justify-center items-center w-full flex-col gap-2">
          <div className="relative w-120 flex justify-center items-center flex-col gap-2">
            <p className="w-120">Login*</p>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              type="text"
              className="border border-gray-500 rounded-sm w-full h-10 px-3 pr-10"
            />

            <p className="w-120">Password*</p>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              type={isPassword ? (show ? "text" : "password") : inputType}
              className="border border-gray-500 rounded-sm w-full h-10 px-3 pr-10"
            />
            {isPassword && (
              <button
                type="button"
                onClick={() => setShow((prev) => !prev)}
                className="absolute right-3 bottom-1 -translate-y-1/2"
              >
                {show ? (
                  <FaRegEyeSlash size="1rem" />
                ) : (
                  <FaRegEye size="1rem" />
                )}
              </button>
            )}
          </div>
          <Link href="/password" className="w-120 underline">
            Forgot your password?
          </Link>
          <button
            type="submit"
            className="rounded-full text-white border bg-black md:px-55 px-35    mt-4 mb-10 py-3 flex items-center justify-center gap-3  hover:bg-white hover:text-black cursor-pointer transition-colors duration-300 ease-in-out "
          >
            Sign in
          </button>
        </form>
        <div className=" w-full gap-3 border-t-2 border-gray-100 flex justify-between md:px-20 md:py-20 px-10 py-5 flex-col ">
          <p className="text-xl">I dont have an account</p>
          <p>
            Enjoy added benefits and a richer experience by creating a personal
            account
          </p>
          <Link href="/dashboard">
            <button
              onClick={() => setFormOpen((prev) => !prev)}
              className="rounded-full w-full border border-black px-4 py-3 flex items-center justify-center gap-3  hover:shadow-[0_0_0_1px_black] cursor-pointer transition-shadow duration-300 ease-in-out  "
            >
              Dashboard
            </button>
          </Link>
        </div>
        <div className="block md:hidden bg-gray-100 w-full mt-10 px-5 text-sm   py-5 ">
          <div className="flex justify-start items-center px-2 py-2 ">
            <p>What you'll find in your LV account</p>
          </div>
          <div className="flex flex-col justify-center items-start px-18 gap-2">
            <p className="flex justify-start items-center gap-3 border-b w-full border-gray-400 py-4">
              <FaBriefcase /> Access your order history
            </p>
            <p className="flex justify-start items-center gap-3 border-b w-full border-gray-400 py-4">
              <FaCreditCard />
              Manage your personal information
            </p>
            <p className="flex justify-start items-center gap-3 border-b w-full border-gray-400 py-4">
              <FaRegEnvelope /> Receive Louis Vuitton's digital communications
            </p>
            <p className="flex justify-start items-center gap-3 w-full border-gray-400 py-4">
              <FaRegHeart /> Register your wishlist{" "}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
