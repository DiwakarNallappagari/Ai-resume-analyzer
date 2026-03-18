const { validationResult } = require("express-validator");
const User = require("../models/User");
const { generateToken } = require("../utils/jwt");

/*
POST /api/auth/signup
*/
const signup = async (req, res, next) => {
  try {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered. Please log in."
      });
    }

    const user = await User.create({
      name,
      email,
      password
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: "Account created successfully!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        stats: user.stats,
        createdAt: user.createdAt
      }
    });

  } catch (err) {
    next(err);
  }
};


/*
POST /api/auth/login
*/
const login = async (req, res, next) => {
  try {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { email, password } = req.body;

    // include password explicitly
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // compare password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: "Logged in successfully!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        stats: user.stats,
        createdAt: user.createdAt
      }
    });

  } catch (err) {
    next(err);
  }
};


/*
GET /api/auth/me
*/
const getMe = async (req, res, next) => {
  try {

    res.json({
      success: true,
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        stats: req.user.stats,
        createdAt: req.user.createdAt
      }
    });

  } catch (err) {
    next(err);
  }
};


module.exports = {
  signup,
  login,
  getMe
};