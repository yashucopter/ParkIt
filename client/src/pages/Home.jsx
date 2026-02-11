import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import useNotificationContext from "../hooks/useNotificationContext";

const Home = () => {
    const [bookingsStats, setBookingsStats] = useState({});
    const { notify } = useNotificationContext();

    useEffect(() => {
	(async () => {
	    try {
		const result = await axios.get("/api/booking/stats/me", {withCredentials: true});

		if(!result.data.details){
		    notify("error occured while fetching user statistics", 1);
		    return;
		}

		setBookingsStats(result.data.details);
	    }
	    catch(err){
		console.error(err);
		notify("error occured while fetching user statistics.", 1);
	    }
	})()
    }, []);

    return (
	<main className="min-h-screen c-pri text-white pt-32 pb-20">
	    <div className="max-w-7xl mx-auto px-5">

		{/* Welcome Section */}
		<section className="text-center mb-16">
		    <h1 className="text-5xl font-bold mb-4">
			Welcome back to <span className="c-fore">ParkIt</span>
		    </h1>
		    <p className="text-gray-300 text-lg">
			Manage your parking, bookings, and profile — all in one place.
		    </p>
		</section>

		{/* Quick Actions */}
		<section className="grid grid-cols-1 md:grid-cols-3 gap-8">

		    {/* Parking Lot */}
		    <Link
			to="/parkinglots"
			className="c-sec rounded-xl p-8 shadow-lg hover:shadow-2xl transition text-center"
		    >
			<h2 className="text-2xl font-bold mb-3 c-fore">
			    View Parking Lot
			</h2>
			<p className="text-gray-700">
			    Check real-time parking availability and reserve a spot.
			</p>
		    </Link>

		    {/* Current Bookings */}
		    <Link
			to="/bookings"
			className="c-sec rounded-xl p-8 shadow-lg hover:shadow-2xl transition text-center"
		    >
			<h2 className="text-2xl font-bold mb-3 c-fore">
			    Current Bookings
			</h2>
			<p className="text-gray-700">
			    View, manage, or cancel your active parking bookings.
			</p>
		    </Link>

		    {/* Profile */}
		    <Link
			to="/profile"
			className="c-sec rounded-xl p-8 shadow-lg hover:shadow-2xl transition text-center"
		    >
			<h2 className="text-2xl font-bold mb-3 c-fore">
			    Your Profile
			</h2>
			<p className="text-gray-700">
			    Update personal details and view parking statistics.
			</p>
		    </Link>

		</section>

		{/* Stats Preview */}
		<section className="mt-20 c-sec rounded-xl p-10 shadow-md">
		    <h2 className="text-3xl font-bold mb-8 text-center c-fore">
			Your Parking Summary
		    </h2>

		    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
			<div className="p-6 bg-white rounded-lg">
			    <p className="text-3xl font-bold text-blue-600">{bookingsStats.activeBookings}</p>
			    <p className="text-gray-700">Active Bookings</p>
			</div>

			<div className="p-6 bg-white rounded-lg">
			    <p className="text-3xl font-bold text-blue-600">{bookingsStats.totalBookings}</p>
			    <p className="text-gray-700">Total Bookings</p>
			</div>

			<div className="p-6 bg-white rounded-lg">
			    <p className="text-3xl font-bold !text-blue-600">₹{bookingsStats.totalSpent}</p>
			    <p className="text-gray-700">Total Spent</p>
			</div>
		    </div>
		</section>

	    </div>
	</main>
    );
};

export default Home;

