import React, { useState } from "react";
import Card from "../../components/UI/Card";
import { useWishlist } from "@/context/WishListContext";

function Wishlist({ balance, setBalance }) {
  const { wishlistItems, removeFromWishlist , addPaymentHistory } = useWishlist(); // Make sure to add a removeItem function in your context
  const [errorModal, setErrorModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);

  const handleCheckout = (price, item , text) => {
    const normalizedPrice = price
      .replace("€", "")
      .replace(/\./g, "")
      .replace(",", ".")
      .trim();
    const formattedPrice = parseFloat(normalizedPrice);

    if (!isNaN(formattedPrice) && balance >= formattedPrice) {
      console.log("Successful checkout!");
      setBalance((prevBalance) => prevBalance - formattedPrice);

      // Update payment history
      addPaymentHistory(text, formattedPrice); // Add this line (assuming addPaymentHistory is available)

      removeFromWishlist(item); // Remove the item
      setSuccessModal(true);
    } else {
      setErrorModal(true);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
      {wishlistItems.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        wishlistItems.map((item, index) => (
          <div
            key={index}
            className="flex flex-col justify-center items-center gap-4 w-full"
          >
            <Card
              image={item.image}
              text={item.text}
              link={item.link}
              price={item.price}
              wishlist={true}
            />
            <button
              className="bg-slate-950 text-white px-6 py-2 rounded-sm"
              onClick={() => handleCheckout(item.price, item.link , item.text)}
            >
              Checkout
            </button>
          </div>
        ))
      )}

      {errorModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-40">
          <div className="bg-white rounded-md p-5 w-80">
            <h2 className="text-xl mb-4">Error</h2>
            <p>Not enough money in the wallet.</p>
            <button
              onClick={() => setErrorModal(false)}
              className="bg-white text-black border rounded-sm px-3 py-1"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {successModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-40">
          <div className="bg-white rounded-md p-5 w-80">
            <h2 className="text-xl mb-4">Success</h2>
            <p>Your purchase was successful!</p>
            <button
              onClick={() => setSuccessModal(false)}
              className="bg-white text-black border rounded-sm px-3 py-1"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Wishlist;
