import { Link } from "react-router-dom"
import Rating from "./Rating"


const Product = ({ product }) => {
    return (
        <Link to={`/product/${product._id}`}>
            <div className="card bg-base-100 w-96 hover:shadow-2xl transition-shadow delay-150 duration-300 ease-in-out">
                <figure>
                    <img
                        src={product.image}
                        alt={product.name} className="h-[340px] w-full object-cover" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{product.name}</h2>
                    <p className="line-clamp-2">{product.description}</p>
                    <div>
                        <Rating value={product.rating} text={product.numReviews} />
                    </div>
                    <h3 className="bg-[#fb641b] text-white py-1 rounded-3xl font-semibold text-lg w-[85px] text-center">₹{product.price}</h3>

                </div>
            </div>
        </Link>
    )
}

export default Product