import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../../contexts/AuthContext";
import Swal from "sweetalert2";
import Loading from "../Loading/Loading";

const MyEnrolled = () => {
  const { user } = useContext(AuthContext);
  const [course, setCourse] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:3000/course?email=${user.email}`, {
        headers: {
          authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
        .then(res => {
          if (res.status === 401 || res.status === 403) {
            throw new Error("Unauthorized");
          }
          return res.json();
        })
        .then(data => {
          setCourse(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [user?.email]);
  if (loading) {
    return <Loading />;
  }

  // Delete Enrolled Course
  const handleDeleteCourse = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You cannot undo this action!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, remove it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/course/${_id}`, {
          method: "DELETE",
          headers: {
            authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })
          .then(res => res.json())
          .then(data => {
            if (data.deletedCount > 0) {
              setCourse(prev => prev.filter(item => item._id !== _id));
              Swal.fire("Removed!", "Course removed successfully.", "success");
            }
          });
      }
    });
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">
        🎓 My Enrolled Courses: {course.length}
      </h2>
      <div className="overflow-x-auto rounded-lg border">
        <table className="table">
          <thead className="bg-base-200">
            <tr>
              <th>#</th>
              <th>Course</th>
              <th>Category</th>
              <th>Duration</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {course.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>
                <td>
                  <div className="flex items-center gap-3">
                    <img
                      className="w-12 h-12 rounded"
                      src={item.buyer_image}
                      alt={item.course_name}
                    />
                    <div>
                      <p className="font-semibold">{item.course_name}</p>
                      <p className="text-sm opacity-60">{item.buyer_email}</p>
                    </div>
                  </div>
                </td>
                <td>{item.category}</td>
                <td>{item.duration}</td>
                <td>{item.course_price} TK</td>
                <td>
                  <span
                    className={`badge ${
                      item.status === "pending"
                        ? "badge-warning"
                        : "badge-success"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                <td>
                  <button
                    onClick={() => handleDeleteCourse(item._id)}
                    className="btn btn-xs btn-outline btn-error"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyEnrolled;