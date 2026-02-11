import { Link, useNavigate } from "react-router-dom";

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <main className="w-screen min-h-screen c-pri flex items-center justify-center px-6">
            <div className="c-sec max-w-2xl w-full rounded-2xl shadow-2xl p-12 text-center">

                {/* 404 Code */}
                <h1 className="text-8xl font-extrabold c-fore mb-4">
                    404
                </h1>

                {/* Title */}
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    Resource Not Found
                </h2>

                {/* Description */}
                <p className="text-gray-600 mb-10 leading-relaxed">
                    The page you’re looking for doesn’t exist or may have been moved.
                    Don’t worry — let’s get you back on track.
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={() => navigate(-1)}
                        className="px-6 py-3 rounded-lg font-semibold
                        c-pri c-fore hover:opacity-90 transition"
                    >
                        Go Back
                    </button>

                    <Link
                        to="/"
                        className="px-6 py-3 rounded-lg font-semibold
                        bg-blue-600 !text-white hover:bg-blue-700 transition"
                    >
                        Go to Home
                    </Link>
                </div>

            </div>
        </main>
    );
};

export default NotFound;

