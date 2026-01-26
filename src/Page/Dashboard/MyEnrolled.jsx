import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../../contexts/AuthContext";
import Swal from "sweetalert2";
import Loading from "../Loading/Loading";
import useAxiosSecure from "../hooks/useAxiosSecure";

const MyEnrolled = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) return;

    setLoading(true);

    axiosSecure.get(`/course?email=${user.email}`)
      .then((res) => {
        setCourses(res.data);
      })
      .catch((err) => {
        console.error(err);
        Swal.fire("Error", "Failed to load enrolled courses", "error");
      })
      .finally(() => setLoading(false));
  }, [user?.email, axiosSecure]);

  const handleDeleteCourse = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You cannot undo this action!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, remove it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure
          .delete(`/course/${id}`)
          .then((res) => {
            if (res.data.deletedCount > 0) {
              setCourses((prev) =>
                prev.filter((item) => item._id !== id)
              );
              Swal.fire(
                "Removed!",
                "Course removed successfully.",
                "success"
              );
            }
          })
          .catch((err) => {
            console.error(err);
            Swal.fire("Error", "Failed to remove course", "error");
          });
      }
    });
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="p-4 max-w-6xl mx-auto">
    <h2 className="text-2xl font-bold mb-4">
      🎓 My Enrolled Courses: {courses.length}
    </h2>
    <div className="hidden md:block overflow-x-auto rounded-lg border">
      <table className="table w-full">
        <thead className="bg-base-200">
          <tr>
            <th>#</th>
            <th>Course</th>
            <th>Category</th>
            <th>Duration</th>
            <th>Price</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((item, index) => (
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
                    <p className="text-sm opacity-60">
                      {item.buyer_email}
                    </p>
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

          {!courses.length && (
            <tr>
              <td colSpan="7" className="text-center py-6">
                No enrolled courses found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    <div className="grid gap-4 md:hidden">
      {courses.map((item) => (
        <div
          key={item._id}
          className="border rounded-lg p-4 shadow-sm space-y-2"
        >
          <div className="flex gap-3 items-center">
            <img
              className="w-14 h-14 rounded"
              src={item.buyer_image}
              alt={item.course_name}
            />

            <div>
              <h3 className="font-semibold text-lg">
                {item.course_name}
              </h3>
              <p className="text-sm opacity-60">
                {item.buyer_email}
              </p>
            </div>
          </div>

          <p>
            <span className="font-medium">Category:</span>{" "}
            {item.category}
          </p>

          <p>
            <span className="font-medium">Duration:</span>{" "}
            {item.duration}
          </p>

          <p>
            <span className="font-medium">Price:</span>{" "}
            {item.course_price} TK
          </p>

          <p>
            <span className="font-medium">Status:</span>
            <span
              className={`badge ml-2 ${
                item.status === "pending"
                  ? "badge-warning"
                  : "badge-success"
              }`}
            >
              {item.status}
            </span>
          </p>

          <button
            onClick={() => handleDeleteCourse(item._id)}
            className="btn btn-sm btn-outline btn-error w-full mt-2"
          >
            Remove Course
          </button>
        </div>
      ))}

      {!courses.length && (
        <p className="text-center py-6">
          No enrolled courses found.
        </p>
      )}
    </div>
  </div>
  );
};

export default MyEnrolled;