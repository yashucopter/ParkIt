import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import useNotificationContext from "../../hooks/useNotificationContext";
import useUser from "../../hooks/useUser";

const labelStyles =
    "block c-fore text-sm font-medium mb-2";
const inputStyles =
    "w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500 transition text-gray-800";

const CreateLot = () => {
    const navigate = useNavigate();
    const { user } = useUser();
    const { notify } = useNotificationContext();
    const { id } = useParams();

    const [formData, setFormData] = useState({
        name: "",
        vehicleType: "",
        cost: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validate = () => {
        if (!formData.name.trim()) {
            notify("Parking lot name is required", 1, 3000);
            return false;
        }

        if (!formData.vehicleType.trim()) {
            notify("Vehicle type is required", 1, 3000);
            return false;
        }

        if (!formData.cost || Number(formData.cost) <= 0) {
            notify("Enter a valid parking cost", 1, 3000);
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
	
        try {
            const res = await axios.put(
                `/api/parking/parkinglot/${id}`,
                {
                    name: formData.name,
                    vehicle: formData.vehicleType,
                    cost: Number(formData.cost),
                },
                { withCredentials: true }
            );

            if (res.status !== 200) {
                notify("Failed to update parking lot", 1, 3000);
		return;
	    }

	    notify("Parking lot updated successfully", 0, 2000);
            navigate("/parkinglots");
        } catch (err) {
            console.error(err);
            notify(
                "Error creating parking lot",
                1, 3000
            );
        }
	
    };

    useEffect(() => {
	(async () => {
	    try {
		const res = await axios.get(`/api/parking/parkinglot/${id}`, {withCredentials: true});
		const parkingLot = res.data.parkingLot;
		if(!parkingLot){
		    notify("parking lot not found.", 1, 3000);
		    navigate("/parkinglots", {replace: true});
		    return;
		};

		setFormData({
		    name: parkingLot.name,
		    vehicleType: parkingLot.vehicle_type,
		    cost: parkingLot.cost
		})	
	    }
	    catch(err){
		console.log(err);
		notify("error occured while fetching parking lot", 1, 3000);
		navigate("/parkinglots", {replace: true});
	    }
	})()
    }, [])

    // Optional: guard if non-admin lands here
    if (user?.acctype !== "admin") {
        return (
            <main className="w-screen min-h-screen flex items-center justify-center">
                <p className="text-red-600 text-lg font-semibold">
                    Unauthorized access
                </p>
            </main>
        );
    }

    return (
        <main className="w-screen min-h-screen c-pri pt-32 pb-20">
            <div className="max-w-3xl mx-auto c-sec rounded-xl shadow-2xl p-10">
                <h1 className="text-3xl font-bold mb-8 text-center c-fore">
                    Add Parking Lot
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Parking Lot Name */}
                    <div>
                        <label className={labelStyles}>Parking Lot Name *</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={inputStyles}
                            placeholder="Downtown Mall Parking"
                            required
                        />
                    </div>

                    {/* Vehicle Type */}
                    <div>
                        <label className={labelStyles}>Vehicle Type *</label>
                        <select
                            name="vehicleType"
                            value={formData.vehicleType}
                            onChange={handleChange}
                            className={inputStyles}
                            required
                        >
                            <option value="">Select vehicle type</option>
                            <option value="car">Car</option>
                            <option value="bike">Bike</option>
                            <option value="truck">Truck</option>
                            <option value="electric">Electric</option>
                        </select>
                    </div>

                    {/* Cost */}
                    <div>
                        <label className={labelStyles}>Cost (₹) *</label>
                        <input
                            type="number"
                            name="cost"
                            value={formData.cost}
                            onChange={handleChange}
                            className={inputStyles}
                            min="1"
                            placeholder="e.g. 40"
                            required
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4 pt-6">
                        <button
                            type="submit"
                            className="flex-1 py-3 rounded-lg font-bold transition c-pri c-fore hover:opacity-90"
                        >
			    Save Changes
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate(-1)}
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

export default CreateLot;
