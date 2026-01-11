import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { AdminAuthWProps } from "./types";

function AdminAuthWrapper({ children }: AdminAuthWProps) {
  const [checkAdmin, setCheckAdmin] = useState<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = sessionStorage.getItem("isAdmin") === "true";

    if (isAdmin) {
      setCheckAdmin(true)
      return;
    }

    navigate("/admin/login");

  }, [navigate]);

  return <>{children(checkAdmin)}</>;
}

export default AdminAuthWrapper;
