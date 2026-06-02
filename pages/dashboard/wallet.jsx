import { useState } from "react";

const Wallet = ({ balance, setBalance }) => {
  const [showModal, setShowModal] = useState(false);
  const [amountToAdd, setAmountToAdd] = useState("");

  const handleAddFunds = (e) => {
    e.preventDefault(); // Prevent default form submission
    const amount = parseFloat(amountToAdd); // Convert input to number
    
    if (!isNaN(amount) && amount > 0) {
      // Update balance and close modal if input is valid
      setBalance((prev) => prev + amount); // Use passed setBalance function to update balance
      setAmountToAdd(""); // Clear input field
      setShowModal(false); // Close modal
    } else {
      alert("Please enter a valid amount."); // Alert for invalid input
    }
  };

  return (
    <div className='bg-white m-20 shadow-lg rounded-md px-2 py-2 w-70'>
      <div className='flex justify-between items-center py-2 px-2'>
        <p>Wallet</p>
        <button 
          className='bg-slate-950 text-white rounded-sm px-3 py-1'
          onClick={() => setShowModal(true)} // Show modal on click
        >
          Add +
        </button>
      </div>
      <div className='flex justify-between items-center py-2 px-2'>
        <p>Stock</p>
        <p>{balance}</p> {/* Display current balance */}
      </div>

      {/* Modal for adding funds */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-40">
          <div className="bg-white rounded-md p-5 w-80">
            <h2 className="text-xl mb-4">Add Funds</h2>
            <form onSubmit={handleAddFunds}>
              <input
                type="number"
                value={amountToAdd}
                onChange={(e) => setAmountToAdd(e.target.value)}
                className="border rounded-md p-2 w-full mb-4"
                placeholder="Enter amount"
                required
              />
              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setShowModal(false)} // Close modal
                  className='bg-white text-black border rounded-sm px-3 py-1'
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className='bg-slate-950 text-white rounded-sm px-3 py-1'
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Wallet;