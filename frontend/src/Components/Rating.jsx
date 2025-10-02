import { FaStar, FaStarHalfAlt, FaRegStar  } from "react-icons/fa";
import { useLocation } from "react-router-dom";

const Rating = ({value, text}) => {
    const location = useLocation();
    const isProductPage = location.pathname ==="/products"
  return (
    <div>
        <div className={`flex gap-x-3 items-center ${isProductPage ? "mt-0.5" : "mb-3"}`}>
            <span>
                {value >=1 ? <FaStar color="gold"/> : value >0.5 ? <FaStarHalfAlt color="gold"/> : <FaRegStar/>}
            </span>
            <span>
                {value >=2 ? <FaStar color="gold"/> : value >1.5 ? <FaStarHalfAlt color="gold"/> : <FaRegStar/>}
            </span>
            <span>
                {value >=3 ? <FaStar color="gold"/> : value >2.5 ? <FaStarHalfAlt color="gold"/> : <FaRegStar/>}
            </span>
            <span>
                {value >=4 ? <FaStar color="gold"/> : value >3.5 ? <FaStarHalfAlt color="gold"/> : <FaRegStar/>}
            </span>
            <span>
                {value >=5 ? <FaStar color="gold"/> : value >4.5 ? <FaStarHalfAlt color="gold"/> : <FaRegStar/>}
            </span>
        </div>
        <div className={`${isProductPage ? "text-sm" : ""} font-semibold`}>
            reviews : {text && text}
        </div>
    </div>
  )
}

export default Rating