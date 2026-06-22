const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv").config();
const Stripe = require("stripe");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

const PORT = process.env.PORT || 8080;
const JWT_SECRET = process.env.JWT_SECRET;

mongoose.set("strictQuery", false);
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => console.log("Connected to database"))
  .catch((err) => console.log(err));

const userSchema = mongoose.Schema({
  firstName: String,
  lastName: String,
  email: { type: String, unique: true },
  password: String,
  confirmPassword: String,
  image: String,
  role: { type: String, default: "User" },
});

const userModel = mongoose.model("user", userSchema);

const productSchema = mongoose.Schema({
  name: String,
  category: String,
  image: String,
  price: Number,
  description: String,
});

const productModel = mongoose.model("product", productSchema);

const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized", alert: false });
  }
  try {
    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token", alert: false });
  }
};

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/users", async (req, res) => {
  const data = await userModel.find({});
  res.json(data);
});

app.post("/signup", async (req, res) => {
  const { email, password } = req.body;
  try {
    const existing = await userModel.findOne({ email });
    if (existing) {
      return res.send({ message: "Email id is already registered", alert: false });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = userModel({ ...req.body, password: hashedPassword, confirmPassword: hashedPassword });
    await user.save();
    res.send({ message: "Successfully signed up", alert: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error", alert: false });
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await userModel.findOne({ email });
    if (!result) {
      return res.send({ message: "Email not Registered! Please Sign up.", alert: false });
    }
    const match = await bcrypt.compare(password, result.password);
    if (!match) {
      return res.send({ message: "Incorrect password", alert: false });
    }
    const token = jwt.sign(
      { _id: result._id, email: result.email, role: result.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );
    const dataSend = {
      _id: result._id,
      firstName: result.firstName,
      lastName: result.lastName,
      email: result.email,
      image: result.image,
      role: result.role,
    };
    res.send({
      message: "Successfully Logged In",
      alert: true,
      data: dataSend,
      token,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error", alert: false });
  }
});

app.post("/uploadProduct", authMiddleware, async (req, res) => {
  const data = await productModel(req.body);
  await data.save();
  res.send({ message: "Added" });
});

app.get("/product", async (req, res) => {
  const data = await productModel.find({});
  res.send(JSON.stringify(data));
});

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.post("/create-checkout-session", async (req, res) => {
  try {
    const params = {
      submit_type: "pay",
      mode: "payment",
      payment_method_types: ["card"],
      billing_address_collection: "auto",
      shipping_options: [{ shipping_rate: "shr_1NaZ3QSGLPNiaLBBQHWElQ8P" }],
      line_items: req.body.map((item) => ({
        price_data: {
          currency: "inr",
          product_data: { name: item.name },
          unit_amount: item.price * 100,
        },
        adjustable_quantity: { enabled: true, minimum: 1 },
        quantity: item.qty,
      })),
      success_url: `${process.env.FRONTEND_URL}/success`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel`,
    };
    const session = await stripe.checkout.sessions.create(params);
    res.status(200).json(session.id);
  } catch (err) {
    res.status(err.statusCode || 500).json(err.message);
  }
});

app.listen(PORT, () => console.log("Server is running at port : " + PORT));
