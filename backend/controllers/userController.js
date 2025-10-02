import asyncHandler from "../middleware/asyncHandler.js";
import User from '../models/userModel.js'
import jwt from 'jsonwebtoken'

const authUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
        const token = jwt.sign({ userId: user._id }, "iutgihgiuwiureyf", { expiresIn: "7d" });
        res.cookie("jwt", token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 30 * 24 * 60 * 60 * 10000
        })
        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin
        })
    } else {
        res.status(401);
        throw new Error("Invaild email or password")
    }
});

const registerUser = asyncHandler(async (req, res) => {
    console.log(req.body);

    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        res.status(400);
        throw new Error("User already exist");
    }
    const user = await User.create({
        name,
        email,
        password
    });
    if (user) {
        const token = jwt.sign({ userId: user._id }, "iutgihgiuwiureyf", { expiresIn: "7d" });
        res.cookie("jwt", token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 30 * 24 * 60 * 60 * 10000
        });
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin
        })
    } else {
        res.status(400);
        throw new Error("Invaild user data")
    }
});

const logout = asyncHandler(async (req, res) => {
    res.cookie("jwt", "", {
        httpOnly: true,
        expire: new Date(0)
    });
    res.status(200).json({ message: "Logged out successfully" })
});

const getUserProfile = asyncHandler(async (req, res) => {
    const id = req.user._id;

    const user = await User.findById(id);
    console.log(user);

    if (!user) {
        res.status(400);
        throw new Error("No User Found");

    } else {
        res.status(200).json(user)
    }
});

const updateUserProfile = asyncHandler(async (req, res) => {
    const id = req.user._id;
    console.log(req.user);
    console.log(req.body);

    const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true })
    console.log(updatedUser);

    if (updatedUser) {
        res.status(200).json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            isAdmin: updatedUser.isAdmin,
        });
    } else {
        res.status(400)
        throw new Error("Something went wrong to update user")
    }
});

const getUser = asyncHandler(async (req, res) => {
    const users = await User.find()
    if (!users) {
        res.status(404);
        throw new Error("No user Found")
    } else {
        res.status(200).json(users)
    }
});

const getUserById = asyncHandler(async (req, res) => {
    res.send("get user by id")
});

const deleteUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);
    console.log(user);
    if (user.isAdmin) {
        res.status(400);
        throw new Error("Admin cannot be deleted")
    }

    const result = await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "user deleted successfully" })

});

const updateUser = asyncHandler(async (req, res) => {
    const updateduser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if(updateduser){
        res.status(200).json(updateduser)
    }else{
        res.status(400);
        throw new Error("Something went wrong")
    }
});

export { authUser, registerUser, logout, getUserProfile, updateUserProfile, getUser, getUserById, updateUser, deleteUser }