import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TopInstructors = () => {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('https://online-learning-server-sigma.vercel.app/top-instructors')
    //http://localhost:3000/top-instructors
      .then(res => res.json())
      .then(data => {
        setInstructors(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="py-16 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-10"
        >
          Top Instructors
        </motion.h2>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-8">
            {[1,2,3].map(i => (
              <div
                key={i}
                className="p-6 shadow-lg bg-gray-50 rounded-xl animate-pulse"
              >
                <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4"></div>
                <div className="h-5 bg-gray-300 rounded w-1/2 mx-auto mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {instructors.map(inst => (
              <motion.div
                key={inst._id}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="p-6 shadow-lg bg-gray-50 rounded-xl text-center"
              >
                <img
                  src={inst.image || "https://via.placeholder.com/150?text=No+Image"}
                  alt={inst.name || "Instructor"}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold">{inst.name || "Unnamed Instructor"}</h3>
                <p className="text-gray-600">{inst.description || "No description available."}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TopInstructors;