import jwt from "jsonwebtoken";
import { ObjectId } from "mongodb";
import { db } from "../database.js";

export default async function authenticate(req, res, next){
    const token = req.cookies.token;

    if(!token) return res.status(401).json({ message: "unauthenticated" });

    try {
	const decoded = jwt.verify(token, process.env.JWT_SECRET);

	const user = await db.collection("users").findOne({ _id: new ObjectId(decoded.userId) });
	
	if(!user){
	    res.clearCookie("token", { httpOnly: true }); //user not found
	    res.status(404).json({ message: "user not found" });
	    return;
	}
	
	req.user = user;
	req.authStatus = {
	    message: "authenticated",
	    code: 200
	}

	next();
    } catch(err){
	res.clearCookie("token", { httpOnly: true });
	res.status(400).json({ message: "bad request" });
    }
}
