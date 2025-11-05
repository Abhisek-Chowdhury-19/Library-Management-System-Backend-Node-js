import bcrypt from "bcrypt";
import { User } from "../models/index.js";
import { generateToken } from "../utils/token.js";
import { sendEmail } from "../utils/sendEmail.js";

// src/utils/generatePassword.js
export const generatePassword = (name, email, phone) => {
  const namePart = (name?.split(" ")[0]?.slice(0, 3) || "usr").toLowerCase();
  const emailPart = (email?.split("@")[0]?.slice(0, 3) || "eml").toLowerCase();
  const phonePart = (phone?.slice(-3) || "000").toString();
  const randomPart = Math.random().toString(36).slice(-4); // random letters/numbers

  // Combine all parts
  const parts = [namePart, emailPart, phonePart, randomPart];

  // Shuffle the array randomly
  const shuffled = parts.sort(() => 0.5 - Math.random());

  // Join and randomly capitalize some characters
  let password = shuffled.join("");
  password = password
    .split("")
    .map((ch) => (Math.random() > 0.7 ? ch.toUpperCase() : ch))
    .join("");

  // Optionally append one special character for strength
  const specials = ["@", "#", "$", "&", "!"];
  password += specials[Math.floor(Math.random() * specials.length)];

  return password;
};


// User Registration (Member self-registers)
export const registerUser = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const password = generatePassword(name, email, phone);
    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(400).json({ message: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    sendEmail(
      email,
      "Library Management System - Registration Successful",
      `Dear ${name},\n\nYour registration was successful. Your temporary password is: ${password}\nPlease log in and change your password after approval.\n\nRegards,\nLibrary Management Team`
    );
    const user = await User.create({
      name,
      email,
      phone,
      password: hashed,
      role: "Member",
    });

    res.status(201).json({
      message: "Registration successful. Await admin approval.",
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Login (All roles)
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    console.log(user);
    if (!user) return res.status(400).json({ message: "Invalid credentials" });
    if(user.status === "inactive") return res.status(403).json({ message: "Account is inactive. Please contact admin." });
    if(user.status === "pending") return res.status(403).json({ message: "Account is pending. Please contact admin." });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(user);
    res.json({ token, role: user.role, name: user.name, phone: user.phone });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
