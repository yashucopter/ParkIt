import { useEffect } from "react";
import { Link } from "react-router-dom";

import useNotificationContext from "../hooks/useNotificationContext";
import useUser from "../hooks/useUser";

const Profile = () => {
    const { notify } = useNotificationContext();
    const { user, loading } = useUser();

    useEffect(() => {
	if(loading) return null;
	const { username, name, phone, address } = user;
	if (!username) return;

	const isIncomplete = !name || !phone || !address;

	if (isIncomplete) notify("Incomplete profile. Click 'Edit Profile' to complete it.", 1, 3000);

    }, [user, loading]);


    return (
	<main className="w-screen bg-gray-100 min-h-screen">

	    {/* Profile Header */}
	    <section className="c-pri text-white pt-30 pb-20">
		<div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row items-center gap-10">

		    {/* Profile Picture */}
		    <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-blue-500">
			<img
			    src={`/uploads/profiles/${user.profile}`}
			    alt="Profile"
			    className="w-full h-full object-cover"
			/>
		    </div>

		    {/* Name & Username */}
		    <div className="text-center md:text-left">
			<h1 className="text-4xl font-bold">{user.name ? user.name : user.username}</h1>
			<p className="text-gray-700 text-lg">@{user.username}</p>

			<div className="mt-4 space-x-3">
			    <Link to="/editprofile"
				className="px-6 py-2 bg-blue-600 rounded-full
				hover:bg-blue-700 transition !text-white">

				Edit Profile
			    </Link>
			</div>
		    </div>

		</div>
	    </section>

	    {/* Profile Details */}
	    <section className="c-sec py-20">
		<div className="max-w-7xl mx-auto px-5 grid grid-cols-1 md:grid-cols-2 gap-8">

		    {/* Personal Information */}
		    <div className="c-pri rounded-xl shadow-md p-8">
			<h2 className="text-2xl font-bold mb-6 c-fore">
			    Personal Information
			</h2>

			<div className="space-y-4 text-gray-300">
			    <p><span className="font-semibold">Full Name:</span> {user.name}</p>
			    <p><span className="font-semibold">Email:</span> {user.email}</p>
			    <p><span className="font-semibold">Phone:</span> {user.phone}</p>
			    <p><span className="font-semibold">Address:</span> {user.address}</p>
			</div>
		    </div>

		    {/* Account Information */}
		    <div className="c-pri rounded-xl shadow-md p-8">
			<h2 className="text-2xl font-bold mb-6 c-fore">
			    Account Details
			</h2>

			<div className="space-y-4 text-gray-300">
			    <p><span className="font-semibold">Username:</span> {user.username}</p>
			    <p><span className="font-semibold">Account Type:</span> {user.acctype}</p>
			    <p><span className="font-semibold">Member Since:</span> {user.joined ? Date(user.joined).split(" ").slice(1, 4).join(" ") : ""}</p>
			    <p><span className="font-semibold">Current Booking:</span> {user.bookings.length}</p>
			</div>
		    </div>

		    {/* Parking Stats */}
		    <div className="c-pri rounded-xl shadow-md p-8 md:col-span-2">
			<h2 className="text-2xl font-bold mb-6 text-blue-600">
			    Parking Activity
			</h2>

			<div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
			    <div className="p-6 c-sec rounded-lg">
				<p className="text-3xl font-bold c-fore">12</p>
				<p className="text-gray-700">Total Bookings</p>
			    </div>

			    <div className="p-6 c-sec rounded-lg">
				<p className="text-3xl font-bold c-fore">4</p>
				<p className="text-gray-700">Active Bookings</p>
			    </div>

			    <div className="p-6 c-sec rounded-lg">
				<p className="text-3xl font-bold c-fore">₹1,450</p>
				<p className="text-gray-700">Total Spent</p>
			    </div>
			</div>
		    </div>

		</div>
	    </section>
	</main>
    );
};

export default Profile;

