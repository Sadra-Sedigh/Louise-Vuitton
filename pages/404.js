import Image from "next/image";
import { BiComment } from "react-icons/bi";
import { BiEnvelope } from "react-icons/bi";
import { BiMobileAlt } from "react-icons/bi";
import { BiMap } from "react-icons/bi";

function Error() {
  return (
    <div className="h-[200vh] w-full bg-zinc-100 flex justify-center items-center ">
      <div className="bg-white w-full mx-10 md:mx-32 flex flex-col justify-center items-center py-12 mt-13">
        <div>
          <Image src="/Images/404-large.jpg" width={400} height={400} className="md:block hidden" />
          <Image src="/Images/404-large (1).jpg" width={200} height={200} className="md:hidden block" />
        </div>
        <div className="flex flex-col justify-center items-center px-2 gap-4 font-light mb-13">
          <p className="text-3xl font-thin ">Page not found</p>
          <p className="text-center">
            We Apologize , we cannot find the page you are looking for. Please
            contact our Client Services or navigate to <br /> another page.
            Thank You
          </p>
        </div>
        <div className="flex flex-col justify-center items-center border-t border-t-gray-200 w-full py-15">
          <div className="flex justify-center items-center tex-2xl ">
            <h2 className="text-lg">Need More Help?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 w-full my-5 md:px-64 px-8  gap-4">
            <button className="rounded-full border border-black px-4 py-3 flex items-center justify-center  gap-2  hover:shadow-[0_0_0_1px_black] cursor-pointer transition-shadow duration-300 ease-in-out  ">
              <BiEnvelope /> <p>Email Us</p>
            </button>
            <button className="rounded-full border border-black px-4 py-3 flex items-center justify-center gap-2  hover:shadow-[0_0_0_1px_black] cursor-pointer transition-shadow duration-300 ease-in-out  ">
               <BiComment /> <p>Chat to Us</p>
            </button>
            <button className="rounded-full border border-black px-4 py-3 flex items-center justify-center gap-2 ho  hover:shadow-[0_0_0_1px_black] cursor-pointer transition-shadow duration-300 ease-in-out  ">
               <BiMobileAlt /> <p>Client Services false</p>
            </button>
            <button className="rounded-full border border-black px-4 py-3 flex items-center justify-center gap-2 ho  hover:shadow-[0_0_0_1px_black] cursor-pointer transition-shadow duration-300 ease-in-out  ">
               <BiMap /> <p>Find a store</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Error;
