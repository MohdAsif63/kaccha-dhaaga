const mongoose = require("mongoose");
const User = require("../models/user.js");

async function resetPassword() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/kaccha-dhaaga");

        const admin = await User.findOne({ username: "wali" });

        if (!admin) {
            console.log("Admin not found!");
            return;
        }

        await admin.setPassword("wali@8037");
        admin.role = "admin";
        await admin.save();

        console.log("Admin password updated successfully!");

    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.connection.close();
    }
}

resetPassword();