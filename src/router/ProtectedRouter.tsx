
import React, { type JSX } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../hooks/hooks";
export default function ProtectedRouter({ children }: { children: JSX.Element }) {
  const isAuthenticated = useAppSelector((state:any)=>state .auth);
  if (!isAuthenticated) {
    return <Navigate to="/FormLogin" replace />;
  }
  return children;
}