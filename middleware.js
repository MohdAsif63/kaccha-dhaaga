const Review = require("./models/review.js");


module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        if (req.method === "POST") {
            req.session.redirectUrl = req.get("Referer") || "/";
        } else {
            req.session.redirectUrl = req.originalUrl;
        }
        req.flash("error", "You must be logged in!");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};



module.exports.isAdmin = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.flash("error", "Please login first!");
        return res.redirect("/admin/login");
    }

    if (req.user.role !== "admin") {
        req.flash("error", "You are not authorized!");
        return res.redirect("/");
    }

    next();
};


module.exports.isReviewAuthor = async (req, res, next) => {
    const { id, reviewId } = req.params;

    const review = await Review.findById(reviewId);

    if (!review) {
    req.flash("error", "Review not found!");
    return res.redirect(`/products/${id}`);
    }

    if (!review.author.equals(req.user._id) && req.user.role !== "admin") {
        req.flash("error", "You are not authorized to delete this review!");
        return res.redirect(`/products/${id}`);
    }

    next();
};