import { useEffect } from "react"
import { useCreateOrderMutation } from "../slices/orderSlice";
import { useSelector } from "react-redux";

const RazorPay = ({ price, isDisable }) => {
    const { selectedAddress } = useSelector((state) => state.address)
    const { cartItem } = useSelector((state) => state.cart)
    // console.log("hii", selectedAddress, cartItem);

    const [createOrder] = useCreateOrderMutation()
    useEffect(() => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;
        document.body.appendChild(script);
    }, [])

    const razorpay = async () => {
        try {
            let lastOrder; 

            for (const item of cartItem) {
                lastOrder = await createOrder({
                    name: item.name,
                    price: item.price * 100,
                    currency: "INR",
                    qty: item.qty,
                    deliveryAddress: selectedAddress.address,
                    mode: "online"
                }).unwrap();
            }

            if (!lastOrder) return;

            const option = {
                key: "rzp_test_RHx44GtSh8SQ8q",
                amount: price * 100,
                currency: "INR",
                name: "My Shop",
                description: "Test Transaction",
                order_id: order.orderId,
                handler: function (response) {
                    alert("Payment successful! ID: " + response.razorpay_payment_id);
                },
                prefill: {
                    name: selectedAddress.name,
                    email: "test@example.com",
                    contact: selectedAddress.phoneno,
                },
                theme: {
                    color: "#3399cc",
                },
                config: {
                    display: {
                        blocks: {
                            upi: {
                                name: "Pay via UPI",
                                instruments: [{ method: "upi" }],
                            },
                        },
                        sequence: ["block.upi", "block.card", "block.netbanking"],
                        preferences: { show_default_blocks: true },
                    },
                },
            }

            const razor = new window.Razorpay(option);
            razor.open()
        } catch (err) {
            console.log(err);

        }

    }
    return (
        <button
            disabled={isDisable}
            onClick={razorpay}
            className='w-full py-1 bg-[#ffc200] text-black font-semibold mt-4 disabled:bg-gray-200 disabled:cursor-not-allowed'
        >
            Pay {Math.round(price)}
        </button>
    )
}

export default RazorPay