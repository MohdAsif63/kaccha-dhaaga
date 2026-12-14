const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utills/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const { isLoggedIn } = require("../middleware.js");
const Order = require("../models/order.js");
const sendEmail = require("../utills/sendEmail.js");

router.get("/signup", (req, res) => {
    res.render("users/signup.ejs", { redirectUrl: req.query.redirect || "" });
});


router.post("/signup", wrapAsync(async (req, res, next) => {
    const { username, email, password } = req.body;
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
        req.flash("error", "Email already registered!");
        return res.redirect("/signup");
    }

    const newUser = new User({ email, username });
    await newUser.setPassword(password);

    await newUser.save();
    let redirectUrl = req.body.redirect || req.session.redirectUrl || "/";
    
    if (req.session.redirectUrl) {
        delete req.session.redirectUrl;
    }

    req.login(newUser, (err) => {
        if (err) return next(err);

        req.flash("success", "Welcome to Kaccha Dhaaga!");
        res.redirect(redirectUrl);
    });
}));



router.get("/login", (req, res) => {
    res.render("users/login.ejs", { redirectUrl: req.query.redirect || "" });
});


// Login Route
router.post("/login",
    saveRedirectUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
    async (req, res) => {
        req.flash("success", "Welcome back to Kaccha Dhaaga!");
        
        res.redirect(res.locals.redirectUrl || "/"); 
    }
);


// Logout Route
router.get("/logout", (req, res, next) => {
    const redirectUrl = req.user?.role === "admin"
    ? "/"
    : (req.get("Referer") || "/");

    req.logout((err) => {
        if (err) {
            return next(err);
        }

        req.flash("success", "You are logged out!");
        res.redirect(redirectUrl);
    });
});

// My Orders 
router.get("/myorders", isLoggedIn, async (req, res) => {
    const orders = await Order.find({
        user: req.user._id,
        isHidden: false 
    }).populate("product").sort({ createdAt: -1 });

    res.render("users/myOrders.ejs", { orders });
});


// My Order Details
router.get("/myorders/:orderId", isLoggedIn, async (req, res) => {
    const { orderId } = req.params;

    const order = await Order.findOne({
        _id: orderId,
        user: req.user._id
    }).populate("product");

    if (!order) {
        req.flash("error", "Order not found!");
        return res.redirect("/myorders");
    }

    res.render("users/orderDetails.ejs", { order });
});


// Track Order Page 
router.get("/track-order", (req, res) => {
    res.render("users/trackOrder.ejs", { order: null, error: null });
});



router.get("/track-order", (req, res) => {
    res.render("users/trackOrder.ejs", { order: null, error: null });
});

// Track Order 
router.post("/track-order", async (req, res) => {
    let { orderId } = req.body;

    if (orderId) {
        orderId = orderId.trim();
        if (orderId.startsWith('#')) {
            orderId = orderId.slice(1);
        }
    }

    try {
        let order;

        if (orderId.length === 6) {
            const allOrders = await Order.find({}).populate("product");
            
            order = allOrders.find(o => 
                o._id.toString().slice(-6).toUpperCase() === orderId.toUpperCase()
            );
        } else if (orderId.length === 24) {
            order = await Order.findById(orderId).populate("product");
        }

        if (!order) {
            req.flash("error", "Order not found! Please check your Order ID.");
            return res.redirect("/track-order");
        }

        res.render("users/trackOrder.ejs", { order, error: null });

    } catch (err) {
        console.log("Track Order Error:", err);
        req.flash("error", "Invalid Order ID!");
        return res.redirect("/track-order");
    }
});


// CANCEL ORDER ROUTE (User)
router.post("/myorders/:orderId/cancel", isLoggedIn, wrapAsync(async (req, res) => {
    const { orderId } = req.params;
    
    const order = await Order.findOne({ 
        _id: orderId, 
        user: req.user._id 
    });

    if (!order) {
        req.flash("error", "Order not found!");
        return res.redirect("/myorders");
    }

    if (order.orderStatus !== "Pending Verification") {
        req.flash("error", "This order cannot be cancelled. Payment is already verified.");
        return res.redirect("/myorders");
    }

    order.orderStatus = "Cancelled";
    await order.save();

    req.flash("success", "Order cancelled successfully!");
    res.redirect("/myorders");
}));

const crypto = require("crypto");


// FORGOT PASSWORD PAGE
router.get("/forgot-password", (req, res) => {
    res.render("users/forgotPassword.ejs");
});


// FORGOT PASSWORD - Send Email
router.post("/forgot-password", wrapAsync(async (req, res) => {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
        req.flash("error", "No account found with this email.");
        return res.redirect("/forgot-password");
    }

    if (user.role === "admin") {
        req.flash("error", "Admin accounts cannot reset password from here. Please use Admin Login.");
        return res.redirect("/forgot-password");
    }

    const token = crypto.randomBytes(20).toString("hex");
    user.resetPasswordToken = token;
    user.resetPasswordExpires = Date.now() + 3600000; // 1 hour
    await user.save();

    const resetUrl = `http://${req.headers.host}/reset-password/${token}`;
    await sendEmail({
        email: user.email,
        subject: "Password Reset - Kaccha Dhaaga",
        message: `
            <h2>Password Reset Request</h2>
            <p>Click the link below to reset your password:</p>
            <a href="${resetUrl}">${resetUrl}</a>
            <p>This link will expire in 1 hour.</p>
        `
    });

    req.flash("success", "Password reset link sent to your email!");
    res.redirect("/forgot-password");
}));



// RESET PASSWORD PAGE
router.get("/reset-password/:token", wrapAsync(async (req, res) => {
    const user = await User.findOne({
        resetPasswordToken: req.params.token,
        resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
        req.flash("error", "Password reset token is invalid or expired.");
        return res.redirect("/forgot-password");
    }

    res.render("users/resetPassword.ejs", { token: req.params.token });
}));



router.post("/reset-password/:token", wrapAsync(async (req, res) => {
    const user = await User.findOne({
        resetPasswordToken: req.params.token,
        resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
        req.flash("error", "Password reset token is invalid or expired.");
        return res.redirect("/forgot-password");
    }

    const { password, confirmPassword } = req.body;
    if (password !== confirmPassword) {
        req.flash("error", "Passwords do not match!");
        return res.redirect(`/reset-password/${req.params.token}`);
    }
    await user.setPassword(password);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    req.flash("success", "Password reset successfully! Please login.");
    res.redirect("/login");
}));

module.exports = router;