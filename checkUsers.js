const mongoose = require("mongoose");
const User = require("./models/user.js");

async function checkUsers() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/kaccha-dhaaga");

        const users = await User.find({}, "username email role");

        const found = await User.findOne({ username: "wali" });

console.log("DIRECT FIND:", found);
console.log("USERNAME FIELD:", User.schema.path("username"));

        console.log("TOTAL USERS:", users.length);
        console.log("ALL USERS:", users);

    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.connection.close();
    }
}

checkUsers();