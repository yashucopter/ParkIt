import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import useUser from "../hooks/useUser";
import useNotificationContext from "../hooks/useNotificationContext";

const labelStyles = "block c-fore text-sm font-medium mb-2";
const inputStyles = "w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500 transition text-gray-800";

const EditProfile = () => {
    const navigate = useNavigate();
    const { user, fetchUser } = useUser();
    const [ newUser, setNewUser ] = useState({
	name: "",
	username: "",
	email: "",
	phone: "",
	address: "",
	profile: "",
    });

    const { notify } = useNotificationContext();

    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState("/uploads/profiles/user.png");

    const handleChange = (e) => {
	setNewUser({ ...newUser, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
	const file = e.target.files[0];
	if (!file) return;

	// optional: validate file type
	if (!["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.type)) {
	    notify("Only PNG, JPG, JPEG or WEBP allowed", 1);
	    return;
	}

	setFile(file);
	setPreview(URL.createObjectURL(file));
    };

    const validate = () => {
	const fnamePattern = /^[A-Za-z]+ [A-Za-z]+$/;
	const namePattern = /^[A-Za-z0-9_.]+$/;
	const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
	const phonePattern = /^[6-9]\d{9}$/;

	if(newUser.name && !fnamePattern.test(newUser.name)){
	    notify("full name can only contain 1 space and only letters", 1);
	    return false;
	}

	if(!namePattern.test(newUser.username)){
	    notify("username can include _ or . and no spaces", 1);
	    return false;
	}

	if(!emailPattern.test(newUser.email)){
	    notify("enter valid email address", 1);
	    return false;
	}

	if(newUser.phone && !phonePattern.test(newUser.phone)){
	    notify("enter a valid phone number (10-12 digits)", 1);
	    return false;
	}

	return true;

    }

    const handleSubmit = async (e) => {
	e.preventDefault();
	if(validate() !== true) return;

	try{
	    const form = new FormData();
	    form.append("name", newUser.name);
	    form.append("username", newUser.username);
	    form.append("email", newUser.email);
	    form.append("phone", newUser.phone);
	    form.append("address", newUser.address);

	    if(file) form.append("file", file);
		
	    const res = await axios.put("/api/users/update", form, { withCredentials: true, headers: {
		"Content-Type": "multipart/form-data",
	    }});

	    if(res.status !== 200) return console.error(`error occured while updating user profile, code: ${res.status}`);

	    await fetchUser();
	    navigate("/profile", { replace: true });
	}
	catch(err){
	    if(err.response?.status === 409) notify(err.response?.data.message, 1);
	    else console.error(err);
	}
    };

    useEffect(() => {
	(async () => {
	    try{
		setNewUser({
		    name: user.name || "",
		    username: user.username || "",
		    email: user.email || "",
		    phone: user.phone || "",
		    address: user.address || "",
		    profile: user.profile || "",
		});
		if(user.profile) setPreview(`/uploads/profiles/${user.profile}`);
	    }
	    catch(err){
		console.error(err);
	    }
	})()
    }, [user])

    return (
	<main className="w-screen min-h-screen c-pri pt-32 pb-20">
	    <div className="max-w-3xl mx-auto c-sec rounded-xl shadow-2xl p-10">
		<form onSubmit={handleSubmit} className="space-y-6" id="profile-form">

		    {/* Profile Picture */}
		    <div className="flex justify-center mb-10">
			<label
			    htmlFor="profileImage"
			    className="
			    w-32 h-32
			    rounded-full
			    overflow-hidden
			    border-4 border-blue-500
			    cursor-pointer
			    relative
			    block
			    leading-none
			    "
			>
			    <img
				src={preview}
				alt="Profile"
				className="absolute inset-0 w-full h-full object-cover"
			    />

			    <div className="
				absolute inset-0
				bg-black/40
				flex items-center justify-center
				text-white text-sm
				opacity-0 hover:opacity-100
				transition
				">
				Change
			    </div>
			</label>

			<input
			    type="file"
			    id="profileImage"
			    accept="image/png, image/jpeg, image/webp, image/gif"
			    hidden
			    onChange={handleImageChange}
			/>
		    </div>


		    <div>
			<label className={labelStyles}>Full Name</label>
			<input
			    type="text"
			    name="name"
			    value={newUser.name}
			    onChange={handleChange}
			    className={inputStyles}
			/>
		    </div>

		    <div>
			<label className={labelStyles}>Username</label>
			<input
			    type="text"
			    name="username"
			    value={newUser.username}
			    onChange={handleChange}
			    className={inputStyles}
			    required
			/>
		    </div>

		    <div>
			<label className={labelStyles}>Email</label>
			<input
			    type="email"
			    name="email"
			    value={newUser.email}
			    onChange={handleChange}
			    className={inputStyles}
			    required
			/>
		    </div>

		    <div>
			<label className={labelStyles}>Phone</label>
			<input
			    type="tel"
			    name="phone"
			    value={newUser.phone}
			    onChange={handleChange}
			    className={inputStyles}
			/>
		    </div>

		    <div>
			<label className={labelStyles}>Address</label>
			<input
			    type="text"
			    name="address"
			    value={newUser.address}
			    onChange={handleChange}
			    className={inputStyles}
			/>
		    </div>

		    {/* Actions */}
		    <div className="flex gap-4 pt-8">
			<button
			    type="submit"
			    className="flex-1 py-3 rounded-lg font-bold transition c-pri c-fore hover:opacity-90"
			>
			    Save Changes
			</button>

			<button
			    type="button"
			    onClick={() => navigate("/profile")}
			    className="flex-1 py-3 rounded-lg font-bold transition c-pri c-fore hover:opacity-90"
			>
			    Cancel
			</button>
		    </div>

		</form>
	    </div>
	</main>
    );
};

export default EditProfile;

