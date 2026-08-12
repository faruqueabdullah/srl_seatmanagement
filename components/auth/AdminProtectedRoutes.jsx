import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

function AdminProtectedRoutes({ children }) {

  const { loading, currentUser, userDetails } = useAuth();
  const router = useRouter();

  useEffect(() => {

    if (loading) return;

    if (!currentUser?.uid) {
      router.replace("/login");
      return
    }

    if (!userDetails) return;

    if (userDetails.role !== "admin") {
      router.replace("/dashboard");
    }
  }, [loading, currentUser, userDetails, router]);

  if (loading || !currentUser?.uid || !userDetails) {
    return <h1>...Loading</h1>;
  }

  if (userDetails.role !== 'admin') {
    return null;
  }

  return children;
}

export default AdminProtectedRoutes;
