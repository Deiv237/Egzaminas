const userService = require("../services/user.service");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const result = await userService.register(req.db.models, req.body);

    const token = jwt.sign(
      { id: result.user.id, role: result.user.role },
      process.env.JWT_SECRET || "secret123",
      { expiresIn: "1h" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Lax",
      maxAge: 60 * 60 * 1000, // 1 hour
    });

    res.status(201).json({ message: result.message });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Registration failed", error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const result = await userService.login(req.db.models, req.body);

    // Set the token in an HTTP-only cookie
    res.cookie("token", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // use true in production
      sameSite: "Lax",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    // Send message without exposing token in JSON
    res.status(200).json({ message: "Login successful" });
  } catch (error) {
    res.status(401).json({ message: "Login failed", error: error.message });
  }
};

const logout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Lax",
  });

  res.status(200).json({ message: "Logout successful, cookie cleared" });
};

// controllers/user.Controller.js
const showCurrentUser = async (req, res) => {
  try {
    // JWT data from middleware
    const { id, role } = req.user;

    // Fetch user from DB
    const user = await req.db.models.user.findByPk(id, {
      attributes: ["id", "username", "email", "role"],
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Send user info + cookie info
    res.status(200).json({
      user,
      cookie: req.cookies,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user", error: error.message });
  }
};

module.exports = { register, login, logout, showCurrentUser };

