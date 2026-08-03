import ProtectedRoutes from "@/components/auth/ProtectedRoutes"


function layout({ children }) {
  return (
    <ProtectedRoutes>
      {children}
    </ProtectedRoutes>
  )
}

export default layout
