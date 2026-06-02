import Button from "../../UI/Button";
import Card from "../../UI/Card";

function LeMonogram({addToWishlist}) {
  return (
    <div className="flex flex-col justify-center items-center gap-8">
      <div className="flex flex-col justify-center items-center gap-2">
        <p className="uppercase text-[0.7rem] font-thin text-black">Women</p>
        <h3 className="text-2xl">Le Monogram 130th Anniversary</h3>
      </div>
      <div className="grid md:grid-cols-4 grid-cols-2 gap-10 px-10 md:px-0">
        <Card
          image="/Images/leim1.avif"
          wishlist={true}
          text="Neverfull MM"
          price="1500"
          addToWishlist={addToWishlist}
          link="/1"
        />
        <Card
          image="/Images/leim2.avif"
          wishlist={true}
          text="Speedy Bandoulière 40"
          price="1750"
          addToWishlist={addToWishlist}
          link="/2"

        />
        <Card
          image="/Images/leim3.avif"
          wishlist={true}
          text="Alma PM"
          price="1700"
          addToWishlist={addToWishlist}
          link="/3"

        />
        <Card
          image="/Images/leim4.avif"
          wishlist={true}
          text="All In BB"
          price="2100"
          addToWishlist={addToWishlist}
          link="/4"

        />
      </div>
      <div className="flex justify-center items-center gap-5 mt-8 mb-15 w-full flex-col md:flex-row">
        <Button>Discover Hoyeon and the Neverfull</Button>
        <Button>Explore the Collections</Button>
      </div>
    </div>
  );
}

export default LeMonogram;
