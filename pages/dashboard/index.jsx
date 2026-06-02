import { useState , useEffect } from "react";
import Wishlist from "./wishlists"; // Adjust the import according to your directory structure
import Wallet from "./wallet";
import Payment from "./payment";
import AccountHistory from "./account";

function Dashboard() {
  const [balance, setBalance] = useState(0);
  useEffect(() => {
    const storedBalance = localStorage.getItem("wishlist");
    if (storedBalance !== null) {
      setBalance(parseFloat(storedBalance));
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("walletBalance", balance);
  }, [balance]);
  const [activeComponent, setActiveComponent] = useState("wallet");

  const renderComponent = () => {
    switch (activeComponent) {
      case "wishlist":
        return <Wishlist  balance={balance} setBalance={setBalance} />;
      case "wallet":
        return <Wallet balance={balance} setBalance={setBalance} />;
      case "account":
        return <AccountHistory />;
      case "payment":
        return <Payment />;
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="flex justify-center items-center gap-2 mt-12">
        <button
          onClick={() => setActiveComponent("wishlist")}
          className={`${activeComponent === "wishlist" ? "bg-gray-200" : "bg-white"} px-2 py-1 rounded-sm`}
        >
          Wishlist
        </button>
        <button
          onClick={() => setActiveComponent("wallet")}
          className={`${activeComponent === "wallet" ? "bg-gray-200" : "bg-white"} px-2 py-1  rounded-sm `}
        >
          Wallet
        </button>
        <button
          onClick={() => setActiveComponent("account")}
          className={`${activeComponent === "account" ? "bg-gray-200" : "bg-white"} px-2 py-1 rounded-sm `}
        >
          Account
        </button>
        <button
          onClick={() => setActiveComponent("payment")}
          className={`${activeComponent === "payment" ? "bg-gray-200" : "bg-white"} px-2 py-1 rounded-sm `}
        >
          Payment History
        </button>
      </div>
      <div>{renderComponent()}</div>
    </div>
  );
}

export default Dashboard;
