import Banner from "./Banner/Banner";
import PopulerCourse from "../PopulerCourse/PopulerCourse";
import WhyChooseUs from "../WhyChooseUs/WhyChooseUs";
import TopInstructors from "../TopInstructors/TopInstructors";
const PopulerCoursePromise = fetch('http://localhost:3000/populer-courses')
  .then(res => res.json());
const InstructorPromise = fetch('http://localhost:3000/instructors')
  .then(res => res.json());
const Home = () => {
  return (
    <div>
      <Banner />
      <PopulerCourse PopulerCoursePromise={PopulerCoursePromise} />
      <WhyChooseUs />
      <TopInstructors InstructorPromise={InstructorPromise} />
    </div>
  );
};

export default Home;
