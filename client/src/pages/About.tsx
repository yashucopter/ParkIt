const About = () => {
    return (
	<>
	    {/* <Navbar /> */}
	    <main className="w-screen c-pri text-white">

		{/* Hero / Intro Section */}
		<section className="py-32 text-center">
		    <div className="max-w-4xl mx-auto px-5">
			<h1 className="text-5xl md:text-6xl font-bold mb-6">
			    About <span className="c-fore">ParkIt</span>
			</h1>
			<p className="text-xl md:text-2xl text-gray-300">
			    Making parking simple, fast, and stress-free for everyone.
			</p>
		    </div>
		</section>

		{/* Content Section */}
		<section className="c-sec text-gray-800 py-20">
		    <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 md:grid-cols-2 gap-12">

			<div className="flex flex-col items-center px-10">
			    <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
			    <p className="text-gray-700 leading-relaxed pt-5">
				ParkIt was built to solve one simple problem — finding parking
				shouldn’t waste your time. Our goal is to provide real-time parking
				visibility and seamless booking so drivers can focus on where
				they’re going, not where to park.
			    </p>
			</div>

			<div className="flex flex-col items-center px-10">
			    <h2 className="text-3xl font-bold mb-4">Why ParkIt?</h2>
			    <ul className="space-y-4 text-gray-700 pt-5">
				<li>• Live parking availability updates</li>
				<li>• Quick and secure user bookings</li>
				<li>• Simple, distraction-free interface</li>
				<li>• Designed for modern urban parking needs</li>
			    </ul>
			</div>

		    </div>
		</section>

		{/* Values Section */}
		<section className="pb-20 c-sec text-center">
		    <div className="max-w-7xl mx-auto px-5">
			<h2 className="text-4xl font-bold mb-12 text-gray-800">What We Stand For</h2>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
			    <div className="p-8 bg-white rounded-lg shadow-md hover:shadow-2xl">
				<h3 className="text-2xl font-semibold c-fore mb-3">
				    Efficiency
				</h3>
				<p className="text-gray-700">
				    Faster parking decisions with real-time data.
				</p>
			    </div>

			    <div className="p-8 bg-white rounded-lg shadow-md hover:shadow-2xl">
				<h3 className="text-2xl font-semibold c-fore mb-3">
				    Reliability
				</h3>
				<p className="text-gray-700">
				    Accurate availability you can trust.
				</p>
			    </div>

			    <div className="p-8 bg-white rounded-lg shadow-md hover:shadow-2xl">
				<h3 className="text-2xl font-semibold c-fore mb-3">
				    Simplicity
				</h3>
				<p className="text-gray-700">
				    Clean design with no unnecessary complexity.
				</p>
			    </div>
			</div>
		    </div>
		</section>

	    </main>
	</>
    );
};

export default About;

