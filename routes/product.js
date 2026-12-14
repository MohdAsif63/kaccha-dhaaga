
const express = require("express");
const router = express.Router();

const wrapAsync = require("../utills/wrapAsync.js");
const Product = require("../models/product.js");
const ExpressError = require("../utills/ExpressError.js");
const { productSchema } = require("../schema.js");
const { isAdmin } = require("../middleware.js");
const Order = require("../models/order.js");
const sendEmail = require('../utills/sendEmail.js');
const multer  = require('multer')
const { storage } = require('../cloudConfig.js');
const upload = multer({ storage })


// Product Validation Middleware
const validateProduct = (req, res, next) => {
    const { error } = productSchema.validate(req.body);

    if (error) {
        let errMsg = error.details
            .map((el) => el.message)
            .join(",");

        throw new ExpressError(400, errMsg);
    }

    next();
};



// Checkout Route
router.post("/checkout", wrapAsync(async (req, res) => {

    const { id, selectedSize, quantity } = req.body;

    const product = await Product.findById(id);

    if (!product) {
        throw new ExpressError(404, "Product not found!");
    }

    const totalPrice = product.price * Number(quantity);

    res.render("pages/checkout.ejs", {
        product,
        selectedSize,
        quantity: Number(quantity),
        totalPrice
    });

}));


// Customer Details Route
router.post("/:id/order", wrapAsync(async (req, res) => {
    const { id } = req.params;
    const { selectedSize, quantity, customerName, phone, email, address, city, pincode } = req.body;

    const product = await Product.findById(id);
    if (!product) {
        throw new ExpressError(404, "Product not found!");
    }

    const totalPrice = product.price * Number(quantity);

    res.render("pages/payment.ejs", {
        product,
        selectedSize,
        quantity: Number(quantity),
        totalPrice,
        customer: {
            customerName,
            phone,
            email,
            address,
            city,
            pincode
        }
    });
}));


// All Product Route
router.get("/", wrapAsync(async (req, res) => {

    const allproducts = await Product.find({
        isActive: true
    });

    res.render("pages/Home.ejs", {
        allproducts
    });

}));


// New Product Route
router.get("/new", isAdmin, (req, res) => {

    res.render("pages/new.ejs");

});


// Edit Route
router.get("/:id/edit", isAdmin, wrapAsync(async (req, res) => {

    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
        req.flash("error", "Product you requested for does not exist!");
        return res.redirect("/products");
    }

    res.render("pages/edit.ejs", {
        product
    });

}));


// Update Route
router.put("/:id", isAdmin, upload.array('images', 5), wrapAsync(async (req, res) => {
    const { id } = req.params;
    const bodyData = req.body.product || req.body;

    const product = await Product.findById(id);
    if (!product) {
        req.flash("error", "Product not found!");
        return res.redirect("/products");
    }

    const { sizes, stock, isFeatured, isActive, ...productData } = bodyData;
    
    const featuredStatus = isFeatured === "true" || isFeatured === "on" || isFeatured === true;
    const activeStatus = isActive === "true" || isActive === "on" || isActive === true;

    product.set({
        ...productData,
        sizes: sizes ? sizes.split(",").map(s => s.trim().toUpperCase()).filter(Boolean) : [],
        stock: stock === "true",
        isFeatured: featuredStatus,
        isActive: activeStatus
    });

    if (req.files && req.files.length > 0) {
        const newImages = req.files.map(file => ({ url: file.path, filename: file.filename }));
        product.images = newImages;
    }

    await product.save();
    req.flash("success", "Product Updated!");
    return res.redirect(`/products/${id}`);
}));


// Delete Product Route
router.delete("/:id", isAdmin, wrapAsync(async (req, res) => {

    const { id } = req.params;

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
        req.flash("error", "Product not found!");
        return res.redirect("/products");
    }

    req.flash("success", "Product is Deleted!");

    return res.redirect("/products");

}));


