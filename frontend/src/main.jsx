import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
} from "react-router-dom";
import Home from './Pages/Home.jsx';
import Cart from './Pages/Cart.jsx';
import Login from './Pages/Login.jsx';
import Profile from './Pages/Profile.jsx';
import Users from './Pages/Users.jsx'
import ProductDetail from './Pages/ProductDetail.jsx';
import { store } from './store.js';
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast';
import 'react-toastify/dist/ReactToastify.css';
import Products from './Pages/Products.jsx';
import Shipping from './Pages/Shipping.jsx';
import Payment from './Pages/Payment.jsx';
import Order from './Pages/Order.jsx';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="/" index={true} element={<Home />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/shipping" element={<Shipping />} />
      <Route path="/users" element={<Users />} />
      <Route path="/order" element={<Order />} />
      <Route path="/products" element={<Products />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/payment" element={<Payment />} />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />
    <Toaster />
  </Provider>
)
