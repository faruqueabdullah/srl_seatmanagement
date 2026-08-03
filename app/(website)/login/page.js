'use client'

import LoginForm from "@/components/forms/LoginForm"
import { useAuth } from "@/contexts/AuthContext"
import { loginUser } from "@/services/authServices"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [errors, setError] = useState({})
   const [seePassword, setSeePassword] = useState(false)

  // isValidate is true in the AuthContext but false here, why/

  const { isValidate, currentUser } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (currentUser?.uid) {
      // router.replace("/dashboard")
    }
  }, [currentUser?.uid])

  // console.log(isValidate)
  // console.log(currentUser)

  const handleChange = (e) => {

    const { name, value } = e.target
    name === "email" && setEmail(value)
    name === "password" && setPassword(value)

    setError(prev=>({...prev, [name]:"" }))
  }

  const validate = () => {
    const errorMessage = {}
    if (!email.trim()) {
      errorMessage.email = 'email is required'
    }
    if (!password.trim()) {
      errorMessage.password = 'password is required'
    }

    setError(errorMessage)

    return (Object.keys(errorMessage).length === 0)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validate()) return
    setLoading(true)

    // cheking for user details (send user credentials to database)
    try {
      await loginUser(email, password)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }

    setEmail("")
    setPassword("")

  }

  return (
    <LoginForm formData={{ email, password }} handleChange={handleChange} handleSubmit={handleSubmit} loading={loading} errors={errors} seePassword={seePassword} setSeePassword={setSeePassword}/>
  )
}

export default Login
