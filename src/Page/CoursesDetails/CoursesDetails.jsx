import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Swal from "sweetalert2";
import AuthContext from "../../contexts/AuthContext";
import Loading from "../Loading/Loading";

const CoursesDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://online-learning-server-sigma.vercel.app/populer-courses/${id}`,{
      headers:{
        authorization: `Bearer ${user.accessToken}`
      }
    })
      .then(res => res.json())
      .then(data => {
        setCourse(data);
        setLoading(false);
      });
  }, [id,user]);

  if (loading) return <Loading/>;
  if (!course) return <p className="text-center py-10">Course not found</p>;

  const handleEnroll = () => {
    if (!user) {
      Swal.fire("Error", "You need to login first!", "error");
      return;
    }

    const enrolledCourse = {
      courseId: course._id,
      name: course.title,
      category: course.category,
      buyer_email: user.email,
      buyer_image: user.image || "default.png",
      buyer_price: course.price || 0,

      status: "pending",
      duration: course.duration || "N/A",
    };

    fetch("http://localhost:3000/enroll-course", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enrolledCourse),
    })
      .then(res => res.json())
      .then(data => {
        Swal.fire("Success!", "You are enrolled in this course!", "success");
      })
      .catch(err => {
        console.error(err);
        Swal.fire("Error!", "Enrollment failed.", "error");
      });
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 text-center">
      <img src={course.image || course.photo} alt={course.title} className="rounded-xl" />
      <h1 className="text-4xl font-bold mt-5">{course.title}</h1>
      <p className="mt-2 font-semibold">Category: {course.category}</p>
      <p className="mt-3 text-gray-600">Price: {course.price || "Free"} TK</p>
      <button onClick={handleEnroll} className="btn btn-primary mt-6">
        Enroll Now
      </button>
    </div>
  );
};

export default CoursesDetails;