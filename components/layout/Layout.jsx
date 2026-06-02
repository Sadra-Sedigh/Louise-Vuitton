import { useState, useEffect } from "react";
import { BiMenu, BiUser, BiHeart, BiSearchAlt2 } from "react-icons/bi";
import { FaInstagram, FaSquareXTwitter, FaYoutube } from "react-icons/fa6";
import { FaPinterestP, FaFacebookF, FaSnapchatGhost } from "react-icons/fa";

import SideBar from "../templates/Menus/SideBar";
import Link from "next/link";
import { useRouter } from "next/router";
import Form from "../templates/Menus/Form";

function Layout({ children }) {
  const router = useRouter();
  const isHome = router.pathname === "/";
  const path = router.pathname;
  const [scrolled, setScrolled] = useState(false);
  const [sideBarOpen, setSideBarOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [open, setOpen] = useState(null);
  const [isRegistryPageActive, setIsRegistryPageActive] = useState(false);

  const toggle = (section) => {
    setOpen((prev) => (prev === section ? null : section));
  };

  const handleSideBarOpen = () => {
    setSideBarOpen((prev) => !prev);
  };

  useEffect(() => {
    if (path === "/dashboard") {
      setIsRegistryPageActive(true);
    } else {
      setIsRegistryPageActive(false);
    }
  }, [path]);

  useEffect(() => {
    if (sideBarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [sideBarOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      {isRegistryPageActive ? (
        <header className="bg-white fixed top-0 left-0 z-30 w-full flex justify-start items-center border-b border-b-gray-200 py-2 px-5">
          <Link href="/" className="uppercase  font-semibold">
            Louis Vuitton
          </Link>
          <p className="font-2xl">|</p>
          <p className="font-light text-md">Dashboard</p>
        </header>
      ) : (
        <header
          className={`
    fixed top-0 left-0 z-30 w-full
    flex flex-col md:flex-row
    md:items-center
    py-6 md:py-6 px-6 md:px-12
    transition-all duration-300 ease-in-out

    bg-white text-black
   ${
     isHome
       ? `${
           scrolled
             ? "bg-white md:text-black"
             : "md:bg-transparent md:bg-linear-to-t md:from-black/0 md:to-black/70 md:text-white"
         }`
       : "bg-white text-black shadow-sm"
   }
    md:hover:bg-none md:hover:bg-white md:hover:text-black
  `}
        >
          <div className="flex items-center justify-between w-full relative">
            <div className="flex items-center gap-6 text-[0.88rem]">
              <button
                onClick={handleSideBarOpen}
                className="flex items-center gap-3 cursor-pointer"
              >
                <BiMenu size="1.5rem" />
                <p className="hidden md:block">Menu</p>
              </button>

              <p className="hidden md:flex items-center gap-3 cursor-pointer">
                <BiSearchAlt2 size="1.25rem" /> Search
              </p>
            </div>

            <div className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0">
              <Link
                href="/"
                className="font-semibold tracking-widest text-[1.4rem] md:text-[1.8rem] uppercase"
              >
                Louis Vuitton
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Link className="hidden md:block text-[0.9rem]" href="/call">
                Call Us
              </Link>
              <Link href="/dashboard">
                <BiHeart className="hidden md:block" size="1.2rem" />
              </Link>
              <button onClick={() => setFormOpen((prev) => !prev)}>
                <BiUser size="1.3rem" />
              </button>
            </div>
          </div>

          <div className="w-full mt-4  md:hidden">
            <input
              type="search"
              placeholder="Search for a product"
              className="w-full bg-white rounded-full border border-gray-300 px-4 py-2 placeholder:text-sm outline-0"
            />
          </div>
        </header>
      )}

      {sideBarOpen && (
        <div
          onClick={() => setSideBarOpen(false)}
          className="fixed inset-0 bg-black/80  z-40"
        />
      )}
      {formOpen && (
        <div
          onClick={() => setFormOpen(false)}
          className="fixed inset-0 bg-black/80  z-40"
        />
      )}
      <SideBar sideBarOpen={sideBarOpen} setSideBarOpen={setSideBarOpen} />
      <Form formOpen={formOpen} setFormOpen={setFormOpen} />
      <main>{children}</main>
      <footer className="border-t bg-white border-t-gray-200 soablute top-full bottom-0 py-10 w-full">
        <div className="hidden md:block">
          <div className="flex justify-center items-start gap-30 mx-30 pb-20">
            <div className="flex justify-evenly items-start flex-col gap-3 whitespace-nowrap">
              <h6 className="text-gray-600 uppercase text-[0.7rem] ">Help</h6>
              <p className="text-sm">
                You can <span>call</span> or <span>email</span> us.
              </p>
              <p className="text-sm">FAQ's</p>
              <p className="text-sm">Product Care</p>
              <p className="text-sm">Stores</p>
            </div>
            <div className="flex justify-evenly items-start flex-col gap-3 whitespace-nowrap">
              <h6 className="text-gray-600 uppercase text-[0.7rem]">
                Services
              </h6>
              <p className="text-sm">Repairs</p>
              <p className="text-sm">Personalization</p>
              <p className="text-sm">Art of Gifting</p>
              <p className="text-sm">Download our Apps</p>
            </div>

            <div className="flex justify-evenly items-start flex-col gap-3 whitespace-nowrap">
              <h6 className="text-gray-600 uppercase text-[0.7rem]">
                About Louis Vuitton
              </h6>
              <p className="text-sm">Arts & Culture</p>
              <p className="text-sm">La Maison</p>
              <p className="text-sm">Sustainability</p>
              <p className="text-sm">Latest News</p>
              <p className="text-sm">Ethics and Compliance</p>
              <p className="text-sm">Careers</p>
              <p className="text-sm">Foundation Louis Vuitton</p>
            </div>
            <div className="flex justify-center flex-col items-start gap-2">
              <h6 className="text-gray-600 uppercase text-[0.7rem]">
                Email Sign-up
              </h6>
              <p className="text-sm">
                <span>Sign up</span> for Louis Vuitton emails and receive the
                latest news from the Maison, including exclusive online
                pre-launches and new collections
              </p>
              <p className="text-sm">Follow Us</p>
            </div>
          </div>
          <div className="border-t border-t-gray-200 flex justify-between px-30 py-10">
            <div>
              <p>International (English)</p>
            </div>
            <div className="flex justify-center items-center gap-5">
              <p> Sitemap</p>
              <p>Legal & privacy</p>
              <p>Cookies</p>
            </div>
          </div>
          <div className="w-full flex justify-center items-center text-2xl uppercase font-semibold">
            <p> Louis Vuitton</p>
          </div>
        </div>
        <div className="flex md:hidden justify-center items-center border-b-2 border-gray-200 flex-col">
          <div className="w-full flex justify-center items-center text-2xl uppercase font-semibold">
            <p> Louis Vuitton</p>
          </div>
          <div className="w-full px-10 mt-10 text-gray-600">
            <div
              onClick={() => toggle("help")}
              className="py-3 text-md cursor-pointer flex justify-between items-center border-t-2 border-gray-200"
            >
              <p>Help</p>
              <span className="text-xl">{open === "help" ? "-" : "+"}</span>
            </div>

            <div
              className={`grid transition-all duration-500 ease-in-out ${open === "help" ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}
    `}
            >
              <div className="overflow-hidden flex flex-col gap-5 pb-2 text-sm px-3 text-black/70">
                <p>You can call or email us</p>
                <p>FAQ's</p>
                <p>Product Care</p>
                <p>Stores</p>
              </div>
            </div>

            <div
              onClick={() => toggle("services")}
              className="py-3 text-md cursor-pointer flex justify-between items-center border-t-2 border-gray-200"
            >
              <p>Services</p>
              <span className="text-xl">{open === "services" ? "-" : "+"}</span>
            </div>
            <div
              className={`grid transition-all duration-500 ease-in-out ${open === "services" ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}
    `}
            >
              <div className="overflow-hidden flex flex-col gap-5 pb-2 text-sm px-3 text-black/70">
                <p>Repairs</p>
                <p>Personalization</p>
                <p>Art of Gifting</p>
                <p>Download our Apps</p>
              </div>
            </div>

            <div
              onClick={() => toggle("about")}
              className="py-3 text-md cursor-pointer flex justify-between items-center border-t-2 border-gray-200"
            >
              <p>About Louis Vuitton</p>
              <span className="text-xl">{open === "about" ? "-" : "+"}</span>
            </div>

            <div
              className={`grid transition-all duration-500 ease-in-out ${open === "about" ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}
    `}
            >
              <div className="overflow-hidden flex flex-col gap-5 pb-2 text-sm px-3 text-black/70">
                <p>Fashion Shows</p>
                <p>Arts & Culture</p>
                <p>La Maison</p>
                <p>Sustainability</p>
                <p>Latest News</p>
                <p>Ethics and Compilance</p>
                <p>Careers</p>
                <p>Foundation Louis Vuitton</p>
              </div>
            </div>

            <div
              onClick={() => toggle("connect")}
              className="py-3 text-md cursor-pointer flex justify-between items-center border-t-2 border-gray-200"
            >
              <p>Connect</p>
              <span className="text-xl">{open === "connect" ? "-" : "+"}</span>
            </div>
            <div
              className={`grid transition-all duration-500 ease-in-out ${open === "connect" ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}
    `}
            >
              <div className="overflow-hidden flex flex-col gap-7 pb-2 text-sm px-3 text-black/70">
                <div>
                  <p>
                    Sign up for Louis Vuitton emails and receive the latest news
                    from the Maison including exclusive pre-launches and new
                    collections
                  </p>
                </div>
                <div className="flex justify-center items-center gap-5 my-5">
                  <FaInstagram size="1.4rem" />
                  <FaFacebookF size="1.4rem" />
                  <FaSquareXTwitter size="1.4rem" />
                  <FaSnapchatGhost size="1.4rem" />
                  <FaPinterestP size="1.4rem" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex md:hidden justify-center items-center gap-3 mt-10 text-gray-600">
          <p>Sitemap</p>
          <p>Legal & privacy</p>
          <p>Cookies</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
