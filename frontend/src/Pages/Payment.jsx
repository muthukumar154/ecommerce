import PriceDetail from '../Components/PriceDetail'
import { FaRegCreditCard } from "react-icons/fa";
import { BsCashCoin } from "react-icons/bs";
import { SiTicktick } from "react-icons/si";
import { useState } from 'react';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useCreateOrderMutation, useGetOrderQuery, useVerifyUpiMutation } from '../slices/orderSlice';
import RazorPay from '../Components/RazorPay';

const Payment = () => {
    const { cartItem } = useSelector((state) => state.cart);
    const { selectedAddress } = useSelector((state) => state.address)
    const [createOrder] = useCreateOrderMutation();
    const { refetch } = useGetOrderQuery(undefined, { skip: true })
    const [isDisable, setIsDisable] = useState(true)
    const [error, setError] = useState(false)
    const [upi, setUpi] = useState("")
    const [selectedMethod, setSelectedMethod] = useState("cod");
    const [showPopUp, setShowPopup] = useState(false);
    const [verifyUpi] = useVerifyUpiMutation();

    const handleOrderPlaced = async () => {
        try {

            for (const item of cartItem) {
                const order = await createOrder({
                    name: item.name,
                    price: item.price,
                    currency: "INR",
                    qty: item.qty,
                    image: item.image,
                    deliveryAddress: selectedAddress.address,
                    mode: "COD"
                }).unwrap()
                setShowPopup(true);
                await refetch();
            }
            setTimeout(() => {
                setShowPopup(false);
            }, 3000);
        } catch (err) {
            console.log(err);
        }
    };
    const handleError = () => {
        setError(true);
        setTimeout(() => {
            setError(false)
        }, 1000)
    }
    const handleVerify = async () => {
        try {
            await verifyUpi({ UPI: upi }).unwrap();
            setIsDisable(false)
        } catch (err) {
            console.log(err)
            if (err.data.message) {
                handleError()
            }

        }
    }
    const totalPrice = useMemo(() => {
        if (!cartItem || cartItem.length === 0) return 0;

        const sum = cartItem.reduce((acc, item) => acc + item.price * item.qty, 0);

        const gst = parseFloat((sum * 0.18).toFixed(2));

        const shipPrice = cartItem.some((item) => item.price <= 100) ? 20 : 0;

        return parseFloat((sum + gst + shipPrice).toFixed(2));
    }, [cartItem]);
    return (
        <div className='bg-white shadow mt-10 relative'>
            <h2 className='text-lg font-semibold py-5 px-10'>Complete payment</h2>
            <div className='grid grid-cols-2 px-4 pb-7 gap-3'>
                <div className="col-span-1 border-2 border-solid border-gray-200 rounded-2xl overflow-hidden bg-gray-50">
                    <div className='grid grid-cols-2'>
                        <div className="col-span-1">
                            <button
                                onClick={() => setSelectedMethod("upi")}
                                className={`flex items-center w-full text-left ${selectedMethod === "upi" ? "bg-gray-100" : "bg-white"}`}
                            >
                                <div className='w-[50px] flex justify-center'>
                                    <div className='w-70px border-2 border-black text-xs px-0.5 font-bold'>UPI</div>
                                </div>
                                <div className='p-4 w-full'>
                                    <h4 className='text-md font-semibold mb-1'>UPI</h4>
                                    <p className='mb-2'>Pay by any UPI app</p>
                                </div>
                            </button>
                            <div className='bg-gray-200 h-[1px]'></div>
                            <button
                                onClick={() => setSelectedMethod("cod")}
                                className={`flex items-center w-full text-left ${selectedMethod === "cod" ? "bg-gray-100" : "bg-white"}`}
                            >
                                <div className='w-[50px] flex justify-center'>
                                    <BsCashCoin size={25} />
                                </div>
                                <div className='p-6 w-full'>
                                    <h4 className='text-md font-semibold mb-1'>Cash on Delivery</h4>
                                </div>
                            </button>
                            <div className='bg-gray-200 h-[1px]'></div>
                            <button
                                onClick={() => setSelectedMethod("card")}
                                className={`flex items-center w-full text-left ${selectedMethod === "card" ? "bg-gray-100" : "bg-white"}`}
                            >
                                <div className='w-[50px] flex justify-center'>
                                    <FaRegCreditCard size={22} />
                                </div>
                                <div className='p-6 w-full'>
                                    <h4 className='text-md font-semibold mb-1'>Credit Card</h4>
                                </div>
                            </button>
                        </div>
                        <div className="col-span-1 p-3">
                            {selectedMethod === "card" && (
                                <div className="bg-white p-3">
                                    <label className='block mb-1'>Card Number</label>
                                    <input
                                        type="tel"
                                        placeholder='XXXX XXXX XXXX XXXX'
                                        className='border border-black w-full py-1 px-3'
                                    />
                                    <div className="flex gap-4">
                                        <div className="flex flex-col  mt-5">
                                            <label className="mb-1">Valid Thru</label>
                                            <input
                                                type="tel"
                                                placeholder=''
                                                className='border border-black py-1 px-3 w-[120px]'
                                            />
                                        </div>
                                        <div className="flex flex-col  mt-5">
                                            <label className="mb-1">Valid Thru</label>
                                            <input
                                                type="tel"
                                                placeholder=''
                                                className='border border-black py-1 px-3 w-[120px]'
                                            />
                                        </div>
                                    </div>
                                    <button className='w-full py-1 bg-[#ffc200] text-black font-semibold mt-4'>Pay</button>
                                </div>
                            )}

                            {selectedMethod === "cod" && (
                                <div className="bg-white p-3">
                                    <p className="text-xs">Due to handling costs, a nominal fee of ₹20 will be charged for orders placed using this option. Avoid this fee by paying online now.</p>
                                    <button
                                        className='w-full py-1 bg-[#ffc200] text-black font-semibold mt-4 mb-1'
                                        onClick={handleOrderPlaced}
                                    >
                                        Place Order
                                    </button>
                                </div>
                            )}

                            {selectedMethod === "upi" && (
                                <div className="bg-white p-3">
                                    <label className='block mb-1'>UPI ID</label>
                                    <div className='flex gap-2'>
                                        <input
                                            type="tel"
                                            value={upi}
                                            placeholder='Enter your UPI ID'
                                            className='border border-black py-1 px-3 w-3/4'
                                            onChange={(e) => setUpi(e.target.value)}
                                        />
                                        <button
                                            className='bg-blue-500 text-white px-2.5 rounded'
                                            onClick={handleVerify}
                                        >
                                            verify
                                        </button>
                                    </div>
                                    {error && (
                                        <p className='text-red-500'>Invalid UPI</p>
                                    )}
                                    <RazorPay price={totalPrice} isDisable={isDisable} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="col-span-1 px-9">
                    <div className='bg-blue-50 py-4 rounded-md'>
                        <PriceDetail />
                    </div>
                </div>
            </div>

            {showPopUp && (
                <div className='fixed inset-0 flex justify-center items-center bg-opacity-0 z-50'>
                    <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                        <h2 className="text-lg font-semibold mb-3">🎉 Order Placed Successfully!</h2>
                        <div className="flex justify-center mb-3">
                            <SiTicktick color='green' size={30} />
                        </div>
                        <button
                            onClick={() => setShowPopup(false)}
                            className="bg-[#ffc200] px-4 py-1 font-semibold"
                        >
                            OK
                        </button>
                    </div>
                </div>
            )}
        </div >
    )
}

export default Payment