import UserModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import Config from "../config/config.js";

const sendtokenresponse = (user, message, res) => {
  const token = jwt.sign(
    {
      id: user._id,
    },
    Config.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );

  res.cookie("token", token, {
    httpOnly: true,
    secure: Config.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    message,
    success: true,
    user: {
      id: user._id,
      fullname: user.fullname,
      email: user.email,
      contact: user.contact,
      role: user.role,
    },
  });
};

export const register = async (req, res) => {
  try {
    const { fullname, email, password, contact, role } = req.body;

    const existingUser = await UserModel.findOne({
      $or: [{ email }, { contact }],
    });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = await UserModel.create({
      fullname,
      email,
      password,
      contact,
      role,
    });

    sendtokenresponse(newUser, "User registered successfully", res);
  } catch (error) {
    console.error("Error in register controller:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const isexistinguser = await UserModel.findOne({ email });
    if (!isexistinguser) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const ismatch = await isexistinguser.comparePassword(password);
    if (!ismatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    sendtokenresponse(isexistinguser, "User logged in successfully", res);
  } catch (error) {
    console.error("Error in login controller:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const Googleauth = async (req, res) => {
  try {
    const { id, displayName, emails } = req.user;
    const email = emails[0].value;

    let user = await UserModel.findOne({ email });

    if (!user) {
      user = await UserModel.create({
        fullname: displayName,
        email,
        googleId: id,
        role: "buyer",
      });
    }

    // Set JWT cookie (can't use sendtokenresponse here since we need redirect, not JSON)
    const token = jwt.sign({ id: user._id }, Config.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: Config.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.redirect(Config.FRONTEND_URL);
  } catch (error) {
    console.error("Error in Google auth controller:", error);
    res.redirect(`${Config.FRONTEND_URL}/login`);
  }
};

export const getme = async (req, res) => {
  try {
    const user = req.user.id;

    const data = await UserModel.findById({ _id: user }).select(" -password ");

    return res.status(200).json({ data });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("token");

    res.redirect(Config.FRONTEND_URL);
  } catch (error) {
    console.error("Error in logout controller:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export default register;
