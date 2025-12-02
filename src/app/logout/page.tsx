"use client";

import { useEffect } from "react";

export default function LogoutPage() {
  useEffect(() => {
    const logout = async () => {
      // Clear the httpOnly cookie via the logout API
      await fetch("/api/logout", { method: "POST", credentials: "include" });
      localStorage.removeItem("ms-user-name");
      localStorage.removeItem("ms-user-img");
      window.location.href = "/";
    };
    logout();
  }, []);

  return <></>;
}
