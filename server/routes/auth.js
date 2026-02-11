import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db } from "../database.js";

// middleware
import authenticate from "../middlewares/authenticate.js";
const authRouter = Router();

authRouter.get("/", authenticate, async (req, res) => {
    if(req.authStatus.code === 200)
	res.status(200).json({ message: "authenticated" });
})

authRouter.post("/register", async (req, res) => {
    let { username, email, password } = req.body;   
    email = email.toLowerCase();

    const user = await db.collection("users").findOne({ $or: [{ username }, { email }] });
    if(user) return res.status(409).json({ message: `user already exists` });

    const hashword = await bcrypt.hash(password, 10);

    const result = await db.collection("users").insertOne({
	name: "",
	username: username,
	email: email,
	password: hashword,
	phone: "",
	address: "",
	acctype: "user",
	joined: Date.now(),
	profile: "user.png",
	bookings: []
    });

    const token = jwt.sign(
	{userId: result.insertedId},
	process.env.JWT_SECRET,
	{ expiresIn: "7d"}
    );

    res.cookie("token", token, {
	httpOnly: true,
	secure: false,
	sameSite: "lax",
	maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({ message: "register successful" });
})

authRouter.post("/login", async (req, res) => {
    let { email, password } = req.body;
    email = email.toLowerCase();

    const user = await db.collection("users").findOne({ email });
    if(!user) return res.status(404).json({ message: "user not found" });

    if(!await bcrypt.compare(password, user.password)) return res.status(401).json({ message: "invalid credentials "});
    
    const token = jwt.sign(
	{ userId: user._id },
	process.env.JWT_SECRET,
	{ expiresIn: "7d" }
    );

    res.cookie("token", token, {
	httpOnly: true,
	secure: false,
	sameSite: "lax",
	maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(200).json({ message: "login successful" })
})

authRouter.delete("/logout", authenticate, (_, res) => {
    res.clearCookie("token", { httpOnly: true });
    res.status(200).json({ message: "success" });
})

export default authRouter;
