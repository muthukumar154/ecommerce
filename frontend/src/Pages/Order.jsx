import React, { useState } from 'react'
import { BsCartXFill } from "react-icons/bs";
import { useGetOrderQuery } from '../slices/orderSlice'
import { Link } from 'react-router-dom';
const Order = () => {
  const { data: orders, isLoading, error } = useGetOrderQuery();
  
  if (isLoading) return <p>Loading..</p>
  if (error) return <p>{error?.data?.message || "Something went wrong"}</p>
  return (
    <div className='mt-10'>
      {orders.length <= 0 ?
        (<div>
          <div className="bg-white mt-10 p-4 rounded">
            <div className="flex justify-center mb-2">
              <BsCartXFill size={55} />
            </div>
            <h1 className="text-lg font-semibold text-center mb-4">There is no order item yet, continue shopping...</h1>
            <div className="flex justify-center">
              <Link to="/">
                <button className="bg-blue-500 py-2 px-3 text-white text-lg font-semibold cursor-pointer rounded">back to Shop</button>
              </Link>
            </div>
          </div>
        </div>) :
        (
          <div>
            {orders.map((order) => (
              <div className='w-full bg-white flex justify-between mb-4 border border-gray-200 rounded-md overflow-hidden pe-18'>
                <div className='flex gap-6'>
                  <img
                    className='w-[150px] h-[150px] object-cover'
                    src={order.image}
                    alt={order.name}
                  />
                  <div className='flex-col mt-5'>
                    <p className='text-gray-500 text-sm'>orderId: {order.orderId}</p>
                    <h3>{order.name}</h3>
                    <p className='text-sm'>Ordered on {new Date(order.orderDate).toLocaleDateString("en-Us", { month: "short", day: "numeric", year: "numeric" })}</p>
                  </div>
                </div>
                <div className='text-lg mt-9'>
                  <span>₹{order.price}</span>
                </div>
                <div className='text-lg mt-9'>
                  <p className='text-sm text-gray-500'>Your item has been delivered</p>
                  <div className='flex gap-2 items-center'>
                    <div className='w-[10px] h-[10px] bg-green-500 rounded-full'></div>
                    <h3 className='font-semibold'>{new Date(order.deliveryDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</h3>
                  </div>
                </div>
              </div>
            ))
            }
          </div>
        )
      }
    </div>
  )
}

export default Order