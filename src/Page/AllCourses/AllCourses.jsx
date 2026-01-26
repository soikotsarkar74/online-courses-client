import React, { useContext, useEffect, useState } from "react";                                                                                                                                                                                                                                                                                                                                                                                                               
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import AuthContext from "../../contexts/AuthContext";
import useAxiosSecure from "../hooks/useAxiosSecure";

const AllCourses = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  useEffect(() => {
    axiosSecure.get("/all-courses")
      .then((res) => {
        setCourses(res.data);
        setFilteredCourses(res.data);
        const uniqueCategories = [
          ...new Set(res.data.map((item) => item.category)),
        ];
        setCategories(uniqueCategories);
      })
      .catch((err) => {
        console.error(err);
        Swal.fire("Error", "Failed to load courses", "error");
      });
  }, [axiosSecure]);

  const handleFilter = (category) => {
    setActiveCategory(category);
    if (category === "All") {
      setFilteredCourses(courses);
    } else {
      setFilteredCourses(
        courses.filter(
          (course) =>
            course.category?.toLowerCase() === category.toLowerCase()
        )
      );
    }
  };

  const handleEnroll = async (course) => {
    if (!user) {
      Swal.fire("Error", "You need to login first!", "error");
      return;
    }

    const enrolledCourse = {
      courseId: course._id,
      title: course.title,
      category: course.category,
      buyer_email: user.email,
      buyer_image: user.photoURL || course.image,
      buyer_price: course.price || 0,
      status: "pending",
      duration: course.duration || "N/A",
    };

    try {
      await axiosSecure.post("/enroll-course", enrolledCourse);
      Swal.fire("Success!", "You are enrolled in this course!", "success");
    } catch (err) {
      console.error(err);
      Swal.fire("Error!", "Enrollment failed.", "error");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">All Courses</h2>

      {/* Category Filter */}
      <div className="flex gap-2 mb-6 flex-wrap justify-center">
        <button
          onClick={() => handleFilter("All")}
          className={`px-4 py-2 rounded-lg ${
            activeCategory === "All"
              ? "bg-blue-500 text-white"
              : "bg-blue-100 hover:bg-blue-200"
          }`}
        >
          All
        </button>

        {categories.map((category, idx) => (
          <button
            key={idx}
            onClick={() => handleFilter(category)}
            className={`px-4 py-2 rounded-lg ${
              activeCategory === category
                ? "bg-blue-500 text-white"
                : "bg-blue-100 hover:bg-blue-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div
              key={course._id}
              className="border p-4 rounded-lg shadow hover:shadow-lg transition"
            >
              <img
                src={course.image || course.photo}
                alt={course.title}
                className="w-full h-44 object-cover rounded-md mb-3"
              />

              <h3 className="text-lg font-semibold">{course.title}</h3>
              <p className="text-lg font-semibold">
                Price: {course.price ? `${course.price} TK` : "Free"}
              </p>
              <p className="text-sm text-gray-500 mb-2">
                Category: {course.category}
              </p>
              <p className="text-gray-700 text-sm">{course.details}</p>

              <div className="flex flex-col gap-2 mt-3">
                <button
                  onClick={() => handleEnroll(course)}
                  className="btn btn-success w-full"
                >
                  Enroll Now
                </button>

                <Link to={`/courses/${course._id}`}>
                  <button className="btn btn-primary w-full">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center">No courses found</p>
        )}
      </div>
    </div>
  );
};

export default AllCourses;
