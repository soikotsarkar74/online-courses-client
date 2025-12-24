import { useState, useContext } from "react";
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2";
import AuthContext from "../../contexts/AuthContext";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { getAuth } from "firebase/auth";

const AddCourses = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const [form, setForm] = useState({
    title: "",
    image: "",
    price: "",
    duration: "",
    category: "",
    description: "",
    isFeatured: false,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (
      !form.title ||
      !form.image ||
      !form.price ||
      !form.duration ||
      !form.category ||
      !form.description
    ) {
      toast.error("Please fill in all required fields");
      setLoading(false);
      return;
    }

    if (!user) {
      toast.error("You need to be logged in to add a course");
      setLoading(false);
      return;
    }

    try {
   
      const auth = getAuth();
      const currentUser = auth.currentUser;
      if (!currentUser) {
        toast.error("User not authenticated");
        setLoading(false);
        return;
      }

      const token = await currentUser.getIdToken();
      if (!token) {
        toast.error("Token not found. Please login again.");
        setLoading(false);
        return;
      }

      // New course with unique courseToken
      const newCourse = {
        ...form,
        instructor: user.email,
        instructorName: user.displayName,
        createdAt: new Date().toISOString(),
        status: "pending",
        courseToken: crypto.randomUUID(),
      };

      const response = await axiosSecure.post("/all-courses", newCourse);
      if (response.data.insertedId) {
        Swal.fire({
          icon: "success",
          title: "Course Added!",
          text: `Course has been added successfully`,
          timer: 2000,
          showConfirmButton: true,
        });

        setForm({
          title: "",
          image: "",
          price: "",
          duration: "",
          category: "",
          description: "",
          isFeatured: false,
        });
      } else {
        toast.error("Failed to add course");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error adding course. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Toaster position="top-right" />
      <h2 className="text-3xl font-bold mb-6">➕ Add New Course</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Course Title"
          className="input input-bordered w-full"
          required
          disabled={loading}
        />
        <input
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="input input-bordered w-full"
          required
          disabled={loading}
        />
        <input
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          className="input input-bordered w-full"
          required
          min="0"
          step="0.01"
          disabled={loading}
        />
        <input
          name="duration"
          value={form.duration}
          onChange={handleChange}
          placeholder="Duration (e.g. 3 months)"
          className="input input-bordered w-full"
          required
          disabled={loading}
        />
        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Category"
          className="input input-bordered w-full"
          required
          disabled={loading}
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Course Description"
          className="textarea textarea-bordered w-full"
          required
          rows={4}
          disabled={loading}
        />
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            name="isFeatured"
            checked={form.isFeatured}
            onChange={handleChange}
            className="checkbox"
            disabled={loading}
          />
          <span className="label-text">Mark as Featured</span>
        </label>
        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="loading loading-spinner"></span> Adding Course...
            </>
          ) : (
            "Add Course"
          )}
        </button>
      </form>
    </div>
  );
};

export default AddCourses;
