import { useState, useEffect } from "react";
import axios from "axios";
import { UserContext } from "./UserContext";

const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchUser = async () => {
	try {
	    const res = await axios.get("/api/users/me", {
		withCredentials: true,
	    });

	    if(res.status !== 200) console.log(`unexpected status code while fetching user: ${res.status}`);

	    setUser(res.data.user);
	} catch(err) {
	    if(err.response?.status === 404) console.error(`user not found while fetching - 404`);
	    else if(err.reponse?.status === 401) console.error(`user unauthenticated while fetching - 401`);
	    else console.error(err);

	    setUser(null);
	} finally {
	    setLoading(false);
	}
    };

    useEffect(() => {
	fetchUser();
    }, []);

    return (
	<UserContext.Provider value={{ user, setUser, fetchUser, loading }}>
	    {children}
	</UserContext.Provider>
    );
};

export default UserProvider;
