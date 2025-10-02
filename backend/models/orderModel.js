import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    name: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    qty: {
        type: Number,
        required: true
    },
    orderDate: {
        type: Date,
        required: true
    },
    deliveryDate: {
        type: Date,
        required: true
    },
    orderId: {
        type: String,
        required: true
    },
    receipt: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    deliveryAddress: {
        type: String,
        required: true
    }
}, {
    timestamps: true
})

const Order = mongoose.model("Order", orderSchema);
export default Order