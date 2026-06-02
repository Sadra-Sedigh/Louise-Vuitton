import Hero from "@/components/templates/Sections/Hero";
import LeMonogram from "@/components/templates/Sections/LeMonogram";
import SecondHero from "@/components/templates/Sections/AlternativeHero";
import Sections from "@/components/templates/Sections/Sections";
import Reveal from "@/components/UI/Reveal";
import MenSection from "@/components/templates/Sections/MenSection";
import { useWishlist } from "@/context/WishListContext";

export default function Home() {
 const {addToWishlist} = useWishlist()
  return (
    <>
      <Hero />
      <Reveal>
        <Sections />
      </Reveal>
      <Reveal>
        <SecondHero image="/Images/secondhero.jpg" />
      </Reveal>
      <Reveal>
        <LeMonogram addToWishlist={addToWishlist} />
      </Reveal>
      <Reveal>
        <SecondHero addToWishlist={addToWishlist} image="/Images/thirdhero.jpg" />
      </Reveal>
      <Reveal>
        <MenSection />
      </Reveal>
    </>
  );
}
