import { useEffect, useState } from "react";
import Product from "../Components/Product";
import { useGetProductsQuery } from "../slices/ProductSlice";

const Home = () => {

    const {data :products, error, isLoading } = useGetProductsQuery();

     if(isLoading) return <p>Loading...</p>
     if(error) return <p>ERROR: {error}</p>

    return (
        <>
            <h1 className="text-5xl my-10">All Products</h1>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((product) => (
                    <Product product={product} key={product._id}/>
                ))}
            </div>
        </>
    )
}

export default Home