const express = require("express");
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../utills/wrapAsync.js");
const ExpressError = require("../utills/ExpressError.js");
const Product = require("../models/product.js");
const { reviewSchema } = require("../schema.js");
const Review = require("../models/review.js");
const { isAdmin, isLoggedIn, isReviewAuthor } = require("../middleware.js");

const validateReview = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);

    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

// Reviews Post Route
router.post("/", isLoggedIn, validateReview, wrapAsync(async (req, res) => {
    let product = await Product.findById(req.params.id);

    if (!product) {
        throw new ExpressError(404, "Product not found");
    }

        if (req.user.role !== "admin") {
        let existingReview = await Review.findOne({
            author: req.user._id,
            _id: { $in: product.reviews }
        });

        if (existingReview) {
            req.flash("error", "You have already reviewed this product. You cannot review it again.");
            return res.redirect(`/products/${req.params.id}#reviews-section`);
        }
    }

    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;

    product.reviews.push(newReview);

    await newReview.save();
    await product.save();
    req.flash("success" , "New Review is Created!");
    return res.redirect(`/products/${req.params.id}#reviews-section`);
}));



// Delete Review Route
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(async (req, res) => {

    let { id, reviewId } = req.params;

    let product = await Product.findById(id);

    if (!product) {
        throw new ExpressError(404, "Product not found");
    }

    await Product.findByIdAndUpdate(id, {
        $pull: { reviews: reviewId }
    });

    await Review.findByIdAndDelete(reviewId);
    req.flash("success" , "Review is Deleted!");
    return res.redirect(`/products/${req.params.id}#reviews-section`);
}));

module.exports = router;