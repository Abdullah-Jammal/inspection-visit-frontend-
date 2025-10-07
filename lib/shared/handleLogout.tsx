"use client"

import { useRouter } from "next/navigation"

export function useLogout() {
  const router = useRouter()

  const handleLogout = () => {
    // 🧹 Clear all tokens and user data
    localStorage.removeItem("token")
    localStorage.removeItem("refreshToken")
    localStorage.removeItem("userId")
    localStorage.removeItem("userName")
    localStorage.removeItem("email")
    sessionStorage.clear()
    document.cookie = "token=; Max-Age=0; path=/;"

    // 🔁 Redirect to login
    router.push("/login")
  }

  return { handleLogout }
}
