import { motion } from "framer-motion";

const WhyChooseUs = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-10"
        >
          Why Choose Us
        </motion.h2>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="p-6 shadow-lg bg-white rounded-xl"
          >
            <h3 className="text-xl font-semibold mb-3">Expert Instructors</h3>
            <p>Learn from professionals who have real world experience.</p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="p-6 shadow-lg bg-white rounded-xl"
          >
            <h3 className="text-xl font-semibold mb-3">Practical Learning</h3>
            <p>Hands-on tasks and real-time projects for better learning.</p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="p-6 shadow-lg bg-white rounded-xl"
          >
            <h3 className="text-xl font-semibold mb-3">Job Ready Skills</h3>
            <p>Build the skills that top companies need right now.</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
