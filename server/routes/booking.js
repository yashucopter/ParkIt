import { Router } from "express";
import { db } from "../database.js";
import authenticate from "../middlewares/authenticate.js";
import { ObjectId } from "mongodb";

const bookingRouter = Router();

// get user bookings
bookingRouter.get("/bookings/me", authenticate, async (req, res) => {
    const userId = req.user._id;

    try {
	let bookingDetails = [];

	let bookings = await db.collection("bookings").find({
	    user_id: userId.toString(),
	    active: true
	})
	bookings = await bookings.toArray();

	for(let booking of bookings){
	    const data = {};

	    let spotDetail = await db.collection("parkingspots").findOne({ _id: new ObjectId(booking.spot_id) });
	    let parkingLotDetail = await db.collection("parkinglots").findOne({ _id: new ObjectId(spotDetail.parkinglot_id) });

	    data._id = booking._id.toString(),
	    data.reservedAt = booking.reserved_on,
	    data.availableAt = booking.expiry,
	    data.vehicle = booking.vehicle_licence_plate;
	    data.spotId = booking.spot_id

	    data.parkingLotName = parkingLotDetail.name;
	    data.cost = spotDetail.cost;

	    bookingDetails.push(data);
	}

	res.status(200).json({ message: "success", bookings: bookingDetails });
    }
    catch(err){
	console.error(err);
	res.status(400).json({ message: "failure" });
    }
})

// remove user's parking registration
bookingRouter.delete("/delete/:id", authenticate, async (req, res) => {
    const id = req.params.id;
    try {
	let spotDetails = await db.collection("parkingspots").findOne({ _id: new ObjectId(id) }); // get current parking lot details
	let bookingDetails = await db.collection("bookings").findOne({ // get booking details of current parking spot
	    spot_id: id,
	    active: true
	});

	await db.collection("parkingspots").updateOne({ _id: new ObjectId(id) }, { // make the parking spot available again (status = true)
	    $set: {
		status: true
	    }
	});

	await db.collection("parkinglots").updateOne({ _id: new ObjectId(spotDetails.parkinglot_id) }, { // decrement filled spots of the parking lot
	    $inc: {
		filled_spots: -1
	    }
	})

	await db.collection("users").updateOne({ _id: new ObjectId(bookingDetails.user_id) }, { // pop the booking id from bookings array from user
	    $pull: {
		bookings: new ObjectId(bookingDetails._id)
	    }
	})

	await db.collection("bookings").updateOne({ _id: new ObjectId(bookingDetails._id) }, { // set the activity status of current booking to false
	    $set: {
		active: false
	    }
	})

	res.status(200).json({ message: "success" });
    }
    catch(err){
	console.error(err);
	res.status(400).json({ message: "failure" });
    }
})

// get reservation info of a parking spot
bookingRouter.get("/bookinginfo/:id", authenticate, async (req, res) => {
    const { id } = req.params;

    try {
	const bookingResult = await db.collection("bookings").findOne({
	    spot_id: id,
	    active: true
	})
	
	const userResult = await db.collection("users").findOne({ _id: new ObjectId(bookingResult.user_id) });

	res.status(200).json({ message: "success", details: {
	    name: userResult.name,
	    username: userResult.username,
	    email: userResult.email,
	    reservedAt: bookingResult.reserved_on,
	    availableAt: bookingResult.expiry,
	    vehicle: bookingResult.vehicle_licence_plate
	} });
    }
    catch(err){
	// this will always create an error for the spots that are filled but don't have any booking information (dummy data)
	console.error(err);
	console.log(`^ EXPECTED ERROR`);
	res.status(400).json({ message: "failure" });
    }
})

// handle reservation
bookingRouter.post("/book", authenticate, async (req, res) => {
    const user = req.user;
    if(!user.name || !user.phone || !user.address) return res.status(400).json({ message: "incomplete profile" });
    if(user.bookings.length >= 3 && user.acctype === "user") return res.status(403).json({ message: "can not book more than 3 parking spots at the same time." });
    
    const { days, vehicleLicencePlate, spotId, parkingLotId } = req.body; 
    try {
	const booking_id = new ObjectId();
	const reservationDate = new Date();
	const expiry = new Date(reservationDate.getTime());
	expiry.setDate(reservationDate.getDate() + days);

	await db.collection("bookings").insertOne({
	    _id: booking_id,
	    user_id: user._id.toString(),
	    reserved_on: reservationDate.getTime(),
	    expiry: expiry.getTime(),
	    vehicle_licence_plate: vehicleLicencePlate,
	    active: true,
	    spot_id: spotId
	})

	await db.collection("parkingspots").updateOne({ _id: new ObjectId(spotId) }, {
	    $set: {
		status: false
	    }
	})

	await db.collection("parkinglots").updateOne({ _id: new ObjectId(parkingLotId) }, {
	    $inc: {
		filled_spots: 1
	    }
	})

	const userBookings = user.bookings;
	userBookings.push(booking_id);

	await db.collection("users").updateOne({ _id: user._id }, {
	    $set: {
		bookings: userBookings
	    }
	});

	res.status(200).json({ message: "success", details: {
	    name: user.name,
	    username: user.username,
	    email: user.email,
	    reservedAt: reservationDate,
	    availableAt: expiry,
	    vehicle: vehicleLicencePlate
	} });
    }
    catch(err){
	console.error(err);
	res.status(400).json({ message: "filure" });
    }

})

bookingRouter.get("/stats/me", authenticate, async (req, res) => {
    const id = req.user._id;

    try {
	const bookingsData = {
	    activeBookings: 0,
	    totalBookings: 0,
	    totalSpent: 0
	};

	let bookings = await db.collection("bookings").find({
	    user_id: id.toString(),
	});

	bookings = await bookings.toArray();

	for(let booking of bookings){
	    let spot = await db.collection("parkingspots").findOne({ _id: new ObjectId(booking.spot_id) });
	    let timeDiff = Math.abs(new Date(booking.reserved_on) - new Date(booking.expiry));
	    let days = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

	    if(booking.active) bookingsData.activeBookings++;
	    bookingsData.totalBookings++;
	    bookingsData.totalSpent += spot.cost * days;
	}

	res.status(200).json({ message: "success", details: bookingsData });

    }
    catch(err){
	console.error(err);
	res.status(400).json({ message: "failure" });
    }

})

export default bookingRouter;
