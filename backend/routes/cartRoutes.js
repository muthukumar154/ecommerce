import express from 'express';
import { protect } from '../middleware/protectMiddleware.js';
import { addCartItem, getcartItem, updateCart, deleteCart } from '../controllers/CartController.js';
addCartItem
const router = express.Router();

router.get('/', protect, getcartItem);
router.post('/', protect, addCartItem);
router.put('/:id', protect, updateCart);
router.delete('/:id', protect, deleteCart);

export default router;