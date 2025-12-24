import { createBrowserRouter } from "react-router-dom";
import RootLayout from '../Layout/RootLayout.jsx'
import Home from '../Page/Home/Home.jsx';
import AllCourses from '../Page/AllCourses/AllCourses.jsx';
import Register from '../Page/Register/Register.jsx';
import AddCourse from "../Page/Dashboard/AddCourses.jsx";
import MyEnrolledCourses from "../Page/Dashboard/MyEnrolled.jsx";
import MyCourses from "../Page/Dashboard/MyCourses.jsx";
import PrivateRoute from "./privateRouter.jsx";
import Login from "../Page/Login/Login.jsx"
import CoursesDetails from "../Page/CoursesDetails/CoursesDetails.jsx";
import UpdateCourse from "../Page/UpdateCourse/UpdateCourse.jsx";
import DetailsCourses from '../Page/DetailsCourse/DetailsCourse.jsx'
import ViewDetails from "../Page/ViewDetails/ViewDetails.jsx";
import Footer from "../Page/Footer/Footer.jsx";
import Error from "../Page/Error/Error.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement:<Error/>,
    children: [
      {
        index: true,
        element: <Home />
      },

      {
        path: '/all-courses',
        element: (
          <PrivateRoute>
            <AllCourses />
          </PrivateRoute>
        )
      },

      { path: '/register', element: <Register /> },

      { path: '/login', element: <Login /> },

      {
        path: "/my-courses",
        element: (
          <PrivateRoute>
            <MyCourses />
          </PrivateRoute>
        )
      },

      {
        path: "/add-course",
        element: (
          <PrivateRoute>
            <AddCourse />
          </PrivateRoute>
        )
      },

      {
        path: "/enrolled-courses",
        element: (
          <PrivateRoute>
            <MyEnrolledCourses />
          </PrivateRoute>
        )
      },
      {
        path: 'coursesDetails/:id',
        loader: ({ params }) => fetch(`http://localhost:3000/courses/${params.id}`),
        element: <CoursesDetails />
      },
      {
        path: '/update-course/:id',
        element:(
        <PrivateRoute>
          <UpdateCourse />
        </PrivateRoute>)
      },

      {
        path: '/view-details/:id',
        element:(
          <PrivateRoute>
           <ViewDetails />
          </PrivateRoute>
        ) 
      
      },
      {
        path: '/courses/:id',
        element:(
          <PrivateRoute>
            <DetailsCourses />
          </PrivateRoute>
        )
      },
      {
        path: '/courses-details/:id',
        element: (
          <PrivateRoute>
            <CoursesDetails />
          </PrivateRoute>
        )
      },
      {
        path:'/footer',
        element:(
          <PrivateRoute>
            <Footer/>
          </PrivateRoute>
        )
      }

    ]
  }
]);

export default router;