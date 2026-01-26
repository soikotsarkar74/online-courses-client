import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../../contexts/AuthContext";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import Loading from "../Loading/Loading";
import useAxiosSecure from "../hooks/useAxiosSecure";

const MyCourses = () => {
  const { user } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const axiosSecure = useAxiosSecure();


  useEffect(() => {
    if (!user?.email) return;

    setLoading(true);
    axiosSecure.get(`/courses?email=${user.email}`)
      .then((res) => {
        setCourses(res.data);
      })
      .catch((err) => {
        console.error(err);
        Swal.fire("Error", "Failed to load courses", "error");
      })
      .finally(() => setLoading(false));
  }, [user?.email, axiosSecure]);

  // 🔹 DELETE COURSE
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This course will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure
          .delete(`/courses/${id}`)
          .then((res) => {
            if (res.data.deletedCount > 0) {
              setCourses((prev) =>
                prev.filter((course) => course._id !== id)
              );
              Swal.fire("Deleted!", "Course deleted successfully.", "success");
            }
          })
          .catch((err) => {
            console.error(err);
            Swal.fire("Error", "Failed to delete course", "error");
          });
      }
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loading />
      </div>
    );
  }

  if (!courses.length) {
    return <p className="text-center py-10">No courses found.</p>;
  }

  return (

    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">
        My Courses ({courses.length})
      </h2>
      <div className="hidden md:block overflow-x-auto rounded-lg border">
        <table className="table w-full">
          <thead className="bg-base-200 text-center">
            <tr>
              <th>#</th>
              <th className="text-left">Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody className="text-center">
            {courses.map((course, index) => (
              <tr key={course._id} className="hover">
                <td>{index + 1}</td>

                <td className="text-left font-medium">
                  {course.title ||
                    course.course_name ||
                    course.name ||
                    "N/A"}
                </td>

                <td>{course.category || "Uncategorized"}</td>

                <td>
                  <span
                    className={`badge ${course.status === "approved"
                        ? "badge-success"
                        : "badge-warning"
                      }`}
                  >
                    {course.status || "pending"}
                  </span>
                </td>

                <td>
                  <div className="flex justify-center gap-2">
                    <Link to={`/view-details/${course._id}`}>
                      <button className="btn btn-info btn-xs">View</button>
                    </Link>

                    <Link to={`/update-course/${course._id}`}>
                      <button className="btn btn-primary btn-xs">
                        Update
                      </button>
                    </Link>

                    <button
                      className="btn btn-error btn-xs"
                      onClick={() => handleDelete(course._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-4 md:hidden">
        {courses.map((course) => (
          <div
            key={course._id}
            className="border rounded-lg p-4 shadow-sm space-y-2"
          >
            <h3 className="font-semibold text-lg">
              {course.title ||
                course.course_name ||
                course.name ||
                "N/A"}
            </h3>

            <p>
              <span className="font-medium">Category:</span>{" "}
              {course.category || "Uncategorized"}
            </p>

            <p>
              <span className="font-medium">Status:</span>{" "}
              <span
                className={`badge ml-2 ${course.status === "approved"
                    ? "badge-success"
                    : "badge-warning"
                  }`}
              >
                {course.status || "pending"}
              </span>
            </p>

            <div className="flex gap-2 pt-2">
              <Link to={`/view-details/${course._id}`}>
                <button className="btn btn-info btn-xs">View</button>
              </Link>

              <Link to={`/update-course/${course._id}`}>
                <button className="btn btn-primary btn-xs">
                  Update
                </button>
              </Link>

              <button
                className="btn btn-error btn-xs"
                onClick={() => handleDelete(course._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyCourses;



