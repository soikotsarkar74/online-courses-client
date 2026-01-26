// import React, { useContext, useState } from "react";
// import AuthContext from "../../contexts/AuthContext";
// import toast from "react-hot-toast";
// import { Link, useLocation, useNavigate } from "react-router-dom";

// const Register = () => {
//   const { signInWithGoogle, createUser } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const from = location.state?.from?.pathname || "/";

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     image: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };


//   const validatePassword = (password) => {
//     if (password.length < 6) {
//       toast.error("Password must be at least 6 characters");
//       return false;
//     }
//     if (!/[A-Z]/.test(password)) {
//       toast.error("Password must contain an uppercase letter");
//       return false;
//     }
//     if (!/[a-z]/.test(password)) {
//       toast.error("Password must contain a lowercase letter");
//       return false;
//     }
//     return true;
//   };

//   const handleRegister = (e) => {
//     e.preventDefault();

//     if (!formData.name || !formData.email || !formData.password) {
//       toast.error("All fields are required");
//       return;
//     }

//     if (!validatePassword(formData.password)) return;

//     createUser(formData.email, formData.password)
//       .then(() => {
//         const newUser = {
//           name: formData.name,
//           email: formData.email,
//           image: formData.image || "",
//         };

//         fetch("http://localhost:3000/users", {
//           method: "POST",
//           headers: { "content-type": "application/json" },
//           body: JSON.stringify(newUser),
//         });

//         toast.success("Registration successful 🎉");
//         navigate(from, { replace: true });
//       })
//       .catch((error) => {
//         toast.error(error.message);
//       });
//   };

//   // ✅ Google Register/Login
//   const handleGoogleSignIn = () => {
//     signInWithGoogle()
//       .then((result) => {
//         const newUser = {
//           name: result.user.displayName,
//           email: result.user.email,
//           image: result.user.photoURL || "",
//         };

//         fetch("http://localhost:3000/users", {
//           method: "POST",
//           headers: { "content-type": "application/json" },
//           body: JSON.stringify(newUser),
//         });

//         toast.success("Google login successful 🚀");
//         navigate(from, { replace: true });
//       })
//       .catch(() => {
//         toast.error("Google sign-in failed");
//       });
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center">
//   <div className="card bg-base-200 w-full max-w-sm shadow-2xl">
//     <h1 className="text-center text-xl font-bold mt-4">Register</h1>
//     <div className="card-body">
//       <form onSubmit={handleRegister} className="space-y-2">
//         <label className="label font-bold">Name</label>
//         <input
//           type="text"
//           name="name"
//           placeholder="Name"
//           className="input input-bordered w-full"
//           onChange={handleChange}
//         />

//         <label className="label font-bold">Email</label>
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           className="input input-bordered w-full"
//           onChange={handleChange}
//         />

//         <label className="label font-bold">Password</label>
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           className="input input-bordered w-full"
//           onChange={handleChange}
//         />

//         <label className="label font-bold">Photo Url</label>
//         <input
//           type="text"
//           name="image"
//           placeholder="Photo URL"
//           className="input input-bordered w-full"
//           onChange={handleChange}
//         />

//         <button className="btn btn-neutral w-full mt-3">
//           Register
//         </button>
//       </form>

//       <button
//         onClick={handleGoogleSignIn}
//         className="btn bg-white text-black border mt-2 w-full"
//       >
//         Continue with Google
//       </button>

//       <p className="text-center mt-3">
//         Already have an account?{" "}
//         <Link to="/login" className="text-blue-600 underline">
//           Login
//         </Link>
//       </p>
//     </div>
//   </div>
// </div>

//   );
// };

// export default Register;

import React, { useContext, useState } from "react";
import AuthContext from "../../contexts/AuthContext";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Register = () => {
  const { signInWithGoogle, createUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    image: "",
  });

  // 🔹 Backend API URL (Vercel)
  const API_URL = "https://online-learning-server-sigma.vercel.app";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔐 Password validation
  const validatePassword = (password) => {
    if (password.length < 6) {
      toast.error("Password কমপক্ষে ৬ অক্ষরের হতে হবে");
      return false;
    }
    if (!/[A-Z]/.test(password)) {
      toast.error("Password এ অন্তত ১টি Capital letter থাকতে হবে");
      return false;
    }
    if (!/[a-z]/.test(password)) {
      toast.error("Password এ অন্তত ১টি Small letter থাকতে হবে");
      return false;
    }
    return true;
  };

  // ✅ Normal Register
  const handleRegister = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      toast.error("সব ফিল্ড পূরণ করা বাধ্যতামূলক");
      return;
    }

    if (!validatePassword(formData.password)) return;

    createUser(formData.email, formData.password)
      .then(() => {
        const newUser = {
          name: formData.name,
          email: formData.email,
          image: formData.image || "",
        };

        fetch(`${API_URL}/users`, {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(newUser),
        });

        toast.success("Registration সফল হয়েছে 🎉");
        navigate(from, { replace: true });
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  // ✅ Google Login / Register
  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then((result) => {
        const newUser = {
          name: result.user.displayName,
          email: result.user.email,
          image: result.user.photoURL || "",
        };

        fetch(`${API_URL}/users`, {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(newUser),
        });

        toast.success("Google login সফল 🚀");
        navigate(from, { replace: true });
      })
      .catch(() => {
        toast.error("Google sign-in ব্যর্থ হয়েছে");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="card bg-base-200 w-full max-w-sm shadow-2xl">
        <h1 className="text-center text-xl font-bold mt-4">Register</h1>

        <div className="card-body">
          <form onSubmit={handleRegister} className="space-y-2">
            <label className="label font-bold">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="input input-bordered w-full"
              onChange={handleChange}
            />

            <label className="label font-bold">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="input input-bordered w-full"
              onChange={handleChange}
            />

            <label className="label font-bold">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="input input-bordered w-full"
              onChange={handleChange}
            />

            <label className="label font-bold">Photo URL</label>
            <input
              type="text"
              name="image"
              placeholder="Photo URL"
              className="input input-bordered w-full"
              onChange={handleChange}
            />

            <button className="btn btn-neutral w-full mt-3">
              Register
            </button>
          </form>

          <button
            onClick={handleGoogleSignIn}
            className="btn bg-white text-black border mt-2 w-full"
          >
            Continue with Google
          </button>

          <p className="text-center mt-3">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
