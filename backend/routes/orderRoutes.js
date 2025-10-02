import express from "express"
import { protect } from '../middleware/protectMiddleware.js';
import { getAddress, addAddress, updateAddress, createPayment, verifyUPI, getOrders } from "../controllers/orderController.js";
const router = express.Router();

router.route("/").get(protect, getAddress).post(protect, addAddress);
router.route("/:id").put(protect, updateAddress)
router.post('/payment',protect, createPayment)
router.get('/payment',protect, getOrders)
router.post('/verify',protect, verifyUPI )
export default router;