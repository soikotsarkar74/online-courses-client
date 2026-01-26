import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Loading from "../Loading/Loading";

const UpdateCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://online-learning-server-sigma.vercel.app/courses/${id}`)
      .then(res => res.json())
      .then(data => {
        setCourse(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        Swal.fire("Error", "Failed to load course data", "error");
        setLoading(false);
      });
  }, [id]);
 
  const handleUpdateCourse = async (e) => {
  e.preventDefault();

  const updatedCourse = {
    name: e.target.name.value,
    category: e.target.category.value,
    details: e.target.details.value,
    photo: e.target.photo.value,
  };

  fetch(`https://online-learning-server-sigma.vercel.app/courses/${id}`, {
    method: "PUT",
   
    body: JSON.stringify(updatedCourse),
  })
    .then(res => res.json())
    .then(data => {
      if (data.modifiedCount > 0) {
        Swal.fire("Success", "Course updated successfully", "success");
        navigate("/my-courses");
      } else {
        Swal.fire("Info", "No changes detected", "info");
      }
    })
    .catch(err => {
      console.error(err);
      Swal.fire("Error", "Failed to update course", "error");
    });
};

  if (loading) return <p className="text-center py-10"><Loading/></p>;
  if (!course) return <p className="text-center py-10">Course not found</p>;

  return (
    <div className="lg:w-3/4 mx-auto">
      <h1 className="text-3xl font-bold text-center py-5">Update Course</h1>
      <div className="card bg-base-100 shadow-xl p-6">
        <form onSubmit={handleUpdateCourse} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            defaultValue={course.title || ""}
            placeholder="Course Title"
            className="input input-bordered w-full"
            required
          />
          <input
            type="text"
            name="category"
            defaultValue={course.category || ""}
            placeholder="Category"
            className="input input-bordered w-full"
            required
          />
          <textarea
            name="details"
            defaultValue={course.details || ""}
            placeholder="Details"
            className="textarea textarea-bordered w-full"
            required
          />
          <input
            type="text"
            name="photo"
            defaultValue={course.image || ""}
            placeholder="Photo URL"
            className="input input-bordered w-full"
          />
          <button type="submit" className="btn btn-primary mt-2">
            Update Course
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateCourse;

