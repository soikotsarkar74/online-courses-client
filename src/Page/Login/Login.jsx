import React, { useContext, useState } from "react";
import AuthContext from "../../contexts/AuthContext";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Login = () => {
  const { signInUser, signInWithGoogle } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Email & Password Login
  const handleLogin = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Email and password are required");
      return;
    }

    signInUser(formData.email, formData.password)
      .then((result) => {
        toast.success("Login successful 🎉");
        navigate(from, { replace: true });
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  // ✅ Google Login
  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then(() => {
        toast.success("Google login successful 🚀");
        navigate(from, { replace: true });
      })
      .catch(() => {
        toast.error("Google sign-in failed");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
  <div className="card bg-base-200 w-full max-w-sm shadow-2xl">
    <h1 className="text-center text-xl font-bold mt-4">Login</h1>

    <div className="card-body">
      <form onSubmit={handleLogin} className="space-y-2">
        <label className="label font-bold">Email</label>
        <input
          type="email"
          name="email"
          className="input input-bordered w-full"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <label className="label font-bold">Password</label>
        <input
          type="password"
          name="password"
          className="input input-bordered w-full"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <div className="text-start">
          <Link to="/forget-password" className="text-sm text-blue-600">
            Forgot Password?
          </Link>
        </div>

        <button type="submit" className="btn btn-neutral w-full mt-3">
          Login
        </button>
      </form>

      <button
        onClick={handleGoogleSignIn}
        className="btn bg-white text-black border w-full mt-3"
      >
        Continue with Google
      </button>

      <p className="text-center mt-3">
        New here?{" "}
        <Link to="/register" className="text-blue-600 underline">
          Register
        </Link>
      </p>
    </div>
  </div>
</div>

  );
};

export default Login;