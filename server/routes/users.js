import { Router } from "express";
import { db } from "../database.js";
import path from "path";
import fs from "fs/promises";
import { v4 as uuid } from "uuid";
import multer from "multer";
import authenticate from "../middlewares/authenticate.js";

const usersRouter = Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
	cb(null, "./uploads/profiles/");
    },

    filename: (req, file, cb) => {
	const ext = path.extname(file.originalname);

	const uniqueName =
	    `${uuid()}${ext}`;

	cb(null, uniqueName);
    },
});
const upload = multer({ storage });

usersRouter.get("/me", authenticate, (req, res) => {
    const { password, ...user } = req.user;
    res.status(200).json({ user: user });
})

usersRouter.put("/update", authenticate, upload.single("file"), async (req, res) => {
    const userId = req.user._id; // current user that's making the request
    let { name, username, phone, email, address } = req.body; // user provided updated fields
    email = email.toLowerCase();

    try {
	const existing = await db.collection("users")
	    // searching for existing user by
	    // and( not(me), or(username, email))
	    .findOne({ _id: { $ne: userId }, $or: [{ username }, { email }, { phone }] }); 

	if(existing){
	    let errorMessage = "";
	    if(existing.username === username) errorMessage = "user with that username already exists";
	    else if(existing.email === email) errorMessage = "user with that email already exists";
	    else if(existing.phone === phone) errorMessage = "user with that phone number already exists";
	    else errorMessage = "user with these credentials already exists";

	    const error = new Error(errorMessage); // if found, throw error
	    error.status = 409;
	    throw error;
	}

	const newRecord = {
	    name: name,
	    username: username,
	    phone: phone,
	    email: email,
	    address: address,
	}

	if(req.file){
	    newRecord.profile = req.file.filename;

	    if(req.user.profile !== "user.png"){
		const oldProfile = path.join(process.cwd(), "uploads", "profiles", req.user.profile);

		try {
		    await fs.unlink(oldProfile);
		}
		catch(err){
		    if(err.code !== "ENOENT"){
			console.error(`error while deleting the old profile picture: ${err}`);
		    }
		}
	    }
	}

	await db.collection("users")
	.updateOne({ _id: userId }, { $set: newRecord });

	res.status(200).json({ message: "user updated successfully" })

    } catch(err){
	if(err.status === 409) res.status(409).json({ message: err.message });
	console.error(err);
    }
})

export default usersRouter;
