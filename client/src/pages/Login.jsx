import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from "axios";

// hooks
import useUser from '../hooks/useUser';
import useNotificationContext from '../hooks/useNotificationContext';

const Login = () => {
    const { fetchUser } = useUser();
    const { notify } = useNotificationContext();

    const [formData, setFormData] = useState({
	email: '',
	password: '',
    });

    const handleChange = (e) => {
	setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
	e.preventDefault();
	const { email, password } = formData;

	const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
	if(!emailPattern.test(email)){
	    notify("enter valid email address", 1);
	    return;
	}

	if(password.length < 8){
	    notify("password must be 8 characters at least", 1);
	    return;
	}

	try {
	    const res = await axios.post("/api/auth/login", {
		email: email,
		password: password
	    })

	    if(res.status !== 200) console.log(`unsuccessful login, status code: ${res.status}`);

	    await fetchUser();

	}catch(err){
	    if(err.response?.status === 404) notify("user with that email doesn't exist", 1);
	    else if(err.response?.status === 401) notify("incorrect credentials, try again", 1);
	    else console.error(err);
	}
    };

    return (
	<div className="min-h-screen w-screen c-pri flex items-center justify-center py-12 px-4">
	    <div className="c-sec p-8 rounded-xl shadow-2xl w-full max-w-md">
		<h2 className="text-3xl font-bold text-center mb-8 c-fore">Welcome Back to ParkIt</h2>
		<form onSubmit={handleSubmit}>
		    <div className="mb-5">
			<label className="block text-gray-700 text-sm font-medium mb-2">Email</label>
			<input
			    type="email"
			    name="email"
			    value={formData.email}
			    onChange={handleChange}
			    required
			    className="w-full px-4 py-3 border border-gray-300 text-black rounded-lg focus:outline-none focus:border-blue-500 transition"
			    placeholder="you@example.com"
			/>
		    </div>
		    <div className="mb-6">
			<label className="block text-gray-700 text-sm font-medium mb-2">Password</label>
			<input
			    type="password"
			    name="password"
			    value={formData.password}
			    onChange={handleChange}
			    required
			    className="w-full px-4 py-3 border border-gray-300 text-black rounded-lg focus:outline-none focus:border-blue-500 transition"
			/>
		    </div>
		    <button
			type="submit"
			className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
		    >
			Log In
		    </button>
		</form>
		<p className="text-center mt-6 text-gray-600">
		    Don't have an account?{' '}
		    <Link to="/register" className="text-blue-600 font-medium hover:underline">
			Sign Up
		    </Link>
		</p>
		<p className="text-center mt-4 text-sm text-gray-500">
		    <a href="#" className="hover:underline">Forgot password?</a>
		</p>
	    </div>
	</div>
    );
};

export default Login;
