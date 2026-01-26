import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import AuthContext from "../../contexts/AuthContext";
import Swal from "sweetalert2";
import Loading from "../Loading/Loading";
import axios from "axios";

const DetailsCourse = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const { user } = useContext(AuthContext);
  useEffect(() => {
    axios.get(`https://online-learning-server-sigma.vercel.app/courses/${id}`)
    
      .then(data => setCourse(data.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!course) return <Loading/>;
  const handleEnroll = () => {
    if (!user) {
      Swal.fire("Login Required", "Please login to enroll.", "warning");
      return;
    }

    const enrolledData = {
      
      course_name: course.title,
      category: course.category,
      course_price: course.price,
      buyer_email: user.email,
      buyer_image: user.photoURL || "",
      duration: "3 months",
      status: "pending",
   
    };

    fetch("https://online-learning-server-sigma.vercel.app/courses", {
      method: "POST",
      headers: {
        "content-type": "application/json",
         authorization: `Bearer ${user.accessToken}`,
      },
      body: JSON.stringify(enrolledData),
    })
      .then(res => res.json())
      .then(data => {
        if (data.insertedId) {
          Swal.fire({
            icon: "success",
            title: "Enrolled Successfully!",
            text: "Check your My Enrolled Courses.",
          });
        }
      });
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-72 object-cover rounded-xl shadow-md"
      />

      <div className="mt-6 space-y-3">
        <h1 className="text-3xl font-bold">{course.title}</h1>

        <p className="text-lg">
          <span className="font-semibold">Category:</span> {course.category}
        </p>

        <p className="text-lg text-primary font-semibold">
          Price: ৳{course.price}
        </p>

        <p className="text-gray-700 leading-relaxed">{course.description}</p>

        <button
          onClick={handleEnroll}
         
          className="btn btn-primary w-full mt-4"
        >
          Enroll Now
          
        </button>
      </div>
    </div>
  );
};

export default DetailsCourse;