import { Router } from "express";
import { db } from "../database.js";
import authenticate from "../middlewares/authenticate.js";
import { ObjectId } from "mongodb";

const adminRouter = Router();

// delete parking lot and it's corresponding parking spots
adminRouter.delete("/parkinglot/:id", authenticate, async (req, res) => {
    if(req.user.acctype !== "admin") return res.status(403).json({ message: "cannot access admin only routes" });

    const id = req.params.id;
    try {
	let result = await db.collection("parkinglots").deleteOne({ _id: new ObjectId(id) }); // delete parking lot
	result = await db.collection("parkingspots").deleteMany({ parkinglot_id: id }); // delete parking spots that belong to the deleted parking lot

	res.status(200).json({ message: "success" });
    }
    catch(err){
	console.error(err);
	res.status(400).json({ message: "failure" });
    }

})

export default adminRouter;
