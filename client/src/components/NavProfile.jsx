import { Link, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { User, Pencil, LogOut } from "lucide-react";
import axios from "axios";

// hooks
import useUser from "../hooks/useUser";

function NavProfile() {
    const { user, loading, fetchUser } = useUser();
    const [open, setOpen] = useState(false);
    const menuRef = useRef(null);
    const navigate = useNavigate();

    // close dropdown when clicking outside
    useEffect(() => {
	const handleClickOutside = (e) => {
	    if (menuRef.current && !menuRef.current.contains(e.target)) {
		setOpen(false);
	    }
	};
	document.addEventListener("mousedown", handleClickOutside);
	return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [open]);

    const logout = async () => {
	try {
	    const res = await axios.delete("/api/auth/logout", {
		withCredentials: true,
	    });

	    if (res.status !== 200)
		return console.error(`Logout failed: ${res.status}`);

	    await fetchUser();
	    setOpen(false);
	    navigate("/", { replace: true });
	} catch (err) {
	    console.error(err.response);
	}
    };

    // temporary login (unchanged)
    const login = async () => {
	try {
	    const res = await axios.post("/api/auth/login", {
		email: "yashuu@gmail.com",
		password: "12345678",
	    });

	    if (res.status !== 200)
		console.log(`unsuccessful login, status code: ${res.status}`);

	    await fetchUser();
	} catch (err) {
	    console.error(err);
	}
    };

    if (!user || loading) {
	return (
	    <Link
		onClick={login}
		className="flex items-center hover:!underline text-gray-700 font-medium text-sm hover:text-blue-600 transition"
	    >
		Login
	    </Link>
	);
    }

    return (
	<div
	    ref={menuRef}
	    onClick={() => { setOpen(prev => !prev) }}
	    className="
	    relative
	    w-[35px] h-[35px]
	    rounded-full
	    overflow-hidden
	    border-2 border-white
	    cursor-pointer
	    select-none
	    "
	>
	    <img
		src={`/uploads/profiles/${user.profile}`}
		alt="Profile"
		className="w-full h-full object-cover pointer-events-none"
	    />

	    {/* Dropdown */}
	    {open && (
		<div
		    className="
		    fixed
		    top-[60px]   /* adjust to your navbar height */
		    right-6
		    w-44
		    bg-white
		    rounded-lg
		    shadow-lg
		    border
		    z-[9999]
		    py-1
		    "
		>
		    <Link
			to="/profile"
			onClick={() => setOpen(false)}
			className="flex px-4 py-[4px] text-sm text-gray-700 hover:bg-gray-100"
		    >
			<User size={16} className="mr-[12px] text-black opacity-80"/>
			Profile
		    </Link>

		    <Link
			to="/editprofile"
			onClick={() => setOpen(false)}
			className="flex px-4 py-[4px] text-sm text-gray-700 hover:bg-gray-100"
		    >
			<Pencil size={16} className="mr-[12px] text-black opacity-80"/>
			Edit Profile
		    </Link>

		    <div className="my-1 border-b border-black w-[85%] mx-auto"></div>

		    <Link
			onClick={logout}
			className="flex w-full text-left px-4 py-[4px] text-sm !text-red-600 hover:bg-red-50"
		    >
			<LogOut size={16} className="mr-[12px] text-red-600 opacity-70"/>
			Logout
		    </Link>
		</div>
	    )}
	</div>
    );
}

export default NavProfile;

