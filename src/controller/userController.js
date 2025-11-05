import { User } from "../models/index.js";
import { sendEmail } from "../utils/sendEmail.js";
import { generatePassword } from "./authController.js";
import bcrypt from "bcrypt";
export const Approveuser = async (req, res) => {
    try {
        const { user_id } = req.body;
        const user = await User.findByPk(user_id);
        if (!user) return res.status(404).json({ message: "User not found" });
        await user.update({ status: "active" });
        res.json({ message: "User approved successfully" });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};


export const createUser = async (req, res) => {
    try {
        const { name, email, phone, role } = req.body;
        const password = generatePassword(name, email, phone);
        const hashed = await bcrypt.hash(password, 10);
        sendEmail(
            email,
            "Library Management System - Registration Successful",
            `Dear ${name},\n\nYour registration was successful. Your temporary password is: ${password}\nPlease log in and change your password after approval.\n\nRegards,\nLibrary Management Team`
        );
        const user = await User.create({
            name: name,
            email:email,
            phone: phone,
            password: hashed,
            status: "active",
            role: role
        })
        res.status(201).json({ message: "User created successfully", user });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};
export const deleteUser = async (req, res) => {
    try {
        const { user_id } = req.body;
        const user = await User.findByPk(user_id);
        if (!user) return res.status(404).json({ message: "User not found" });
        await user.destroy();
        res.json({ message: "User deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

export const updateUser = async (req, res) => {
    try {
        const { user_id, name, email, phone, role } = req.body;
        const user = await User.findByPk(user_id);
        if (!user) return res.status(404).json({ message: "User not found" });
        await user.update({ name, email, phone, role });
        res.json({ message: "User updated successfully" });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};
