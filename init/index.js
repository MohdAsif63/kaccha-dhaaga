const mongoose = require("mongoose");
const initdata = require("./data.js");
const Product = require("../models/product.js");

// Atlas connection string
const MONGO_URL = "mongodb+srv://kaccha-Dhaaga:wali8037@cluster0.ppzxgvl.mongodb.net/kaccha-dhaaga?retryWrites=true&w=majority";

async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("Connected to DB");
}

const initDB = async () => {
  try {
    await main();

    await Product.deleteMany({});
    console.log("Old products deleted");

    await Product.insertMany(initdata.data);
    console.log("Data was Initialized!");
  } catch (err) {
    console.log(err);
  } finally {
    await mongoose.connection.close();
  }
};

initDB();