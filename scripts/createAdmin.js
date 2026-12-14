const mongoose = require("mongoose");
const User = require("../models/user.js");

async function createAdmin() {
    try {
        // Atlas ka connection string use karo
        await mongoose.connect("mongodb+srv://kaccha-Dhaaga:wali8037@cluster0.ppzxgvl.mongodb.net/kaccha-dhaaga?retryWrites=true&w=majority");

        const existingAdmin = await User.findOne({ role: "admin" });
        
        if (existingAdmin) {
            console.log("Admin already exists!");
            return;
        }

        const admin = new User({
            username: "wali",
            email: "mohdasif639444@gmail.com",
            role: "admin"
        });

        await User.register(admin, "wali@8037");

        console.log("Admin created successfully!");

    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.connection.close();
    }
}

createAdmin();