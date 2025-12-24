import { Navigate, useLocation } from "react-router-dom";
import Loading from "../Page/Loading/Loading";
import AuthContext from "../contexts/AuthContext";
import { use } from "react";
const PrivateRoute = ({ children }) => {
  const location = useLocation();
 const {user,loading} = use(AuthContext);
  if(loading){
    return <Loading/>;
  }
  return user ? children : <Navigate to="/login" state={location.pathname} />;
};
export default PrivateRoute;