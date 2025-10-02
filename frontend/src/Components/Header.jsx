import { Link, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { useLogoutMutation } from "../slices/userApiSlice"
import { useGetcartQuery } from "../slices/cartApiSlice";
import { setCredentials } from "../slices/authSlice"
import { useEffect } from "react";
import { setcart } from "../slices/cartSlice";
import { useGetOrderQuery } from "../slices/orderSlice";

const Header = () => {
    const { userInfo } = useSelector((state) => state.auth)
    const { data: cartItems, isLoading, error } = useGetcartQuery(undefined, {
        skip: !userInfo,
    });
    const { data: orders } = useGetOrderQuery(undefined, {
        skip: !userInfo
    })
    const { cartItem } = useSelector((state) => state.cart)
    console.log("orderss", orders);


    const dispatch = useDispatch();
    const [logout] = useLogoutMutation();
    const navigate = useNavigate();



    const logoutHandler = async () => {
        try {
            await logout();
            dispatch(setCredentials(null));
            localStorage.removeItem("userInfo");
            navigate('/login');
        } catch (err) {
            console.log(err);

        }
    }


    useEffect(() => {
        dispatch(setcart(cartItems || []));
    }, [cartItems, dispatch]);

    if (isLoading) return <p>Loading..</p>
    if (error) return <p>{error?.data?.message || "Something went wrong"}</p>

    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="flex-1">
                <Link to="/" className="btn btn-ghost text-xl">Ecom</Link>
            </div>
            <div className="flex-none">
                <ul className="menu menu-horizontal px-1 flex gap-3 items-center">
                    <li className="bg-blue-500  rounded text-white text-center"><Link to="/cart">Cart ({cartItem.length})</Link></li>
                    <li className="bg-blue-500  rounded text-white text-center"><Link to="/order">Order ({orders.length})</Link></li>
                    {userInfo?.isAdmin && (
                        <>
                            <li className="hover:text-blue-500 font-semibold">
                                <Link to="/users">Users</Link>
                            </li>
                            <li className="hover:text-blue-500 font-semibold">
                                <Link to="/products">Products</Link>
                            </li>
                        </>
                    )}
                    <li>
                        {userInfo ? (
                            <details>
                                <summary>{userInfo.name}</summary>
                                <ul className="bg-base-100 rounded-t-none p-2">
                                    <li><a onClick={logoutHandler}>Logout</a></li>
                                    <li><a>light</a></li>
                                    <li><Link to="/profile">Profile</Link></li>
                                </ul>
                            </details>
                        ) : (
                            <li><Link to='/login'>login</Link></li>
                        )}
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Header