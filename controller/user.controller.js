const UserModel = require("../models/user.models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { generateToken } = require("../utils/tokengenerator");

module.exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const user = await UserModel.findOne({
      email,
    });

    if (user) {
      return res.status(400).json({
        message: "user already exist with this email id",
      });
    }

    const hash = await bcrypt.hash(password, 10);
    const newUser = await UserModel.create({
      name,
      email,
      hash,
    });

    const token = generateToken(newUser._id);

    res.status(201).json({
      message: "signup successfully",
      token,
      user: {
        id: newUser._id,
        email: newUser.email,
        name: newUser.name,
      },
    });
  } catch (err) {}
};
