import {authUser, registerUser, logout, getUserProfile, updateUserProfile, getUser, getUserById, updateUser, deleteUser} from '../controllers/userController.js'
import express from 'express';
import { admin, protect } from '../middleware/protectMiddleware.js';
const router = express.Router();

router.route('/').get(protect, admin, getUser).post(registerUser);
router.post('/logout', logout);
router.post('/login', authUser);
router.route('/profile').get(protect, getUserProfile).put(protect, updateUserProfile);
router.route('/:id').delete(protect, admin, deleteUser).put(protect, admin, updateUser).get(protect, admin, getUserById);

export default router;