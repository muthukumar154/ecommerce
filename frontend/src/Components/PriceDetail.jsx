import { useMemo } from 'react';
import { useSelector } from 'react-redux';

const PriceDetail = () => {
    
    const { cartItem } = useSelector((state) => state.cart);

    const totalPrice = useMemo(() => {
        if (!cartItem || cartItem.length === 0) return 0;

        const sum = cartItem.reduce((acc, item) => acc + item.price * item.qty, 0);

        const gst = parseFloat((sum * 0.18).toFixed(2));

        const shipPrice = cartItem.some((item) => item.price <= 100) ? 20 : 0;

        return parseFloat((sum + gst + shipPrice).toFixed(2));
    }, [cartItem]);

    return (
        <>
            <h1 className="text-lg font-semibold text-gray-500 px-5 mb-3">Price Detail</h1>
            <div className="border border-gray-300 w-full"></div>
            <div className="flex justify-between py-2.5 px-5 mt-3">
                <span className="text-lg">Price ({cartItem.length}items)</span>
                <span className="text-lg">{Math.round(totalPrice)}</span>
            </div>
            <div className="flex justify-between py-2.5 px-5 mb-1">
                <span className="text-lg">Platform Fee</span>
                <span className="text-lg">₹20</span>
            </div>
            <div className="px-5">
                <div className="border border-dashed border-gray-300 w-full"></div>
            </div>
            <div className="flex justify-between py-4 px-5 mb-1">
                <span className="text-xl font-semibold">Total Payable</span>
                <span className="text-xl font-semibold">{Math.round(totalPrice) + 20}</span>
            </div>
            <div className="px-5">
                <div className="border border-dashed border-gray-300 w-full"></div>
            </div>
        </>
    )
}

export default PriceDetail