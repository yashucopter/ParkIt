import { Router } from "express";
import { db } from "../database.js";

import authenticate from "../middlewares/authenticate.js";
import { ObjectId } from "mongodb";

const parkingRouter = Router();

//get parking lot by id
parkingRouter.get("/parkinglot/:id", authenticate, async (req, res) => {
    const id = req.params.id;

    try {
	const parkingLot = await db.collection("parkinglots").findOne({ _id: new ObjectId(id) });
	res.status(200).json({ parkingLot: parkingLot });
    }
    catch(err){
	console.error(`error while fetching parkinglot: ${err}`);
	res.status(400).json({ error: "could not fetch parking lot from database" });
    }
})

//update parking lot by id
parkingRouter.put("/parkinglot/:id", authenticate, async (req, res) => {
    const id = req.params.id;
    const { name, vehicle, cost } = req.body;

    try {
	const parkingLot = await db.collection("parkinglots").updateOne({ _id: new ObjectId(id) }, {
		$set: { name: name, vehicle_type: vehicle, cost: cost }
	    });
	await db.collection("parkingspots").updateMany({ parkinglot_id: id}, {
		$set: { cost: cost }
	})
	res.status(200).json({ message: "success" });
    }
    catch(err){
	console.error(`error while updating parkinglot: ${err}`);
	res.status(400).json({ error: "could not update parking lot in database" });
    }
})

// get all parking lots
parkingRouter.get("/parkinglots", authenticate, async (req, res) => {
    let parkingLots = [];
    try {
	parkingLots = await db.collection("parkinglots").find().toArray();	
	res.status(200).json({ parkingLots: parkingLots });
    }
    catch(err){
	console.error(`error while fetching parkinglots: ${err}`);
	res.status(400).json({ error: "could not fetch parking lots from database" });
    }
})

// get parking spots from parking lot id
parkingRouter.get("/parkingspots/:id", authenticate, async (req, res) => {
    const parkingLotId = req.params.id;

    try {
	const result = await db.collection("parkingspots").find({ parkinglot_id: parkingLotId });
	res.status(200).json({ message: "success", spots: await result.toArray() });
	return;
    }
    catch(err){
	console.error(`error occured while fetching parking spots: ${err}`);
	res.status(400).json({ message: "failure" });
    }
})

// get parking spot from spot id
parkingRouter.get("/parkingspot/:id", authenticate, async (req, res) => {
    const parkingSpotId = req.params.id;

    try {
	const result = await db.collection("parkingspots").findOne({ _id: new ObjectId(parkingSpotId) });
	res.status(200).json({ message: "success", spot: result });
	return;
    }
    catch(err){
	console.error(`error occured while fetching parking spot: ${err}`);
	res.status(400).json({ message: "failure" });
    }

})

// insert a parking lot + generate spots
parkingRouter.post("/parkinglot", authenticate, async (req, res) => {
    if(req.user.acctype !== "admin") return res.status(401).json({ message: "cannot access admin only routes" });

    let { name,
	totalSpaces = 24,
	filledSpaces = 0,
	vehicleType,
	cost} = req.body;

    const openSpots = Array.from({ length: totalSpaces }, (_, i) => i + 1);
    const filledSpots = [];

    for(let i = 0; i < filledSpaces; i++){
	const index = Math.floor(Math.random() * openSpots.length);
	filledSpots.push(openSpots.splice(index, 1)[0]);
    }

    const parkingLotId = new ObjectId();
    
    const spots = [];
    for(let i = 0; i < totalSpaces; i++){
	let isFilled = filledSpots.includes(i + 1);

	let spot = {
	    parkinglot_id: parkingLotId.toString(),
	    status: !isFilled,
	    booking_id: isFilled ? new ObjectId().toString() : "",
	    cost: cost
	}
	
	spots.push(spot);
    }

    try {
	let result = await db.collection("parkinglots").insertOne({
	    _id: parkingLotId,
	    name: name,
	    vehicle_type: vehicleType,
	    total_spots: totalSpaces,
	    filled_spots: filledSpaces,
	    cost: cost
	})
	if(!result.insertedId) return console.error(`error occured while creating a new parking lot entry in the database`);

	result = await db.collection("parkingspots").insertMany(spots);
	if(!result.acknowledged) return console.error(`error occured while creating a new parking lot entry in the database`);

	res.status(201).json({ message: "success" });
    }
    catch(err){
	console.error(`error occured while creating parking lot or parking slots: ${err}`);
	res.status(400).json({ message: "failure creating parkinglot" });
    }
})

export default parkingRouter;
