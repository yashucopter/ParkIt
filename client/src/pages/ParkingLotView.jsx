import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import useNotificationContext from "../hooks/useNotificationContext";

const ParkingLotView = () => {
    const { notify } = useNotificationContext();
    const navigate = useNavigate();
    const [spots, setSpots] = useState([]);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();

    useEffect(() => {
	(async () => {
	    try {
		const res = await axios.get(`/api/parking/parkingspots/${id}`);

		setSpots(res.data.spots);
		setLoading(false);
	    }
	    catch(err){
		console.log(err);
		notify("error while loading parking spots", 1, 3000);
		navigate("/parkinglots", { replace: true });
	    }
	})()
    }, [])

    if (loading) {
	return (
	    <main className="w-screen min-h-screen c-pri flex items-center justify-center">
		<p className="text-xl text-white">Loading parking lots...</p>
	    </main>
	);
    }


    return (
	<main className="w-screen min-h-screen c-sec">

	    {/* Page Header */}
	    <section className="c-pri pt-32 pb-20 text-center">
		<h1 className="text-4xl font-bold c-fore">
		    Parking Lot Overview
		</h1>
		<p className="mt-3 text-gray-300">
		    Live availability of parking spots
		</p>
	    </section>

	    {/* Parking Grid */}
	    <section className="py-20 border">
		<div className="max-w-7xl mx-auto px-5">

		    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
			{spots.map((spot, index) => (
			    <Link
				to={`/spot/${index + 1}-${spot._id}`}
				key={index}
				className={`
				    aspect-[3/4] rounded-xl flex flex-col items-center justify-center
				    font-semibold shadow-md border transition-all cursor-pointer
				    hover:scale-[1.02]
				    ${
				    spot.status
				    ? "c-pri border-green-500 text-green-400"
				    : "c-pri border-red-500 text-red-400"
				    }
				    `}
			    >
				<p className="text-lg">spot {index + 1}</p>

				<span
				    className={`
				    mt-2 px-3 py-1 text-xs rounded-full font-bold
				    ${
				    spot.status
				    ? "bg-green-500/20 text-green-400"
				    : "bg-red-500/20 text-red-400"
				    }
				    `}
				>
				    {spot.status ? "OPEN" : "RESERVED"}
				</span>
			    </Link>
			))}
		    </div>

		    {/* Legend */}
		    <div className="mt-12 flex justify-center gap-10 text-sm">
			<div className="flex items-center gap-2">
			    <span className="w-4 h-4 rounded bg-green-500"></span>
			    <span className="text-gray-700">Open</span>
			</div>

			<div className="flex items-center gap-2">
			    <span className="w-4 h-4 rounded bg-red-500"></span>
			    <span className="text-gray-700">Reserved</span>
			</div>
		    </div>

		</div>
	    </section>
	</main>
    );
};

export default ParkingLotView;

