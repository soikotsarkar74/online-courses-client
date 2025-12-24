// import React, { useContext, useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import Swal from "sweetalert2";
// import Loading from "../Loading/Loading";
// import AuthContext from "../../contexts/AuthContext";

// const ViewDetails = () => {
//   const { id } = useParams();
//   const { user } = useContext(AuthContext);

//   const [course, setCourse] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!id || !user) return;

//     const loadCourse = async () => {
//       try {
//         const token = await user.getIdToken(); 

//         const res = await fetch(`http://localhost:3000/course/${id}`, {
//           headers: {
//             authorization: `Bearer ${token}`,
//           },
//         });

//         if (!res.ok) {
//           throw new Error("Course not found");
//         }

//         const data = await res.json();
//         setCourse(data);
//       } catch (error) {
//         console.error(error);
//         Swal.fire({
//           title: "Error!",
//           text: "Course not found or unauthorized",
//           icon: "error",
//           confirmButtonText: "OK",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadCourse();
//   }, [id, user]);

//   if (loading) return <Loading />;

//   if (!course) {
//     return (
//       <p className="text-center py-10 text-gray-500">
//         Course not found.
//       </p>
//     );
//   }

//   return (
//     <div className="max-w-4xl mx-auto p-6">
//       {/* Title */}
//       <h1 className="text-4xl font-bold mb-4">
//         {course.course_name}
//       </h1>

//       {/* Image */}
//       <div className="w-full h-64 mb-6 rounded-lg overflow-hidden bg-gray-100">
//         <img
//           src={course.buyer_image}
//           alt={course.course_name}
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Info */}
//       <div className="space-y-3 mb-6">
//         <p>
//           <span className="font-semibold">Category:</span>{" "}
//           <span className="badge badge-info">{course.category}</span>
//         </p>

//         <p>
//           <span className="font-semibold">Duration:</span>{" "}
//           {course.duration}
//         </p>

//         <p>
//           <span className="font-semibold">Price:</span>{" "}
//           {course.course_price} TK
//         </p>

//         <p>
//           <span className="font-semibold">Status:</span>{" "}
//           <span
//             className={`badge ${
//               course.status === "approved"
//                 ? "badge-success"
//                 : "badge-warning"
//             }`}
//           >
//             {course.status}
//           </span>
//         </p>
//       </div>

//       <Link to="/all-courses">
//         <button className="btn btn-primary">
//           Back to All Courses
//         </button>
//       </Link>
//     </div>
//   );
// };

// export default ViewDetails;

import React, { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";
import Loading from "../Loading/Loading";
import AuthContext from "../../contexts/AuthContext";

const ViewDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id || !user) return;

    const loadCourse = async () => {
      try {
        const token = await user.getIdToken();

        const res = await axios.get(
          `http://localhost:3000/course/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setCourse(res.data);
      } catch (error) {
        console.error(error);
        Swal.fire({
          title: "Error!",
          text: "Course not found or unauthorized",
          icon: "error",
          confirmButtonText: "OK",
        });
      } finally {
        setLoading(false);
      }
    };

    loadCourse();
  }, [id, user]);

  if (loading) return <Loading />;

  if (!course) {
    return (
      <p className="text-center py-10 text-gray-500">
        Course not found.
      </p>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Title */}
      <h1 className="text-4xl font-bold mb-4">
        {course.course_name}
      </h1>

      {/* Image */}
      <div className="w-full h-64 mb-6 rounded-lg overflow-hidden bg-gray-100">
        <img
          src={course.buyer_image}
          alt={course.course_name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="space-y-3 mb-6">
        <p>
          <span className="font-semibold">Category:</span>{" "}
          <span className="badge badge-info">{course.category}</span>
        </p>

        <p>
          <span className="font-semibold">Duration:</span>{" "}
          {course.duration}
        </p>

        <p>
          <span className="font-semibold">Price:</span>{" "}
          {course.course_price} TK
        </p>

        <p>
          <span className="font-semibold">Status:</span>{" "}
          <span
            className={`badge ${
              course.status === "approved"
                ? "badge-success"
                : "badge-warning"
            }`}
          >
            {course.status}
          </span>
        </p>
      </div>

      <Link to="/all-courses">
        <button className="btn btn-primary">
          Back to All Courses
        </button>
      </Link>
    </div>
  );
};

export default ViewDetails;
