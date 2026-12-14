if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = process.env.PORT || 8080;
const Product = require("./models/product.js");
const Order = require("./models/order.js");
const path = require("path");
const ejsMate = require("ejs-mate");
const methodOverride = require("method-override");
const wrapAsync = require("./utills/wrapAsync.js");
const ExpressError = require("./utills/ExpressError.js");
const session = require("express-session");
const { MongoStore } = require('connect-mongo');
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
const multer  = require('multer');
const upload = multer({ dest: 'uploads/' });
const cron = require("node-cron");

const productRouter = require("./routes/product.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const adminRouter = require("./routes/admin.js");

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "/public")));
app.engine("ejs", ejsMate);
app.use(methodOverride("_method"));

const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/kaccha-dhaaga";

main()
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const store = MongoStore.create({
    mongoUrl : MONGO_URL,
    crypto : {
        secret : process.env.SECRET,
    },
    touchAfter: 24 * 3600,
});

store.on("error", (err) => {
    console.log("Session Store Error:", err);
});

const sessionOption = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: false
    }
};

app.use(session(sessionOption));
app.use(flash());

app.use((req, res, next) => {
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  next();
});


app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req,res,next) =>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

app.use("/products", productRouter);
app.use("/products/:id/reviews", reviewRouter);
app.use("/admin", adminRouter);
app.use("/", userRouter);


app.get("/", wrapAsync(async (req, res) => {

    const salwarSuit = await Product.findOne({
        category: "Salwar Suit",
        isActive: true
    });

    const farshi = await Product.findOne({
        category: "Farshi",
        isActive: true
    });

    const lehenga = await Product.findOne({
        category: "Lehenga",
        isActive: true
    });

    const garara = await Product.findOne({
        category: "Garara",
        isActive: true
    });

    res.render("pages/index.ejs", {
        salwarSuit,
        farshi,
        lehenga,
        garara
    });

}));


app.get("/about", (req, res) => {
    res.render("pages/about.ejs");
});

app.get("/contact", (req, res) => {
    res.render("pages/contact.ejs");
});




// Category Route
app.get("/category/:category", wrapAsync(async(req,res)=>{
  let {category} = req.params;
  const products = await Product.find({
    category : category,
  });

  res.render("pages/category.ejs", { products, category })
}));


cron.schedule("0 0 * * *", async () => {
    try {
        const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);
        
        await Order.updateMany(
            {
                orderStatus: { $in: ["Delivered", "Cancelled"] },
                updatedAt: { $lt: twoDaysAgo }
            },
            { $set: { isHidden: true } }
        );
        
        console.log("Old orders hidden successfully!");
    } catch (err) {
        console.log("Cron Job Error:", err);
    }
});



// 404 Error Route
app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found!"));
});

// Custom Error Handler
app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;
    res.status(statusCode).render("pages/error.ejs",{message});
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
