import Address from "../models/addressModel.js";
import asyncHandler from "../middleware/asyncHandler.js";
import razorpay from "../config/razorpay.js";
import Order from "../models/orderModel.js";

const getAddress = asyncHandler(async (req, res) => {

    const id = req.user._id;

    const addresses = await Address.find({ user: id });
    if (addresses) {
        res.status(200).json(addresses)
    } else {
        res.status(400);
        throw new Error("No address found")
    }

});

const addAddress = asyncHandler(async (req, res) => {

    const { name, phoneno, address, pincode, city, state, user, landmark, alternateNo, label } = req.body;
    const newAddress = await Address.create({
        name,
        phoneno,
        address,
        pincode,
        city,
        state,
        user: req.user._id,
        landmark,
        alternateNo,
        label
    });
    if (newAddress) {
        res.status(201).json(newAddress)
    } else {
        res.status(400);
        throw new Error("Something went worng, please try again later")
    }

});

const updateAddress = asyncHandler(async (req, res) => {

    const updatedAddress = await Address.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (updatedAddress) {
        res.status(200).json(updatedAddress)
    } else {
        res.status(400);
        throw new Error("Something went worng, please try again later")
    }
})

const verifyUPI = asyncHandler(async (req, res) => {
    const { UPI } = req.body;
    if (!UPI) {
        res.status(400);
        throw new Error("No UPI ID provided")
    }
    const regex = /^[0-9A-Za-z.\-_]{2,256}@[A-Za-z]{2,64}$/;
    const isValid = regex.test(UPI)
    if (!isValid) {
        res.status(400);
        throw new Error("Not verified")
    }
    res.status(200).json({ message: "verified" })
})

const createPayment = asyncHandler(async (req, res) => {

    const { price, currency, name, qty, deliveryAddress, mode, image } = req.body;
    console.log("reqbody", req.body);

    let order = {};
    if (mode === "online") {
        const options = {
            amount: price,
            currency: currency || "INR",
            receipt: "ord_rcptid_" + Date.now(),
            payment_capture: 1
        };
        order = await razorpay.orders.create(options);

        if (!order) {
            res.status(400);
            throw new Error("Failed to create payment");
        }
    }
    const orderDate = new Date();
    // console.log("orderdates", orderDate.getDate());

    const deliveryDate = new Date(orderDate);
    // console.log("dldate", deliveryDate);
    deliveryDate.setDate(orderDate.getDate() + 7);
    const createOrder = await Order.create({
        user: req.user._id,
        name,
        qty,
        image,
        price,
        deliveryAddress,
        deliveryDate,
        orderDate,
        orderId:`order_${Date.now()}`,
        receipt:`recpt_${Date.now()}`
    })
    console.log(createOrder);

    if (!createOrder) {
        res.status(400);
        throw new Error("Failed to create order")
    }
    res.status(200).json(createOrder)
})

const getOrders = asyncHandler(async (req, res) => {

    const orders = await Order.find({ user: req.user._id });
    if (!orders) {
        res.status(400);
        throw new Error("Failed to fetch order")
    }
    res.status(200).json(orders);

})

export { getAddress, addAddress, updateAddress, createPayment, verifyUPI, getOrders }