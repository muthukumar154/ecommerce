import { useParams, Link } from "react-router-dom"
import { useGetProductDetailQuery } from "../slices/ProductSlice";
import Rating from '../Components/Rating'
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
// import { setcart } from "../slices/cartSlice";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { useAddCartMutation } from "../slices/cartApiSlice";


const ProductDetail = () => {
    const { id: productId } = useParams();
    const dispatch = useDispatch();
    const [qty, setQty] = useState(1);
    const [addCart] = useAddCartMutation()
    const { data: product, error, isLoading } = useGetProductDetailQuery(productId);
    console.log(product);
    
    const cartHandler =async () => {
        await addCart({ ...product, qty }).unwrap();
        toast.success("item add to cart");
    }
    if (isLoading) return <p>Loading..</p>
    if (error) return <p>ERROR: {error}</p>


    // const[product, setProduct]= useState({})

    // useEffect(()=>{


    //     const fetchProduct = async()=>{
    //         const {data} = await axios.get(`http://localhost:5000/api/products/${id}`)
    //         console.log(data);

    //         setProduct(data)
    //     }
    //     fetchProduct();
    // },[id])



    return (
        <div>
            <div className="flex justify-end">
                <Link to="/" className="btn btn-neutral my-5 w-[150px]">Back</Link>
            </div>
            <div className="grid md:grid-cols-2 gap-10 shadow rounded-lg overflow-hidden mx-7">
                <div className="md:grid-cols-6 ">
                    <img className="w-[550px] h-[490px] object-contain" src={product.image} alt={product.name} />
                </div>
                <div className="md:grid-cols-6 flex items-center">
                    <div className="card">
                        <div className="card-body">
                            <h2 className="card-title font-bold text-2xl mb-2">
                                {product.name}
                            </h2>
                            <p className="mb-3">{product.description}</p>
                            <p className=" text-3xl font-bold mb-3">₹ {product.price}</p>
                            <div>
                                <Rating value={product.rating} text={product.numReviews} />
                            </div>
                            <p className={product.countInStock > 0 ? "bg-green-600 text-white w-[80px] py-1.5 text-center rounded-2xl font-bold my-3" : "bg-gray-200 w-[80px] py-1.5 text-center rounded-2xl font-bold my-3"}>{product.countInStock > 0 ? "In Stock" : "No Stock"}</p>
                            {product.countInStock > 0 && (
                                <div>
                                    <h4 className="mb-2 font-semibold">Qty:</h4>
                                    <form>
                                        <select defaultValue="Pick a color" className="select mb-2 " onChange={(e) => setQty(Number(e.target.value))}>
                                            {
                                                [...Array(product.countInStock).keys()].map(item => (
                                                    <option key={item + 1}>{item + 1}</option>
                                                ))
                                            }
                                        </select>
                                    </form>
                                </div>
                            )}
                            <div className="card-actions">
                                <button onClick={cartHandler} disabled={Number(product.countInStock === 0)} className="bg-[#fb641b] text-white font-semibold text-lg px-29 py-2.5 rounded-3xl cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed">Add to cart</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetail