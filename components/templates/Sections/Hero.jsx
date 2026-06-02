import Image from "next/image";

function Hero() {
  return (
    <div className="relative w-full h-[95vh]">
      <div className="mt-30 md:mt-0">
        <Image
          src="/Images/herolanding.webp"
          alt="hero desktop"
          fill
          priority
          className="object-cover hidden md:block"
        />

        <Image
          src="/Images/heromobile.webp"
          alt="hero mobile"
          fill
          priority
          className="object-coverblock md:hidden"
        />
      </div>

      <div className="absolute bottom-0 z-20 w-full flex flex-col items-center justify-center gap-4 bg-linear-to-t from-black/60 to-black/0 px-4 py-12">
        <p className="uppercase text-[0.7rem] font-thin text-white">Women</p>

        <p className="text-3xl font-thin text-white text-center">
         Spring-Summer 2026 
        </p>

        <p className="text-white underline decoration-2 underline-offset-4 font-extralight cursor-pointer">
          Discover the Collection
        </p>
      </div>
    </div>
  );
}

export default Hero;
