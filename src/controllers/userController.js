const userModel = require("../models/userModel");
const {
  isValid,
  isValidName,
  isValidEmail,
  isValidContact,
  isValidPassword,
} = require("../utils/validator");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
let salt = 10;

// Signup User
const signUpUser = async (req, res) => {
  try {
    let userData = req.body;

    if (Object.keys(userData).length === 0) {
      return res.status(400).json({ msg: "Bad Request ! No Data Provided." });
    }

    let { name, email, contactNo, address, password } = userData;

    // Name Validation
    if (!isValid(name)) {
      return res.status(400).json({ msg: "Name is Required" });
    }

    if (!isValidName(name)) {
      return res.status(400).json({ msg: "Invalid Name" });
    }

    // Email Validation
    if (!isValid(email)) {
      return res.status(400).json({ msg: "Email is Required" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ msg: "Invalid Email" });
    }

    let duplicateEmail = await userModel.findOne({ email });

    if (duplicateEmail) {
      return res.status(400).json({ msg: "Email Already Exists" });
    }

    // Contact Number Validation
    if (!isValid(contactNo)) {
      return res.status(400).json({ msg: "Contact Number is Required" });
    }

    if (!isValidContact(contactNo)) {
      return res.status(400).json({ msg: "Invalid Contact Number" });
    }

    let duplicateContact = await userModel.findOne({ contactNo });
    if (duplicateContact) {
      return res.status(400).json({ msg: "Contact Number Already Exists" });
    }

    // Address Validation
    if (!isValid(address)) {
      return res.status(400).json({ msg: "Address is Required" });
    }

    // Password Validation
    if (!isValid(password)) {
      return res.status(400).json({ msg: "Password is Required" });
    }

    if (!isValidPassword(password)) {
      return res.status(400).json({ msg: "Invalid Password" });
    }

    let hashedPassword = await bcrypt.hash(password, salt);
    userData.password = hashedPassword;

    let createUser = await userModel.create(userData);
    return res
      .status(201)
      .json({ msg: "User Signed Up Successfully", data: createUser });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Login User
const loginUser = async (req, res) => {
  try {
    let data = req.body;

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ msg: "Bad Request ! No Data Provided." });
    }

    let { email, password } = data;

    if (!isValid(email)) {
      return res.status(400).json({ msg: "Email is Required" });
    }

    if (!isValid(password)) {
      return res.status(400).json({ msg: "Password is Required" });
    }

    let user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ msg: "User Not Found" });
    }

    let passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ msg: "Incorrect Password" });
    }

    let token = jwt.sign(
      {
        userId: user._id,
      },
      "Blog-Management",
      { expiresIn: "24h" }
    );

    return res.status(200).json({ msg: "Login Successfull", token });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Get All User
const getAllUser = async (req, res) => {
  try {
    let data = await userModel.find();
    if (data.length === 0) {
      return res.status(404).json({ msg: "No Users Found" });
    }

    return res.status(200).json({ users: data });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Get User Profile
const getUser = async (req, res) => {
  try {
    let id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ msg: "Invalid Id" });
    }

    let userData = await userModel.findById(id);
    if (!userData) {
      return res.status(404).json({ msg: "User Not Found" });
    }

    return res.status(200).json({ data: userData });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Update Profile
const updateUser = async (req, res) => {
  try {
    let id = req.params.id;
    let userData = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ msg: "Invalid Id" });
    }

    if (Object.keys(userData).length === 0) {
      return res.status(400).json({ msg: "Bad Request ! No Data Provided." });
    }

    let { name, email, contactNo, address, password } = userData;

    if (name !== undefined) {
      if (!isValid(name)) {
        return res.status(400).json({ msg: "Name is Required" });
      }

      if (!isValidName(name)) {
        return res.status(400).json({ msg: "Invalid Name" });
      }
    }

    if (email !== undefined) {
      if (!isValid(email)) {
        return res.status(400).json({ msg: "Email is Required" });
      }

      if (!isValidEmail(email)) {
        return res.status(400).json({ msg: "Invalid Email" });
      }

      let duplicateEmail = await userModel.findOne({ email });

      if (duplicateEmail) {
        return res.status(400).json({ msg: "Email Already Exists" });
      }
    }

    if (contactNo !== undefined) {
      if (!isValid(contactNo)) {
        return res.status(400).json({ msg: "Contact Number is Required" });
      }

      if (!isValidContact(contactNo)) {
        return res.status(400).json({ msg: "Invalid Contact Number" });
      }

      let duplicateContact = await userModel.findOne({ contactNo });
      if (duplicateContact) {
        return res.status(400).json({ msg: "Contact Number Already Exists" });
      }
    }

    if (password !== undefined) {
      if (!isValid(password)) {
        return res.status(400).json({ msg: "Password is Required" });
      }

      if (!isValidPassword(password)) {
        return res.status(400).json({ msg: "Invalid Password" });
      }

      userData.password = await bcrypt.hash(password, salt)
    }

    if (address !== undefined) {
      if (!isValid(address)) {
        return res.status(400).json({ msg: "Address is Required" });
      }
    }

    let update = await userModel.findByIdAndUpdate(id, userData, { new: true });
    if (!update) {
      return res.status(404).json({ msg: "User Not Found" });
    }

    return res
      .status(200)
      .json({ msg: "User Updated Successfully", updatedData: update });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Delete User Profile
const deleteUser = async (req, res) => {
  try {
    let id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ msg: "Invalid Id" });
    }

    let deletedUser = await userModel.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ msg: "User Not Found" });
    }

    return res.status(200).json({ msg: "User Deleted Successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

module.exports = {
  signUpUser,
  getAllUser,
  getUser,
  loginUser,
  updateUser,
  deleteUser,
};
