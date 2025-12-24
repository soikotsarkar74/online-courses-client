import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-base-200 p-5">
        <h2 className="text-xl font-bold mb-5">Dashboard</h2>
        <ul className="menu">
          <li>
            <NavLink to="/dashboard/my-courses">My Courses</NavLink>
          </li>
          <li>
            <NavLink to="/dashboard/add-course">Add Course</NavLink>
          </li>
          <li>
            <NavLink to="/dashboard/enrolled-courses">My Enrolled</NavLink>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 bg-base-100">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
