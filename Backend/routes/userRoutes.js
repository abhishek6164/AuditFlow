import express from "express";
import User from "../models/User.js";
import bcrypt from "bcrypt";

const router = express.Router();


// SIGNUP
router.post("/signup", async (req, res) => {

    const {
        name,
        email,
        password,
        role
    } = req.body;

    try {

        const userExists = await User.findOne({
            email
        });

        if (userExists) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword,
            role
        });

        await user.save();

        res.json({
            message: "User registered successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });

    }

});


// LOGIN
router.post("/login", async (req, res) => {

    const {
        email,
        password,
        role
    } = req.body;

    try {

        const user = await User.findOne({
            email
        });

        if (!user) {
            return res.status(400).json({
                message: "User not found"
            });
        }

        // role check
        if (user.role !== role.toLowerCase()) {
            return res.status(400).json({
                message: `You are registered as ${user.role}`
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }

        res.json({
            message: "Login successful",
            user
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });

    }

});

export default router;