// Create New Product Route
router.post("/", isAdmin, upload.array('images', 5), wrapAsync(async (req, res) => {

    const bodyData = req.body.product || req.body;

    const { error } = productSchema.validate({ product: bodyData });
    if (error) {
        let errMsg = error.details.map(el => el.message).join(",");
        throw new ExpressError(400, errMsg);
    }

    const { sizes, stock, isFeatured, isActive, ...productData } = bodyData;

    const images = req.files ? req.files.map(file => ({ url: file.path, filename: file.filename })) : [];


    const newProduct = new Product({
        ...productData,
        sizes: sizes ? sizes.split(",").map(s => s.trim().toUpperCase()).filter(Boolean) : [],
        images: images.length > 0 ? images : [{ url: "/images/default.jpg", filename: "default" }],
        stock: stock === "true",
        isFeatured: isFeatured === "true",
        isActive: isActive === "true"
    });

    await newProduct.save();
    req.flash("success", "New Product is Created!");
    return res.redirect("/products");
}));



// Show Product Route
router.get("/:id", wrapAsync(async (req, res) => {

    const { id } = req.params;

    const product = await Product.findById(id)
    .populate({
        path: "reviews",
        populate: {
            path: "author"
        }
    });

    if (!product) {
        req.flash("error", "Product you requested for does not exist!");
        return res.redirect("/products");
    }

    res.render("pages/show.ejs", {
        product
    });

}));


// New route Checkout se Payment Page ke liye
router.post("/:id/order", wrapAsync(async (req, res) => {
    const { id } = req.params;
    const { selectedSize, quantity, customerName, phone, email, address, city, pincode } = req.body;

    const product = await Product.findById(id);
    if (!product) {
        throw new ExpressError(404, "Product not found!");
    }

    const totalPrice = product.price * Number(quantity);

    res.render("pages/payment.ejs", {
        product,
        selectedSize,
        quantity: Number(quantity),
        totalPrice,
        customer: {
            customerName,
            phone,
            email,
            address,
            city,
            pincode
        }
    });
}));




// Order save Route
router.post("/:id/payment", upload.single('paymentScreenshot'), wrapAsync(async (req, res) => {
    const { id } = req.params;
    const {
        customerName, phone, email, address, city, pincode,
        selectedSize, quantity, transactionId
    } = req.body;

    const product = await Product.findById(id);
    if (!product) {
        throw new ExpressError(404, "Product not found!");
    }

       const totalPrice = product.price * Number(quantity);
    
    const screenshotUrl = req.file ? req.file.path : "";

    const newOrder = new Order({
        user: req.user ? req.user._id : null,
        customerName,
        phone,
        email,
        address,
        city,
        pincode,
        product: product._id,
        selectedSize,
        quantity: Number(quantity),
        price: product.price,
        totalPrice,
        transactionId,
        paymentScreenshot: screenshotUrl,
        paymentMethod: "UPI",
        paymentStatus: "Pending",
        orderStatus: "Pending Verification"
    });

    await newOrder.save();

 if (newOrder.email) {
        sendEmail({
            email: newOrder.email,
            subject: "Order Placed Successfully - Kaccha Dhaaga",
            message: `
                <h2>Thank you for your order!</h2>
                <p>Dear ${customerName},</p>
                <p>Your order has been placed successfully.</p>
                <p>Order ID: <b>#${newOrder._id.toString().slice(-6).toUpperCase()}</b></p>
                <p>Total Amount: <b>₹${totalPrice.toLocaleString("en-IN")}</b></p>
                <p>We will notify you once your payment is verified.</p>
                <br>
                <p>Team Kaccha Dhaaga</p>
            `
        })
        .then(() => console.log(" Email Sent Successfully!"))
        .catch(err => console.log(" Email Error:", err));
    }

    req.flash("success", "Order Placed Successfully! Wait for Admin Verification.");
    if (req.user) {
    return res.redirect("/myorders");
}
    return res.redirect("/");
}));


module.exports = router;
