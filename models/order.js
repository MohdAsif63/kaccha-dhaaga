const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const orderSchema = new Schema({
            customerName: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    email: {
        type: String
    },

    address: {
        type: String,
        required: true
    },

    city: {
        type: String,
        required: true
    },

    pincode: {
        type: String,
        required: true
    },

    product: {
    type: Schema.Types.ObjectId,
    ref: "Product",
    required: true
},

selectedSize: {
    type: String,
    required: true
},

quantity: {
    type: Number,
    required: true
},

price: {
    type: Number,
    required: true
},

totalPrice: {
    type: Number,
    required: true
},
paymentMethod: {
    type: String,
    default: "UPI"
},

paymentStatus: {
    type: String,
    default: "Pending"
},

    orderStatus: {
        type: String,
        enum: ["Pending Verification", "Confirmed", "Shipped", "Delivered", "Cancelled"],
        default: "Pending Verification"
    },

transactionId: {
    type: String,
    required: true
},

paymentScreenshot: {
    type: String,
    required: true
},

user: {
    type: Schema.Types.ObjectId,
    ref: "User",
},

isHidden: {
    type: Boolean,
    default: false
}

},{ timestamps: true });

module.exports = mongoose.model("Order", orderSchema);