import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import type { UserProps } from "../types/user";

interface CheckAuthProps {
  isAuthenticated: boolean;
  user: UserProps | null;
  children?: ReactNode;
}
const roleRoute = (role: string | undefined) => {
  if (role === "admin") {
    return <Navigate to="/admin/dashboard" />;
  } else if (role === "pharmacist") {
    return <Navigate to="/pharmacist/home" />;
  } else if (role === "doctor") {
    return <Navigate to="/doctor/home" />;
  } else if (role === "patient") {
    return <Navigate to="/patient/home" />;
  } else if (role === "receptionist") {
    return <Navigate to="/receptionist/home" />;
  } else {
    // return console.log("It will navigate to unauthorized user");
    return <Navigate to="/unauthorised" />;
  }
};
const CheckAuth = ({ isAuthenticated, user, children }: CheckAuthProps) => {
  console.log("checkAuth response:", user);
  if (isAuthenticated && user === null) return <Navigate to="/auth/login" />;
  if (user === undefined) return <h1>Loading....</h1>;
  const location = useLocation();
  if (
    isAuthenticated &&
    user?.role &&
    !location.pathname.includes(user.role) &&
    !(
      location.pathname.includes("/login") ||
      location.pathname.includes("/register")
    )
  ) {
    // return console.log("It will navigate to unauthorized user");
    return <Navigate to="/unauthorised" />;
  }

  // console.log(location.pathname, isAuthenticated);
  if (location.pathname === "/") {
    if (!isAuthenticated) {
      return <Navigate to="/auth/login" />;
    } else {
      roleRoute(user?.role);
    }
  }

  if (
    !isAuthenticated &&
    !(
      location.pathname.includes("/login") ||
      location.pathname.includes("/register")
    )
  ) {
    return <Navigate to="/auth/login" />;
  }

  if (
    isAuthenticated &&
    (location.pathname.includes("/login") ||
      location.pathname.includes("/register"))
  ) {
    return roleRoute(user?.role);
  }
  return <>{children}</>;
};

export default CheckAuth;
