import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user } = useContext(AuthContext);
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles.length>0 && !allowedRoles.includes(user.role))
    return <div className="alert alert-danger">Forbidden: you don't have permission.</div>;
  return children;
}
