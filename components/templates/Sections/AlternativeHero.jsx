import Image from "next/image"

export default function SecondHero({image}) {
  return (
    <div className="w-full flex justify-center items-center my-20">
        <Image width={5500} height={5500} src={image} alt="SecondHero" />
    </div>
  )
}
