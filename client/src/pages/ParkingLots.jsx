import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import useUser from "../hooks/useUser";
import useNotificationContext from "../hooks/useNotificationContext";

const ParkingLots = () => {
    const [lots, setLots] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useUser();
    const { notify } = useNotificationContext();
    const navigate = useNavigate();

    const isAdmin = user?.acctype === "admin";

    const removeParkingLot = async (id, name) => {
	try {
	    const res = await axios.delete(`/api/admin/parkinglot/${id}`);
	    if(res.status != 200) throw "Failed to remove parking lot...";
	    
	    setLots(lots.filter(lot => lot._id != id));
	}
	catch(err){
	    console.log(err);
	    notify(`filed to remove parking lot: ${name}`, 1);
	}
    }

    useEffect(() => {
	const fetchLots = async () => {
	    try {
		const res = await axios.get("/api/parking/parkinglots", {
		    withCredentials: true,
		});
		setLots(res.data.parkingLots);
	    } catch (err) {
		console.error("Failed to fetch parking lots", err);
	    } finally {
		setLoading(false);
	    }
	};

	fetchLots();
    }, []);

    if (loading) {
	return (
	    <main className="w-screen min-h-screen c-pri flex items-center justify-center">
		<p className="text-xl text-white">Loading parking lots...</p>
	    </main>
	);
    }

    return (
	<main className="w-screen min-h-screen c-pri pt-32 pb-20">
	    <div className="max-w-4xl mx-auto px-5 space-y-6">

		{/* Title + Add Button */}
		<div className="flex items-center justify-between mb-6">
		    <h1 className="text-4xl font-bold c-fore">
			Select a Parking Lot
		    </h1>

		    {isAdmin && (
			<button
			    onClick={() => navigate("/admin/parkinglot/add")}
			    className="
			    w-10 h-10
			    flex items-center justify-center
			    rounded-full
			    bg-white
			    text-2xl
			    font-bold
			    text-white
			    shadow-md
			    hover:shadow-xl
			    transition
			    "
			    title="Add Parking Lot"
			>
			    +
			</button>
		    )}
		</div>

		{lots.map((lot) => {
		    const available = lot.total_spots > lot.filled_spots;

		    return (
			<div
			    key={lot._id}
			    onClick={() => navigate(`/parkinglot/${lot._id}`)}
			    className={`
relative
rounded-xl p-6 shadow-lg cursor-pointer transition
${available
? "bg-white hover:shadow-2xl"
: "bg-red-100 border-2 border-red-500 cursor-not-allowed"}
`}
			>
			    {/* ADMIN ACTIONS */}
			    {isAdmin && (
				<div className="absolute top-4 right-4 flex gap-2">
				    <button
					onClick={(e) => {
					    e.stopPropagation();
					    navigate(`/admin/parkinglot/edit/${lot._id}`);
					}}
					className="
					px-3 py-1
					text-sm
					rounded-md
					bg-blue-600
					text-white
					hover:bg-blue-700
					transition
					"
					title="Edit Parking Lot"
				    >
					Edit
				    </button>

				    <button
					onClick={(e) => {
					    e.stopPropagation();
					    removeParkingLot(lot._id, lot.name);
					}}
					className="
					px-3 py-1
					text-sm
					rounded-md
					bg-red-600
					text-white
					hover:bg-red-700
					transition
					"
					title="Remove Parking Lot"
				    >
					Remove
				    </button>
				</div>
			    )}

			    {/* Header */}
			    <div className="flex justify-between items-center mb-4">
				<h2 className="text-2xl font-bold text-gray-800">
				    {lot.name}
				</h2>

				<span
				    className={`
px-4 py-1 rounded-full text-sm font-semibold
${available
? "bg-green-100 text-green-700"
: "bg-red-200 text-red-700"}
`}
				>
				    {available ? "Available" : "Full"}
				</span>
			    </div>

			    {/* Info Grid */}
			    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
				<div>
				    <p className="text-gray-500 text-sm">Vehicle Type</p>
				    <p className="font-semibold text-gray-800">
					{lot.vehicle_type}
				    </p>
				</div>

				<div>
				    <p className="text-gray-500 text-sm">Total Spaces</p>
				    <p className="font-semibold text-gray-800">
					{lot.total_spots}
				    </p>
				</div>

				<div>
				    <p className="text-gray-500 text-sm">Filled</p>
				    <p className="font-semibold text-gray-800">
					{lot.filled_spots}
				    </p>
				</div>

				<div>
				    <p className="text-gray-500 text-sm">Available</p>
				    <p
					className={`font-semibold ${
available ? "text-green-600" : "text-red-600"
}`}
				    >
					{lot.total_spots - lot.filled_spots}
				    </p>
				</div>
			    </div>
			</div>
		    );
		})}

		{lots.length === 0 && (
		    <p className="text-center text-gray-400">
			No parking lots available right now.
		    </p>
		)}
	    </div>
	</main>
    );
};

export default ParkingLots;
