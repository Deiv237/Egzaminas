const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (models, { username, email, password }) => {
  const { user, user_secret } = models;

  const existingUser = await user.findOne({ where: { email } });
  if (existingUser) {
    throw new Error("Email already in use");
  }

  const createdUser = await user.create({ username, email });

  await user_secret.create({
    user_id: createdUser.id,
    password, // password will be hashed automatically via hook
  });

  return {
    message: "User registered successfully",
    user: {
      id: createdUser.id,
      role: createdUser.role,
    },
  };
};

const login = async (models, { email, password }) => {
  const { user, user_secret } = models;

  const foundUser = await user.findOne({
    where: { email },
    include: [{ model: user_secret, as: "user_secret" }],
  });

  if (!foundUser || !foundUser.user_secret) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(
    password,
    foundUser.user_secret.password
  );
  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    { id: foundUser.id, role: foundUser.role },
    process.env.JWT_SECRET || "secret123",
    {
      expiresIn: "1h",
    }
  );

  return {
    message: "Login successful",
    token,
  };
};

const logout = () => {
  // Token-based logout is handled on client by deleting token
  return { message: "Logout successful (token deleted on client)" };
};

module.exports = { register, login, logout };
