import { Link, useRouteError } from "react-router-dom";
import { FaExclamationTriangle } from "react-icons/fa";

const Error = () => {
  const error = useRouteError();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 text-center">
      
      {/* Icon */}
      <FaExclamationTriangle className="text-red-500 text-6xl mb-4" />

      {/* Error Code */}
      <h1 className="text-5xl font-bold text-gray-800 mb-2">
        {error?.status || 404}
      </h1>

      {/* Title */}
      <h2 className="text-xl font-semibold text-gray-700 mb-2">
        Oops! Page Not Found
      </h2>

      {/* Message */}
      <p className="text-gray-500 mb-6 max-w-md">
        The page you are looking for might have been removed, had its name changed,
        or is temporarily unavailable.
      </p>

      {/* Button */}
      <Link to="/">
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Go Back Home
        </button>
      </Link>
    </div>
  );
};

export default Error;
