import React, { createContext, useContext, useState, useEffect } from "react";

const WishListContext = createContext();

export const WishListProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState(() => {
    // Retrieve initial wishlist items from localStorage if window is defined
    if (typeof window !== "undefined") {
      const savedWishlist = localStorage.getItem("wishlistItems");
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    }
    return [];
  });
  


   const [paymentHistory, setPaymentHistory] = useState(() => {
    // Retrieve initial wishlist items from localStorage if window is defined
    if (typeof window !== "undefined") {
      const savedPayment = localStorage.getItem("paymentHistory");
      return savedPayment ? JSON.parse(savedPayment) : [];
    }
    return [];
  });

  // Effect to update localStorage whenever wishlistItems change
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
    }
  }, [wishlistItems]); // Dependency array includes wishlistItems

    useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("paymentHistory", JSON.stringify(paymentHistory));
    }
  }, [paymentHistory]); // Dependency array includes wishlistItems

  const addToWishlist = (item) => {
    if (!wishlistItems.some((i) => i.link === item.link)) {
      setWishlistItems((prev) => [...prev, item]);
    }
  };

  const removeFromWishlist = (item) => {
    setWishlistItems((prev) => prev.filter((i) => i.link !== item.link));
  };

  // Method to add an entry to payment history
  const addPaymentHistory = (productText, productPrice) => {
    setPaymentHistory((prevHistory) => [
      ...prevHistory,
      { text: productText, price: productPrice }
    ]);
  };

  // Provide the values to the context
  return (
    <WishListContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        paymentHistory,
        addPaymentHistory, // Expose the addPaymentHistory method
      }}
    >
      {children}
    </WishListContext.Provider>
  );
};

export const useWishlist = () => useContext(WishListContext);