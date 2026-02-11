import { Link } from "react-router-dom";

// image
// import backgroundImage from "../assets/parking3.jpg";

const Lander = () => {
    return(
	<>
	    {/* <Navbar /> */}
	    <section
		className="h-screen w-screen flex items-center
		justify-center c-pri text-center text-white
		bg-center bg-cover bg-fixed"> {/* style={{backgroundImage: `url(${backgroundImage})`}}> */}

		<div className="max-w-4xl mx-auto px-5">
		    <h2 className="text-5xl md:text-6xl font-bold mb-4">
			Find & Reserve Parking Spots Easily
		    </h2>
		    <p className="text-xl md:text-2xl mb-8">
			Real-time view of available spaces. Register now to book your spot instantly.
		    </p>
		    <div className="flex flex-col sm:flex-row gap-6 justify-center">
			<Link to="/register"
			    className="px-8 py-4 bg-blue-600 !text-white
			    font-bold rounded-full hover:bg-blue-700
			    transition transform hover:-translate-y-1">

			    Sign Up
			</Link>
			<Link to="/login"
			    className="px-8 py-4 bg-transparent text-white border-2
			    border-white font-bold rounded-full hover:bg-white
			    hover:text-blue-600 transition">

			    Log In
			</Link>
		    </div>
		</div>
	    </section>
	    <section id="features" className="py-20 c-sec text-center">
		<div className="max-w-7xl mx-auto px-5">
		    <h2 className="text-4xl font-bold mb-12 c-fore">Key Features</h2>
		    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
			<div className="p-8 bg-gray-100 rounded-lg shadow-md hover:shadow-2xl">
			    <h3 className="text-2xl font-semibold text-blue-600 mb-4">Real-Time Availability</h3>
			    <p className="text-gray-700">See which parking spots are empty right now.</p>
			</div>
			<div className="p-8 bg-gray-100 rounded-lg shadow-md hover:shadow-2xl">
			    <h3 className="text-2xl font-semibold text-blue-600 mb-4">Easy Booking</h3>
			    <p className="text-gray-700">Reserve your spot with just a few clicks.</p>
			</div>
			<div className="p-8 bg-gray-100 rounded-lg shadow-md hover:shadow-2xl">
			    <h3 className="text-2xl font-semibold text-blue-600 mb-4">Secure Access</h3>
			    <p className="text-gray-700">User registration and login for personalized experience.</p>
			</div>
		    </div>
		</div>
	    </section>
	</>
    )
}

export default Lander;
