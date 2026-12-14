const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default;
const Review = require("./review.js");
const Order = require("./order.js");

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true  
    },

    resetPasswordToken: String,
    resetPasswordExpires: Date,

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }
}, { timestamps: true });


userSchema.plugin(passportLocalMongoose, {
    usernameUnique: false,  
    usernameField: "username"  
});

userSchema.post("findOneAndDelete", async (user) => {
    if (user) {
        await Review.deleteMany({ author: user._id });
        await Order.deleteMany({ user: user._id });
    }
});

module.exports = mongoose.model("User", userSchema);