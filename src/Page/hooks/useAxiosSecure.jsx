import axios from "axios";
import { getAuth, signOut } from "firebase/auth";
import { useEffect } from "react";
const axiosSecure = axios.create({
  //baseURL: 'http://localhost:3000'
  baseURL: 'https://online-learning-server-sigma.vercel.app'
});

const useAxiosSecure = () => {
  const auth = getAuth();

  useEffect(() => {

    const requestInterceptor = axiosSecure.interceptors.request.use(
      async (config) => {
        const user = auth.currentUser;
        if (user) {
          const token = await user.getIdToken(true);
          config.headers.authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    const responseInterceptor = axiosSecure.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (
          error.response &&
          (error.response.status === 401 || error.response.status === 403)
        ) {
          await signOut(auth);
          window.location.href = "/login";
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axiosSecure.interceptors.request.eject(requestInterceptor);
      axiosSecure.interceptors.response.eject(responseInterceptor);
    };
  }, [auth]);

  return axiosSecure;
};

export default useAxiosSecure;

// import axios from "axios";
// import { getAuth } from "firebase/auth";
// import app from "../../firebase/firebase.config";

// const axiosSecure = axios.create({
//   baseURL: "http://localhost:5000",
// });

// axiosSecure.interceptors.request.use(async (config) => {
//   const auth = getAuth(app);
//   const user = auth.currentUser;

//   if (user) {
//     const token = await user.getIdToken();
//     config.headers.authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default axiosSecure;
