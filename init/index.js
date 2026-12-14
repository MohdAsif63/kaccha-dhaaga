const mongoose = require("mongoose");
const initdata = require("./data.js");
const Product = require("../models/product.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/kaccha-dhaaga";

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
