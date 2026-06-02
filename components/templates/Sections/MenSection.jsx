import Button from "../../UI/Button";
import Card from "../../UI/Card";

function MenSection() {
  return (
    <div className="flex flex-col justify-center items-center gap-8">
      <div className="flex flex-col justify-center items-center gap-2">
        <p className="uppercase text-[0.7rem] font-thin text-black">MEN</p>
        <h3 className="text-2xl">Spring-Summer 2026</h3>
      </div>
      <div className="grid md:grid-cols-4 grid-cols-2 gap-10 px-10 md:px-0">
        <Card
          image="/Images/men1.avif"
          wishlist={true}
          text="LV Whisper Pendant"
          price="750"
          link="/5"
        />
        <Card
          image="/Images/men2.avif"
          wishlist={true}
          text="LV Tilted Sneaker"
          link="/6"
          price="1200"
        />
        <Card
          image="/Images/men3.avif"
          wishlist={true}
          text="Pocket Organizer"
          link="/7"
          price="410"
        />
        <Card
          image="/Images/men4.avif"
          wishlist={true}
          text="LV Heritage Square Sunglasses"
          link="/8"
          price="450"
        />
      </div>
      <div className="flex justify-center items-center gap-5 mt-8 mb-15 w-full flex-col md:flex-row">
        <Button>Discover the Latest Creations</Button>
      </div>
    </div>
  );
}

export default MenSection;
