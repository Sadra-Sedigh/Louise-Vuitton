import Link from "next/link";
import Image from "next/image";
import { useWishlist } from "@/context/WishListContext"; // Adjust the import path as needed
import { BiHeart, BiSolidHeart } from "react-icons/bi";

function Card({ image, text, link, price, wishlist }) {
  const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();
  
  // Constructing the item reference based on the props
  const item = { image, text, price, link };
  
  // Determine if the item is in the wishlist
  const isWished = wishlistItems.some((i) => i.link === item.link);

  const handleToggleWishlist = () => {
    if (isWished) {
      removeFromWishlist(item); // Remove if already wished
    } else {
      addToWishlist(item); // Add if not wished
    }
  };
  

  return (
    <div className="flex flex-col items-center justify-center gap-4 relative ">
      <div className="shadow-xl bg-linear-to-t from-white to-gray-300 md:h-90 h-60 rounded-sm">
        <Link href={link || "/"}>
          <Image
            src={image}
            alt={text}
            width={300}
            height={500}
            className="object-cover rounded-sm transition-transform duration-300 ease-in-out"
          />
        </Link>
      </div>
      <div>
        <p className={` ${wishlist ? "text-start" : "text-center"} text-md text-gray-600 font-light`}>{text}</p>
        <p className="text-sm text-gray-500">{price} {wishlist ? "€" : "" }</p>
      </div>
      {/* Conditional rendering of the heart */}
      {wishlist && (
        <button
          onClick={handleToggleWishlist}
          className="absolute right-3 cursor-pointer text-xl top-3"
        >
          {isWished ? <BiSolidHeart /> : <BiHeart />}
        </button>
      )}
    </div>
  );
}

export default Card;