import React from 'react';
import { useWishlist } from "@/context/WishListContext"; 

const Payment = () => {
    const { paymentHistory } = useWishlist(); 

    return (
        <div className='flex flex-col justify-center items-center m-15 p-5'> 
            <h2 className='text-3xl mb-4'>Payment History</h2> 
            {paymentHistory.length === 0 ? (
                <p>No payment history available.</p>
            ) : (
                <table className='shadow-lg m-10'>
                    <thead>
                        <tr>
                            <th className='px-4 py-2'>Product Name</th> 
                            <th className='px-4 py-2'>Price</th> 
                        </tr>
                    </thead>
                    <tbody>
                        {paymentHistory.map((entry, index) => (
                            <tr key={index}>
                                <td className='px-4 py-2'>{entry.text}</td> 
                                <td className='px-4 py-2'>€{entry.price.toFixed(2)}</td> 
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default Payment;