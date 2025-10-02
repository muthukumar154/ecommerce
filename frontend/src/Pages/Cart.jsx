// import { setcart, removecartItem } from "../slices/cartSlice"
import { Link } from "react-router-dom";
import { FaCartShopping } from "react-icons/fa6";
import { BsCartXFill } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { useGetcartQuery, useUpdateCartMutation, useDeleteCartMutation } from "../slices/cartApiSlice";
import { useEffect, useMemo, useState } from "react";
import { updateCart } from "../../../backend/controllers/CartController";
const Cart = () => {
  const { data: cartItems, isLoading, error } = useGetcartQuery();
  const [updateCart] = useUpdateCartMutation()
  const [deleteCart] = useDeleteCartMutation()

  const updateCartHandler = async (item, qty) => {
    try {
      await updateCart({...item , qty}).unwrap();
    } catch (err) {
      console.log(err)
    }
  }

  const removecartHandler = async(id) => {
    try {
      await deleteCart(id).unwrap();
    } catch (err) {
      console.log(err)
    }
  }

  const subTotal = useMemo(() =>
    cartItems?.reduce((acc, item) => acc + item.qty, 0) || 0,
    [cartItems]
  );

  const shippingPrice = useMemo(() => {
    if (!cartItems || cartItems.length === 0) return 0;
    return cartItems.some(item => item.price <= 100) ? 20 : 0;
  })

  const GST = useMemo(() =>
    (cartItems?.reduce((acc, item) => acc + item.price * item.qty, 0) * 0.18).toFixed(2),
    [cartItems]
  );

  const total = useMemo(() => {
    const sum = cartItems?.reduce((acc, item) => acc + item.price * item.qty, 0) || 0;
    return (sum + parseFloat(GST) + shippingPrice).toFixed(2);
  }, [cartItems, GST, subTotal]);

  if (isLoading) return <p>Loading..</p>
  if (error) return <p>{error?.data?.message || "Something went wrong"}</p>

  return (

    <>
      <div className="container mx-auto mt-10 bg-transparent">
        <div className="flex justify-center items-center gap-2">
          <h1 className="text-4xl font-semibold">Our Cart</h1>
          <FaCartShopping size={31} />
        </div>
        {cartItems.length <= 0 ?
          (<div>
            <div className="bg-white mt-10 p-4 rounded">
              <div className="flex justify-center mb-2">
                <BsCartXFill size={55} />
              </div>
              <h1 className="text-lg font-semibold text-center mb-4">There is no cart item yet, continue shopping...</h1>
              <div className="flex justify-center">
                <Link to="/">
                  <button className="bg-blue-500 py-2 px-3 text-white text-lg font-semibold cursor-pointer rounded">back to Shop</button>
                </Link>
              </div>
            </div>
          </div>) :
          (<div className="grid md:grid-cols-3 gap-10 mt-10">
            <div className="md:col-span-2 space-y-5 bg-white shadow rounded p-2">
              {cartItems.map((item, index) => (
                <div key={item._id} className="grid grid-cols-3 gap-5" >
                  <div className="col-span-1">
                    <Link to={`/product/${item._id}`}>
                      <img className="w-full h-[250px] object-cover rounded" src={item.image} alt={item.name} />
                    </Link>
                  </div>
                  <div className="col-span-2 px-2 py-4">
                    <p className="text-xl font-medium mb-2">{item.name}</p>
                    <p className="text-gray mb-5">₹{item.price}</p>
                    {item.countInStock > 0 && (
                      <div className="flex gap-2 items-center">
                        <label htmlFor="quantity">Qty :</label>
                        <select
                          value={item.qty}
                          className="select select-xs w-[67px]"
                          onChange={(e) => updateCartHandler(item, Number(e.target.value))}
                        >
                          {
                            [...Array(item.countInStock).keys()].map((x) => (
                              <option key={x + 1} value={x + 1}>
                                {x + 1}
                              </option>
                            ))
                          }
                        </select>
                      </div>
                    )}
                    <button
                      className="cursor-pointer mt-8 text-right font-semibold text-lg hover:text-red-600"
                      onClick={() => removecartHandler(item._id)}
                    >Remove</button>
                  </div>
                  {cartItems.length === index + 1 ? null : (<div className="col-span-3 border border-gray-200"></div>)}
                </div>
              ))}
            </div>
            <div className="md:col-span-1">
              <div className="bg-white shadow rounded">
                <h1 className="text-xl font-semibold text-center py-3">Product Details</h1>
                <div className="col-span-3 border border-gray-200"></div>
                <div className="p-3">
                  <p className="text-md font-semibold mb-2 text-gray-600">Subtotal :  {subTotal} items
                  </p>
                  <p className="text-md font-semibold mb-2 text-gray-600">GST : ₹{GST}</p>
                  <p className="text-md font-semibold text-gray-600 mb-2">Shipping fee : {shippingPrice > 0 ? `₹${shippingPrice}` : "free"}</p>
                  <div className="col-span-3 border-1 border-dotted border-gray-200"></div>
                  <p className="text-xl font-semibold py-5">Total Amount :  ₹{total}</p>
                  <div className="col-span-3 border-1 border-dotted border-gray-200 mb-3"></div>
                  <Link to="/shipping">
                    <button className="bg-blue-500 text-white w-full py-2 rounded-lg mb-2 cursor-pointer">Proceed to Checkout</button>
                  </Link>
                </div>
              </div>
            </div>
          </div>)
        }
      </div>
    </>

  )
}

export default Cart