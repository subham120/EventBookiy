import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const sendAuth = (user, status, res) => {
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
  res.status(status).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
};

export const register = async (req, res) => {
  if (await User.findOne({ email: req.body.email })) return res.status(400).json({ message: "Email exists" });
  const password = await bcrypt.hash(req.body.password, 10);
  const user = await User.create({ ...req.body, password });
  sendAuth(user, 201, res);
};

export const login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
  sendAuth(user, 200, res);
};
