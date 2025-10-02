import asyncHandler from "../middleware/asyncHandler.js";
import Cart from "../models/cartModel.js";


export const addCartItem = asyncHandler(async(req, res) =>{
    console.log("erer",req.body);
    
    const {name, category, brand, description, price, numReviews, countInStock, image, rating, user, qty} = req.body;

    const existing = await Cart.findOne({name});
    console.log(existing);
    
    if(existing){
        res.status(400);
        throw new Error("item already in cart")
    }
    const newCart = await Cart.create({
        name,
        user: req.user,
        category,
        description,
        countInStock,
        rating,
        image,
        brand,
        price,
        numReviews,
        qty
    });
    console.log(newCart);
    
    if(!newCart){
        res.status(404);
        throw new Error("Faild to add cart");
    }
    res.status(200).json(newCart);
});

export const getcartItem = asyncHandler(async(req, res) =>{
    const id = req.user._id;
    console.log(id);
    
    const cart = await Cart.find({user:id});
    if(!cart){
        res.status(400);
        throw new Error("Failed to get cartItem")
    };
    res.status(200).json(cart);
});

export const updateCart = asyncHandler(async(req, res)=>{
    
    const updatedCart = await Cart.findByIdAndUpdate(req.params.id, req.body, {new:true})
    
    if(!updatedCart){
        res.status(400)
        throw new Error("Something went wrong please thry later")
    }
    res.status(200).json(updatedCart);
})

export const deleteCart = asyncHandler(async(req, res)=>{
    const deletedCart = await Cart.findByIdAndDelete(req.params.id)
    console.log(deletedCart);
    
    if(!deletedCart){
        res.status(400);
        throw new Error("Something went wrong please thry later")
    }
    res.status(200).json(deletedCart);
})
