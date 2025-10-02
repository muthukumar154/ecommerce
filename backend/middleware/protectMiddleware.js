import asyncHandler from "./asyncHandler.js";
import jwt from 'jsonwebtoken';
import User from "../models/userModel.js";

const protect = asyncHandler(async(req, res, next) =>{
    const token = req.cookies.jwt;

    if(!token){
        res.status(401);
        throw new Error("Not auth, no token");
    };

    try{
        const decoded = jwt.verify(token, "iutgihgiuwiureyf");
        console.log(decoded);
        req.user = await User.findById(decoded.userId).select("-password");
        console.log(req.user);
        
        next();
    }catch(err){
        res.status(401);
        throw new Error("Not auth, token failed")
    }
})

const admin = (req,res,next) =>{
    if(req.user && req.user.isAdmin){
        next();
    }else{
        res.status(401);
        throw new Error("Not authorize as admin")
    }
}

export {protect, admin}