import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import useUser from "../hooks/useUser";
import useNotificationContext from "../hooks/useNotificationContext";

const ParkingSpotDetails = () => {
    let { id } = useParams();
    const { user, fetchUser } = useUser();
    const [spot, setSpot] = useState({});
    const [days, setDays] = useState(1);
    const [loading, setLoading] = useState(true);
    const [vehicle, setVehicle] = useState("");
    const { notify } = useNotificationContext();
    const [tracker, setTracker] = useState(false);
    const [reservedInfo, setReservedInfo] = useState({
        name: "Rohan Sharma",
        username: "rohan_s",
        email: "rohan@example.com",
        reservedAt: "12 Sep 2026, 10:30 AM",
        availableAt: "15 Sep 2026, 10:30 AM",
        vehicle: "KA05MH2345)",
    });

    id = id.split("-");
    const price = spot.cost * days;

    const handleSubmit = async (e) => {
	e.preventDefault();

	const licencePlatePattern = /^([A-Z]{2})([0-9]{2})([A-Z]{2})([0-9]{4})$/;

	if(!licencePlatePattern.test(vehicle)){
	    notify("enter a valid licence plate number (GJ03HJ0001)", 1);
	    return;
	}

	try {
	    const res = await axios.post("/api/booking/book",{
		days: days,
		vehicleLicencePlate: vehicle,
		spotId: spot._id,
		parkingLotId: spot.parkinglot_id
	    }, { withCredentials: true });

	    if(res.status != 200) console.log(`unexpected status code: ${res.status}`);
	    setReservedInfo(res.data.details);
	    setTracker(!tracker);
	    fetchUser();
	}
	catch(err){
	    if(err.response?.status === 403){
		notify(err.response.data.message, 1, 3000);
		return
	    }

	    if(err.response?.status === 400 && err.response?.data.message === "incomplete profile"){
		notify("Incomplete profile. visit profile to complete it.", 1, 3000)
		return;
	    }
	    console.error(err);
	    notify(`error occured while booking parking spot.`, 1);
	}
    }

    const removeUser = async () => {
	try {
	    await axios.delete(`/api/booking/delete/${id[1]}`);
	    setDays(1);
	    setVehicle("");
	    setTracker(!tracker)    
	}
	catch(err){
	    console.error(err);
	    notify("failed to delete user reservation.", 1);
	}
    }

    useEffect(() => {
	(async () => {
	    try {
		let parkingSpotResult = await axios.get(`/api/parking/parkingspot/${id[1]}`, {
		    withCredentials: true
		});
		setLoading(false);

		if(!parkingSpotResult.data.spot.status){
		    let bookingInfo = await axios.get(`/api/booking/bookinginfo/${id[1]}`, {
			withCredentials: true
		    });

		    if(bookingInfo.data.details) setReservedInfo(bookingInfo.data.details);

		}
		setSpot(parkingSpotResult.data.spot);
	    }
	    catch(err){
		console.error(err);
	    }

	})()
    }, [tracker])

    if (loading) {
	return (
	    <main className="w-screen min-h-screen c-pri flex items-center justify-center">
		<p className="text-xl text-white">Loading parking spot...</p>
	    </main>
	);
    }

    return (
        <main className="w-screen min-h-screen c-pri pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 md:grid-cols-3 gap-10">

                {/* LEFT CARD */}
                <div
                    className={`
                        rounded-xl p-8 shadow-xl
                        ${spot.status ? "bg-green-500/10 border border-green-500" : "bg-red-500/10 border border-red-500"}
                    `}
                >
                    <h2 className="text-3xl font-bold mb-4">
                        Parking Spot #{id[0]}
                    </h2>

                    <p className="text-sm mb-6">
                        Status:{" "}
                        <span className={spot.status ? "text-green-400 font-bold" : "text-red-400 font-bold"}>
                            {spot.status ? "OPEN" : "RESERVED" }
                        </span>
                    </p>

		    {spot.status ? (
			<>
			    <div className="text-lg font-semibold mb-2">
				Price
			    </div>
			    <p className="text-2xl font-bold c-fore">
				₹{price} <span className="text-sm font-normal">/ day</span>
			    </p>
			</>
			)
			: <></>
		    }
                </div>

                {/* RIGHT SIDE */}
                <div className="md:col-span-2">
                    {!spot.status ? (
                        /* RESERVED VIEW */
                        <div className="bg-white rounded-xl p-8 shadow-lg">
                            <h3 className="text-2xl font-bold mb-6 text-red-500">
                                Reserved Details
                            </h3>

                            <div className="space-y-3 text-gray-700">
                                <p><b>Name:</b> {reservedInfo.name}</p>
                                <p><b>Username:</b> @{reservedInfo.username}</p>
                                <p><b>Email:</b> {reservedInfo.email}</p>
                                <p><b>Reserved At:</b> {new Date(reservedInfo.reservedAt).toLocaleString().split(", ").join(" at ")}</p>
                                <p><b>Available Again:</b> {new Date(reservedInfo.availableAt).toLocaleString().split(", ").join(" at ")}</p>
                                <p><b>Vehicle:</b> {reservedInfo.vehicle}</p>
                            </div>
                        </div>
                    ) : (
                        /* OPEN VIEW */
                        <div className="bg-white rounded-xl p-8 shadow-lg">
                            <h3 className="text-2xl font-bold mb-6 text-green-500">
                                Reserve This Spot
                            </h3>

                            <form onSubmit={handleSubmit} className="space-y-6 c-fore">
                                <div>
                                    <label className="block font-medium mb-2">
                                        Number of days
                                    </label>
                                    <input
                                        type="number"
                                        min="1"
					required
                                        value={days}
                                        onChange={(e) => setDays(Number(e.target.value))}
                                        className="w-full px-4 text-black py-3 border rounded-lg"
                                    />
                                </div>

                                <div>
                                    <label className="block font-medium mb-2">
                                        Vehicle Licence Plate
                                    </label>
                                    <input
                                        type="text"
                                        value={vehicle}
                                        onChange={(e) => setVehicle(e.target.value)}
					required
                                        className="w-full px-4 py-3 border text-black rounded-lg"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3 rounded-lg bg-green-600 text-white font-bold hover:bg-green-700 transition"
                                >
                                    Reserve for ₹{price}
                                </button>
                            </form>
                        </div>
                    )}
                </div>

		{user.acctype === "admin" && !spot.status ? (
			<button className="col-span-3 !bg-gray-900 border !border-white
			border-[1px] justify-self-end hover:!bg-gray-800
			"
			title="remove user from parkingspot"
			onClick={removeUser}
			>
			Remove User</button>
		) : null} 

            </div>
        </main>
    );
};

export default ParkingSpotDetails;

