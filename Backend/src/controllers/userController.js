import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: "2d" }
  );
};

// /api/users/register
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Fill all the details",
      });
    }

    const existingUser =await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    const hashedPassword =await bcrypt.hash(password, 10);

    const user =await User.create({
      name,
      email,
      password:hashedPassword,
    });

    const token=generateToken(user._id);


    res.status(201).json({
      message: "User registered successfully",
      user:{
        name: user.name,
      },
      token
    });
  }catch(err) {
    res.status(500).json({
      message: err.message || "Registration failed",
    });
  }
};

// /api/users/login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "User does not exist",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    const token=generateToken(user._id);

    res.status(200).json({
      message: "Login successful",
      user: {
        name: user.name,
      },
      token
    });
  } catch (err) {
    res.status(500).json({
      message: err.message || "Login failed",
    });
  }
};

// /api/users/logout
export const logoutUser = async (req, res) => {
  try {
    res.status(200).json({
      message: "Logout successful",
    });
  } catch (err) {
    res.status(500).json({
      message: "Logout failed",
    });
  }
};
