const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserModal = require("../models/user.js");

const secret = process.env.JWT_SECRET || "memoriesAppSecret";

// POST /user/signup — register a new user
const signup = async (req, res) => {
  const { firstName, lastName, email, password, confirmPassword } = req.body;

  try {
    // 1. Basic validation
    if (!email || !password) {
      return res.status(400).json({ message: "Please provide an email and password." });
    }

    if (confirmPassword && password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords don't match." });
    }

    // 2. Check if user already exists
    const existingUser = await UserModal.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists with this email." });
    }

    // 3. Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // 4. Create user in DB
    const name = `${firstName || ""} ${lastName || ""}`.trim() || email.split("@")[0];
    const result = await UserModal.create({
      email,
      password: hashedPassword,
      name,
    });

    // 5. Generate JWT token
    const token = jwt.sign(
      { email: result.email, id: result._id },
      secret,
      { expiresIn: "1h" }
    );

    res.status(201).json({ result, token });
  } catch (error) {
    console.error("Signup error details:", error);
    res.status(500).json({ message: error.message || "Something went wrong during signup." });
  }
};

// POST /user/signin — login existing user
const signin = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ message: "Please provide email and password." });
    }

    // 1. Find user
    const existingUser = await UserModal.findOne({ email });
    if (!existingUser) {
      return res.status(404).json({ message: "User doesn't exist. Please sign up." });
    }

    // 2. Verify password
    const isPasswordCorrect = await bcrypt.compare(password, existingUser.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Invalid password credentials." });
    }

    // 3. Generate JWT
    const token = jwt.sign(
      { email: existingUser.email, id: existingUser._id },
      secret,
      { expiresIn: "1h" }
    );

    res.status(200).json({ result: existingUser, token });
  } catch (error) {
    console.error("Signin error details:", error);
    res.status(500).json({ message: error.message || "Something went wrong during signin." });
  }
};

module.exports = { signin, signup };
