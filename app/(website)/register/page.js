'use client'

import RegisterForm from "@/components/forms/RegisterForm"
import { registerUser } from "@/services/userServices"
import { useRouter } from "next/navigation"
import { useState } from "react"

function Register() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    gender: '',
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [seePassword, setSeePassword] = useState(false)
  const router = useRouter()

  console.log(formData)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: "" }))
  }

  const errorsObject = {
    name: [
      { required: true, message: 'Name is required' },
      { minLength: 3, message: 'Name must be at least 3 characters long' }],

    email: [
      { required: true, message: 'Email is required' },
      { pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: 'Please enter a valid email' }],

    phone: [
      { required: true, message: 'Please enter your phone number' },
      { pattern: /^(?:\+91[\-\s]?)?[6-9]\d{9}$/, message: 'Please enter a valid phone Number' }],

    gender: [{ required: true, message: 'Please select your gender' }],

    password: [
      { required: true, message: 'Please enter your password' },
      { pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,20}$/, message: "Password must be 8–20 characters, uppercase, lowercase, numbers, and special characters." }],

    confirmPassword: [{ cnfpsd: true, message: 'Password did not match' }]
  }

  const validate = () => {

    const newErrors = {};

    Object.entries(formData).forEach(([key, value]) => {
      errorsObject[key].some((rule) => {
        // writing error message for each inputs

        if (rule.required && !value.trim()) {
          newErrors[key] = rule.message
          return true
        }

        if (rule.minLength && value.trim().length < 3) {
          newErrors[key] = rule.message
          return true
        }

        if (rule.pattern && !rule.pattern.test(value)) {
          newErrors[key] = rule.message
          return true
        }

        if (rule.cnfpsd && (value.trim() !== formData.password.trim())) {
          newErrors[key] = rule.message
          return true
        }

      })

    })

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0

  }


  const handleSubmit = async (e) => {
    e.preventDefault();
    // check validation
    if (!validate()) return

    setLoading(true)

    // submit form
    try {
      await registerUser(formData)
      router.push('/dashboard')
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }


    setFormData({
      name: '',
      email: '',
      phone: '',
      gender: '',
      password: '',
      confirmPassword: ''
    })


  }
  return (
    <RegisterForm
      formData={formData}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      errors={errors}
      loading={loading}
      seePassword={seePassword} 
      setSeePassword={setSeePassword} />
  )
}

export default Register
