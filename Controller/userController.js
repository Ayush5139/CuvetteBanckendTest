require('dotenv').config();
const express = require("express")
const app = express()
const bcrpyt = require("bcrypt")
const saltrounds = 10
const jwt = require("jsonwebtoken")
const { User } = require("../models/User")
const secretKey = process.env.JWT_SECRET

async function reqisterUser(req, res) {
    try {
        const { name, email, password } = req.body;
        const hashedPassword = await bcrpyt.hash(password, saltrounds);
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });
        console.log("User created:", newUser);
        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });
    } catch (err) {
        console.error("Signup error", err);
        res.status(500).json({ error: "Something went wrong" });
    }
}

async function logIn(req, res) {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }
        const isValid = await bcrpyt.compare(password, user.password);
        if (!isValid) {
            return res.status(401).json({ message: "Invalid password" });
        }
        const token = jwt.sign({ id: user._id, email: user.email },secretKey,);
        res.status(200).json({
            msg: "User has logged in successfully",
            token,
            userID: user._id
        });

    } catch (err) {
        console.error("logi N ERR", err);
        res.status(500).json({ error: "Something went wrong" });
    }
}


module.exports = { reqisterUser, logIn }
