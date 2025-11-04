const userModel = require("../models/user.model");
const foodPartnerModel = require("../models/foodpartner.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
  const { fullName, email, password } = req.body;

  // Check if user already exists
  const isUserAlreadyExists = await userModel.findOne({ email });
  if (isUserAlreadyExists) {
    return res.status(400).json({
      message: "User already exists",
    });
  }

  // Hash the password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create new user
  const newUser = await userModel.create({
    fullName,
    email,
    password: hashedPassword,
  });

  // Generate JWT token
  const token = jwt.sign(
    { id: newUser._id },
    process.env.JWT_SECRET // ⚠️ move to .env in production!
  );

  // Store token in cookie
  res.cookie("token", token);

  // Success response
  res.status(201).json({
    message: "User registered successfully",
    user: {
      _id: newUser._id,
      email: newUser.email,
      fullName: newUser.fullName,
    },
  });
}

async function loginUser(req, res) {
  const { email, password } = req.body;

  // Check if user exists
  const User = await userModel.findOne({ email });
  if (!User) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }
  // Compare passwords
  const isPasswordCorrect = await bcrypt.compare(password, User.password);
  if (!isPasswordCorrect) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }
  // Generate JWT token
  const token = jwt.sign(
    { id: User._id },
    process.env.JWT_SECRET // ⚠️ move to .env in production!
  );

  // Store token in cookie
  res.cookie("token", token);
  // Success response
  res.status(200).json({
    message: "User logged in successfully",
    user: {
      _id: User._id,
      email: User.email,
      fullName: User.fullName,
    },
  });
}

function logoutUser(req, res) {
  res.clearCookie("token");
  res.status(200).json({
    message: "User logged out successfully",
  });
}

async function registerFoodPartner(req, res) {
  const { name, email, password,phone,address,contactName } = req.body;

  // Check if food partner already exists
  const isAccountAlreadyExists = await foodPartnerModel.findOne({ email });
  if (isAccountAlreadyExists) {
    return res.status(400).json({
      message: "Food Partner already exists",
    });
  }
  // Hash the password
  const hashedPassword = await bcrypt.hash(password, 10);
  // Create  food partner
  const foodPartner = await foodPartnerModel.create({
    name,
    email,
    password: hashedPassword,
    phone,
    address,
    contactName
  });
  // Generate JWT token
  const token = jwt.sign(
    { id: foodPartner._id },
    process.env.JWT_SECRET // ⚠️ move to .env in production!
  );
  res.cookie("token", token);
  // Success response
  res.status(201).json({
    message: "Food Partner registered successfully",
    foodPartner: {
      _id: foodPartner._id,
      email: foodPartner.email,
      name: foodPartner.name,
      contactName: foodPartner.contactName,
      phone: foodPartner.phone,
      address: foodPartner.address,
    },
  });
}

async function loginFoodPartner(req, res) {
  const { email, password } = req.body;
  // Check if food partner exists
  const foodPartner = await foodPartnerModel.findOne({ email });
  if (!foodPartner) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }
  // Compare passwords

  const isPasswordCorrect = await bcrypt.compare(
    password,
    foodPartner.password
  );
  if (!isPasswordCorrect) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }
  // Generate JWT token
  const token = jwt.sign(
    { id: foodPartner._id },
    process.env.JWT_SECRET // ⚠️ move to .env in production!
  );
  res.cookie("token", token);
  // Success response
  res.status(200).json({
    message: "Food Partner logged in successfully",
    foodPartner: {
      _id: foodPartner._id,
      email: foodPartner.email,
      name: foodPartner.name,
      
    },
  });
}

function logoutFoodPartner(req, res) {
  res.clearCookie("token");
  res.status(200).json({
    message: "Food Partner logged out successfully",
  });
}
module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner,
};
