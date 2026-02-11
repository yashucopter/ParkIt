import { useEffect, useState } from "react";
import axios from "axios";

const Bookings = () => {
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
	(async () => {
	    try {
		const result = await axios.get("/api/booking/bookings/me", {withCredentials: true});
		setBookings(result.data.bookings);
		setLoading(false);
	    }
	    catch(err){
		console.error(err);
	    }
	})()
    }, [loading]);

    const handleDeleteBooking = async (spotId) => {
	await axios.delete(`/api/booking/delete/${spotId}`, {withCredentials: true});
	setLoading(true);
    };

    if(loading){
	return (
	    <main className="w-screen min-h-screen c-pri flex items-center justify-center">
		<p className="text-xl text-white">Loading current bookings...</p>
	    </main>
	);
    }

    return (
	<main className="w-screen min-h-screen c-pri pt-32 pb-20">
	    <div className="max-w-6xl mx-auto px-5">

		<h1 className="text-4xl font-bold text-center mb-12 c-fore">
		    My Bookings
		</h1>

		{bookings.length === 0 ? (
		    <p className="text-center text-gray-400">
			You have no active bookings.
		    </p>
		) : (
			<div className="flex flex-col items-center gap-8">
			    {bookings.map((booking) => (
				<div
				    key={booking._id}
				    className="
				    relative
				    w-full max-w-xl
				    c-sec
				    rounded-xl
				    shadow-xl
				    p-6
				    "
				>
				    {/* Parking Lot */}
				    <h2 className="text-2xl font-bold c-fore mb-4">
					{booking.parkingLotName}
				    </h2>

				    {/* Details */}
				    <div className="space-y-2 text-gray-700">
					<p>
					    <span className="font-semibold">Spot ID:</span>{" "}
					    {booking.spotId}
					</p>

					<p>
					    <span className="font-semibold">Reserved On:</span>{" "}
					    {new Date(booking.reservedAt).toLocaleString().split(", ").join(" at ")}
					</p>

					<p>
					    <span className="font-semibold">Expires On:</span>{" "}
					    {new Date(booking.availableAt).toLocaleString().split(", ").join(" at ")}
					</p>

					<p>
					    <span className="font-semibold">Vehicle:</span>{" "}
					    {booking.vehicle}
					</p>

					<p>
					    <span className="font-semibold">Cost:</span>{" "}
					    {booking.cost}
					</p>
				    </div>

				    {/* Delete Button */}
				    <button
					onClick={() => {
					    setSelectedBooking(booking);
					    setShowConfirm(true);
					}}
					className="
					absolute
					bottom-4
					right-4
					w-10
					h-10
					rounded-md
					bg-red-600
					text-white
					font-bold
					flex
					items-center
					justify-center
					hover:bg-red-700
					transition
					"
				    >
					✕
				    </button>

				</div>
			    ))}
			</div>
		    )}

	    </div>

	    {showConfirm && (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
		    <div className="c-sec rounded-xl shadow-2xl p-8 w-full max-w-md">

			<h2 className="text-2xl font-bold mb-4 text-center c-fore">
			    Cancel Booking?
			</h2>

			<p className="text-gray-700 text-center mb-6">
			    Are you sure you want to cancel your booking at
			    <span className="font-semibold">
				{" "}{selectedBooking?.parkingLotName}
			    </span>
			    ?
			</p>

			<div className="flex gap-4">
			    <button
				onClick={() => {
				    setShowConfirm(false);
				    setSelectedBooking(null);
				}}
				className="
				flex-1
				py-3
				rounded-lg
				border
				border-gray-300
				text-gray-400
				hover:bg-gray-100
				transition
				"
			    >
				No
			    </button>

			    <button
				onClick={() => {
				    handleDeleteBooking(selectedBooking.spotId);
				    setShowConfirm(false);
				    setSelectedBooking(null);
				}}
				className="
				flex-1
				py-3
				rounded-lg
				bg-red-600
				!text-red-500
				font-bold
				hover:bg-red-700
				transition
				"
			    >
				Yes
			    </button>
			</div>
		    </div>
		</div>
	    )}

	</main>
    );
};

export default Bookings;

