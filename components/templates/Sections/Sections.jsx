import Card from "../../UI/Card";
function Sections() {
  return (
    <div className="flex justify-center items-center mt-15 flex-col gap-5">
      <div>
        <h3 className="text-3xl text-nowrap text-center">
          Explore a Selection of the Maison's <br /> Creations
        </h3>
      </div>
      <div className="grid md:grid-cols-4 grid-cols-2 gap-10 px-10 md:px-0 ">
        <Card
          link="/womenhandbag"
          image="/Images/womenhandbag.webp"
          text="Women's Handbags"
          wishlist={false}
        />
        <Card
          link="/womenwallet"
          image="/Images/womenwallet.webp"
          text="Women's Small Leather Goods"
          wishlist={false}
        />
        <Card
          link="/womenaccessories"
          image="/Images/womenaccessory.webp"
          text="Women's Accessories"
          wishlist={false}
        />
        <Card
          link="/perfume"
          image="/Images/perfume.webp"
          text="Perfumes"
          wishlist={false}
        />
        <Card
          link="/menhandbag"
          image="/Images/menhandbag.webp"
          text="Men's Handbags"
          wishlist={false}
        />
        <Card
          link="/menwallet"
          image="/Images/menwallet.webp"
          text="Men's Small Leather Goods and Wallets"
          wishlist={false}
        />
        <Card
          link="/menaccessory"
          image="/Images/menaccesory.webp"
          text="Men's Accessories"
          wishlist={false}
        />
        <Card
          link="/menshoe"
          image="/Images/menshoe.webp"
          text="Men Shoes"
          wishlist={false}
        />
      </div>
    </div>
  );
}

export default Sections;
