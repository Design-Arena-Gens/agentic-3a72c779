import { generateToken } from "../utils/jwt.js";
import { User } from "../models/User.js";

const buildAuthResponse = (user) => {
  const token = generateToken(user);
  return {
    token,
    user: user.toJSON(),
  };
};

export const signup = async (req, res) => {
  try {
    const existing = await User.findOne({ email: req.body.email });
    if (existing) {
      return res
        .status(400)
        .json({ message: "Email already registered. Try logging in." });
    }
    const user = await User.create(req.body);
    const response = buildAuthResponse(user);
    return res.status(201).json(response);
  } catch (error) {
    console.error("Signup error:", error);
    return res
      .status(500)
      .json({ message: "Unable to create account. Please try again later." });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials." });
    }
    const response = buildAuthResponse(user);
    return res.json(response);
  } catch (error) {
    console.error("Login error:", error);
    return res
      .status(500)
      .json({ message: "Unable to login. Please try again later." });
  }
};

export const getProfile = async (req, res) => {
  const user = req.user;
  return res.json({ profile: user.profile, user: user.toJSON() });
};

export const updateProfile = async (req, res) => {
  try {
    const { height, weight, activityLevel, diseases = [] } = req.body;
    const user = req.user;
    user.profile = {
      height,
      weight,
      activityLevel,
      diseases,
      isCompleted:
        Boolean(height) &&
        Boolean(weight) &&
        Boolean(activityLevel) &&
        diseases.length >= 0,
    };
    await user.save();
    return res.json({ user: user.toJSON() });
  } catch (error) {
    console.error("Profile update error:", error);
    return res
      .status(500)
      .json({ message: "Unable to update profile. Try again later." });
  }
};
