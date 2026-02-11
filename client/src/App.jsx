import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserProvider from "./contexts/UserProvider";
import NotificationProvider from "./contexts/NotificationProvider";

//routes
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";
import AdminRoute from "./routes/AdminRoutes";

//components
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Notification from "./components/Notification";

// pages
import Lander from "./pages/Lander"; 		// public pages
import Register from "./pages/Register";
import Login from "./pages/Login";

import Home from "./pages/Home";		// protected pages
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import ParkingLots from "./pages/ParkingLots";
import ParkingLotView from "./pages/ParkingLotView";
import ParkingSpotDetails from "./pages/ParkingSpotDetails";
import Bookings from "./pages/Bookings";

//admin pages
import CreateLot from "./pages/admin/CreateLot";// admin pages
import EditLot from "./pages/admin/EditLot";

import About from "./pages/About";		// unconditional pages
import NotFound from "./pages/NotFound";

const App = () => {
    return (
	<UserProvider>
	    <NotificationProvider>
		<BrowserRouter>
		    <Navbar />

		    <Routes>
			<Route path="/" element={<PublicRoute> <Lander /> </PublicRoute>} />
			<Route path="/login" element={<PublicRoute> <Login /> </PublicRoute>} />
			<Route path="/register" element={<PublicRoute> <Register /> </PublicRoute>} />

			<Route path="/home" element={<ProtectedRoute> <Home /> </ProtectedRoute>} />
			<Route path="/profile" element={<ProtectedRoute> <Profile /> </ProtectedRoute>} />
			<Route path="/editprofile" element={<ProtectedRoute> <EditProfile /> </ProtectedRoute>} />
			<Route path="/parkinglots" element={<ProtectedRoute> <ParkingLots /> </ProtectedRoute>} />
			<Route path="/parkinglot/:id" element={<ProtectedRoute> <ParkingLotView /> </ProtectedRoute>} />
			<Route path="/spot/:id" element={<ProtectedRoute> <ParkingSpotDetails /> </ProtectedRoute>} />
			<Route path="/bookings" element={<ProtectedRoute> <Bookings /> </ProtectedRoute>} />

			<Route path="/admin/parkinglot/add" element={<AdminRoute> <CreateLot /> </AdminRoute>} />
			<Route path="/admin/parkinglot/edit/:id" element={<AdminRoute> <EditLot /> </AdminRoute>} />

			<Route path="/about" element={<About />} />
			<Route path="*" element={<NotFound />} />
		    </Routes>

		    <Notification />
		    <Contact />
		    <Footer />

		</BrowserRouter>
	    </NotificationProvider>
	</UserProvider>
    );
};

export default App;
