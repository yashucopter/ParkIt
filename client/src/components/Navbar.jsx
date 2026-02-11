import { Link } from "react-router-dom";
import NavProfile from "../components/NavProfile";

const Navbar = () => {
    return (
	<div className="w-screen flex justify-center">
	    <header className="fixed bg-gray-800 top-2 py-1 shadow-lg z-50 rounded-2xl" style={{width: "99%"}}>
		<div className="max-w-5xl mx-auto px-5 py-1 flex justify-between items-center">
		    <Link to="/">
			<p className="text-4xl font-bold c-fore">ParkIt</p>
		    </Link>

		    <nav className="flex space-x-5">
			<Link to="/about" className="flex items-center hover:!underline text-gray-700 font-medium text-sm hover:text-blue-600 transition">
			    About
			</Link>

			<NavProfile />
		    </nav>
		</div>
	    </header>
	</div>
    );
};

export default Navbar;
