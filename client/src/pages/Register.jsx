import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from "axios";

// hooks
import useUser from '../hooks/useUser';
import useNotificationContext from '../hooks/useNotificationContext';

const labelStyles = "block text-gray-700 text-sm font-medium mb-2"
const inputStyles = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition text-gray-800";

const Register = () => {
    const { fetchUser } = useUser();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
	name: '',
	email: '',
	password: '',
	confirmPassword: '',
    });

    const { notify } = useNotificationContext();

    const handleChange = (e) => {
	setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
	e.preventDefault();
	const {name, email, password, confirmPassword} = formData;

	const namePattern = /^[A-Za-z0-9_.]+$/;
	const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

	if(!namePattern.test(name)){
	    notify("username can include _ or . and no spaces", 1);
	    return;
	}

	if(!emailPattern.test(email)){
	    notify("enter valid email address", 1);
	    return;
	}

	if(password !== confirmPassword) {
	    notify("passwords do not match", 1);
	    return;
	}

	if(password.length < 8){
	    notify("password must be 8 characters at least", 1);
	    return;
	}

	try {
	    const res = await axios.post("/api/auth/register", {
		username: name,
		email: email,
		password: password
	    })

	    if(res.status !== 201) console.log(`unsuccessful register, status code: ${res.status}`);

	    await fetchUser();
	    navigate("/home", {replace: true}); 

	}catch(err){
	    if(err.response.status === 409) notify("user already exists with that username or email", 1);
	    else console.error(err);
	}
    };

    return (
	<>
	    {/* <Navbar /> */}
	    <div className="w-screen c-pri flex items-center justify-center pt-15 px-4">
		<div className="c-sec m-12 p-8 rounded-xl shadow-2xl w-full max-w-md">
		    <h2 className="text-2xl font-bold text-center mb-5 c-fore">Create Your ParkIt Account</h2>
		    <form onSubmit={handleSubmit}>
			<div className="mb-5">
			    <label className={labelStyles}>Username</label>
			    <input
				type="text"
				id="fname_inp"
				name="name"
				value={formData.name}
				onChange={handleChange}
				required
				className={inputStyles}
				placeholder="janedoe"
			    />
			</div>
			<div className="mb-5">
			    <label className={labelStyles}>Email</label>
			    <input
				type="text"
				name="email"
				value={formData.email}
				onChange={handleChange}
				required
				className={inputStyles}
				placeholder="you@example.com"
			    />
			</div>
			<div className="mb-5">
			    <label className={labelStyles}>Password</label>
			    <input
				type="password"
				name="password"
				value={formData.password}
				onChange={handleChange}
				required
				className={inputStyles}
			    />
			</div>
			<div className="mb-6">
			    <label className={labelStyles}>Confirm Password</label>
			    <input
				type="password"
				name="confirmPassword"
				value={formData.confirmPassword}
				onChange={handleChange}
				required
				className={inputStyles}
			    />
			</div>
			<button
			    type="submit"
			    className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
			>
			    Sign Up
			</button>
		    </form>
		    <p className="text-center mt-6 text-gray-600">
			Already have an account?{' '}
			<Link to="/login" className="text-blue-600 font-medium hover:underline">
			    Log In
			</Link>
		    </p>
		</div>
	    </div>
	</>
    );
};

export default Register;
