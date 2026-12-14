
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const productSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    category: {
        type: String,
        enum: ["Salwar Suit", "Farshi", "Lehenga", "Garara"],
        required: true
    },

    images: [
    {
        url: String,
        filename: String
    }
],

    sizes: {
    type: [String],
    enum: ["XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL", "5XL"],
    required: true
    },

    stock: {
        type: Boolean,
        default: true
    },

    isFeatured: {
        type: Boolean,
        default: false
    },

    isActive: {
        type: Boolean,
        default: true
    },

    reviews:[
        {
            type: Schema.Types.ObjectId,
            ref: "Review"
        }
    ],
});

productSchema.post("findOneAndDelete", async (product) => {
    if (product) {
        await Review.deleteMany({
            _id: { $in: product.reviews }
        });
    }
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
