import { useEffect, useState } from "react";
import Courses from "../Courses/Courses";
import Loading from "../Loading/Loading";
import Error from "../Error/Error";
const PopulerCourse = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPopularCourses = async () => {
      try {
        const res = await fetch("https://online-learning-server-sigma.vercel.app/populer-courses");
        if (!res.ok) {
          throw new Error("Failed to load popular courses");
        }
        const data = await res.json();
        setCourses(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load popular courses. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPopularCourses();
  }, []);


  if (loading) {
    return (
     <Loading/>

    );
  }

  if (error) {
   
    return <Error/>
  }


  if (!courses.length) {
    return (
      <p className="text-center py-16 text-gray-500">
        No popular courses available right now.
      </p>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-center text-4xl md:text-5xl font-bold mb-10">
        Popular <span className="text-primary">Courses</span>
      </h1>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 place-items-center">
        {courses.map((course) => (
          <Courses key={course._id} course={course} />
        ))}
      </div>
    </section>
  );
};

export default PopulerCourse;
