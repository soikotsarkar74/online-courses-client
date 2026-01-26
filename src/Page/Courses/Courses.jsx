import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import AuthContext from '../../contexts/AuthContext';

const Courses = ({ course }) => {
  const { user } = useContext(AuthContext);
  const { _id, title, price, category, description, image, duration } = course;

  const handleEnroll = () => {
    if (!user) {
      Swal.fire("Error", "You need to login first!", "error");
      return;
    }

    const enrolledCourse = {
      courseId: _id,
      title,
      category,
      buyer_email: user.email,
      buyer_image: user.image || image,
      buyer_price: price,
      status: "pending",
      duration: duration || "N/A",
    };

    fetch("https://online-learning-server-seven.vercel.app/enroll-course", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enrolledCourse),
    })
      .then((res) => res.json())
      .then(() => {
        Swal.fire("Success!", "You are enrolled in this course!", "success");
      })
      .catch(() => {
        Swal.fire("Error!", "Enrollment failed.", "error");
      });
  };

  return (
    <div className="card bg-base-100 w-96 shadow-sm top-10">
      <figure className="px-4 pt-4">
        <img src={course.image} alt={title} className="rounded-xl" />
      </figure>

      <div className="card-body items-center text-center">
        <h2 className="card-title">{title}</h2>
        <p>{description}</p>
        <p>Category: {category}</p>
        <p>
          Price: {course.price ? `${course.price} TK` : "Free"}
        </p>
        <p>Duration: {duration || "N/A"}</p>

        <div className="card-actions flex flex-col gap-2">
          <button onClick={handleEnroll} className="btn btn-success w-full">
            Enroll Now
          </button>

          <Link to={`/courses-details/${_id}`} className="btn btn-primary w-full">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Courses;