const express = require("express");
const router = express.Router();
const passport = require("passport");
const { isAdmin } = require("../middleware.js");
const Product = require("../models/product.js");
const User = require("../models/user.js");
const wrapAsync = require("../utills/wrapAsync.js");
const Order = require("../models/order.js");
const Review = require("../models/review.js");
const sendEmail = require('../utills/sendEmail.js');


// Admin Login Page
router.get("/login", (req, res) => {
    res.render("pages/adminLogin.ejs");
});


// Admin Login POST Route
router.post("/login", (req, res, next) => {
    passport.authenticate("local", (err, user, info) => {
        if (err) {
            return next(err);
        }

        if (!user || user.role !== "admin") {
            req.flash("error", "Invalid admin username or password!");
            return res.redirect("/admin/login");
        }

        req.logIn(user, (err) => {
            if (err) {
                return next(err);
            }

            req.flash("success", "Welcome Admin!");
            return res.redirect("/admin/dashboard");
        });
    })(req, res, next);
});


// Admin Dashoard
router.get("/dashboard", isAdmin, async (req, res) => {
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalCustomers = await User.countDocuments({ role: "user" });

    const reviews = await Review.countDocuments();

    res.render("pages/dashboard.ejs", {
        totalProducts,
        totalOrders,
        totalCustomers,
        totalReviews: reviews
    });
});


// Manage Orders Page 
router.get("/orders", isAdmin, wrapAsync(async (req, res) => {
    const { search, status } = req.query; 

    let query = {};


    if (search) {
        query.$or = [
            { customerName: { $regex: search, $options: "i" } },
            { transactionId: { $regex: search, $options: "i" } } 
        ];
    }

    if (status && status !== "All") {
        query.orderStatus = status;
    }

    const orders = await Order.find(query)
        .populate("user", "username email")
        .populate("product", "name images price")
        .sort({ createdAt: -1 });

    res.render("pages/admin/manageOrders.ejs", { orders, search, status });
}));


// Show Particular Order
router.get("/orders/:orderId", isAdmin, wrapAsync(async (req, res) => {
    const { orderId } = req.params;
    const order = await Order.findById(orderId)
        .populate("user", "username email")
        .populate("product", "name images price");
    
    if (!order) {
        req.flash("error", "Order not found!");
        return res.redirect("/admin/orders");
    }

    res.render("pages/admin/orderDetails.ejs", { order });
}));



// Manage Users Page
router.get("/users", isAdmin, async (req, res) => {
    const users = await User.find({ role: "user" });

    res.render("pages/admin/manageUsers.ejs", { users });
});


// View Customer Details
router.get("/users/:userId", isAdmin, async (req, res) => {
    const { userId } = req.params;

    const user = await User.findOne({
        _id: userId,
        role: "user"
    });

    if (!user) {
        req.flash("error", "Customer not found!");
        return res.redirect("/admin/users");
    }

    res.render("pages/admin/userDetails.ejs", { user });
});


// Update Order Status 
router.post("/orders/:orderId/status", isAdmin, wrapAsync(async (req, res) => {
    const { orderId } = req.params;
    const { orderStatus, paymentStatus } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
        orderId,
        { orderStatus, paymentStatus },
        { new: true, runValidators: true }
    );

    if (!updatedOrder) {
        req.flash("error", "Order not found!");
        return res.redirect("/admin/orders");
    }

    if (updatedOrder.email) {
        try {
            let deliveryDate = new Date();
            deliveryDate.setDate(deliveryDate.getDate() + 5);

            await sendEmail({
                email: updatedOrder.email,
                subject: "Order Confirmed - Kaccha Dhaaga",
                message: `
                    <div style="font-family: Arial, sans-serif; color: #333;">
                        <h2 style="color: #526B32;">Great News! Your Order is Confirmed.</h2>
                        <p>Dear ${updatedOrder.customerName},</p>
                        <p>Your payment has been verified and your order is confirmed.</p>
                        <ul>
                            <li><strong>Order ID:</strong> #${updatedOrder._id.toString().slice(-6).toUpperCase()}</li>
                            <li><strong>Order Status:</strong> ${updatedOrder.orderStatus}</li>
                            <li><strong>Payment Status:</strong> ${updatedOrder.paymentStatus}</li>
                            <li><strong>Expected Delivery Date:</strong> ${deliveryDate.toDateString()}</li>
                        </ul>
                        <p>Your order will be delivered within 5 days. Thank you for shopping with us!</p>
                        <br>
                        <p>Best Regards,<br><strong>Team Kaccha Dhaaga</strong></p>
                    </div>
                `
            });
        } catch (err) {
            console.log("Email error:", err);
        }
    }

    req.flash("success", "Order status updated successfully!");
    res.redirect("/admin/orders");
}));


// Perticular Order Route
router.delete("/users/:userId", isAdmin, wrapAsync(async (req, res) => {
    const { userId } = req.params;

    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
        req.flash("error", "User not found!");
        return res.redirect("/admin/users");
    }

    req.flash("success", "Customer deleted successfully!");
    
    res.redirect("/admin/users");
}));


// ADMIN: Cancelled Orders Page
router.get("/cancelled-orders", isAdmin, wrapAsync(async (req, res) => {
    const orders = await Order.find({ orderStatus: "Cancelled" })
        .populate("user", "username email")
        .populate("product", "name images price")
        .sort({ createdAt: -1 });

    res.render("pages/admin/cancelledOrders.ejs", { orders });
}));


// ADMIN: Delete Cancelled Order Permanently
router.post("/cancelled-orders/:orderId/delete", isAdmin, wrapAsync(async (req, res) => {
    const { orderId } = req.params;
    
    const deletedOrder = await Order.findByIdAndDelete(orderId);
    
    if (!deletedOrder) {
        req.flash("error", "Order not found!");
        return res.redirect("/admin/cancelled-orders");
    }

    req.flash("success", "Cancelled order deleted permanently!");
    res.redirect("/admin/cancelled-orders");
}));


// ADMIN: Delete Confirmed/Delivered Order (Permanent)
router.post("/orders/:orderId/delete", isAdmin, wrapAsync(async (req, res) => {
    const { orderId } = req.params;
    const order = await Order.findById(orderId);
    
    if (!order) {
        req.flash("error", "Order not found!");
        return res.redirect("/admin/orders");
    }

    if (order.orderStatus !== "Confirmed" && order.orderStatus !== "Delivered") {
        req.flash("error", "Only confirmed or delivered orders can be deleted.");
        return res.redirect(`/admin/orders/${orderId}`);
    }

    await Order.findByIdAndDelete(orderId);
    req.flash("success", "Order deleted permanently!");
    res.redirect("/admin/orders");
}));

module.exports = router;
