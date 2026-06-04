import React, { useEffect, useState } from "react"
import PasswordInput from "../../components/PasswordInput"
import { useNavigate } from "react-router-dom"
import axiosInstance from "../../utils/axiosInstance"
import { validateEmail } from "../../utils/helper"
import { useDispatch, useSelector } from "react-redux"
import { Compass } from "lucide-react"
import {
  signInFailure,
  signInStart,
  signInSuccess,
} from "../../redux/slice/userSlice"

const Login = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const { loading, currentUser } = useSelector((state) => state.user)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.")
      return
    }

    if (!password) {
      setError("Please enter your password.")
      return
    }

    setError(null)

    try {
      dispatch(signInStart())
      const response = await axiosInstance.post("/auth/signin", {
        email,
        password,
      })

      if (response.data) {
        dispatch(signInSuccess(response.data))
        navigate("/")
      } else {
        dispatch(signInFailure("An unexpected error occurred!"))
      }
    } catch (error) {
      dispatch(signInFailure("An unexpected error occurred!"))

      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        setError(error.response.data.message)
      } else {
        setError("Something went wrong. Please try again.")
      }
    }
  }

  useEffect(() => {
    if (!loading && currentUser) {
      navigate("/")
    }
  }, [currentUser])

  return (
    <div className="min-h-screen flex bg-transparent transition-colors duration-200">
      
      {/* Left Column: Visual graphic & Branding Info */}
      <div 
        className="hidden lg:flex lg:w-1/2 relative bg-cover bg-center p-16 flex-col justify-between text-white"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1200')"
        }}
      >
        {/* Darkening background cover overlay to make texts pop */}
        <div className="absolute inset-0 bg-slate-950/45 backdrop-blur-[0.5px] z-0" />
        
        {/* Active Compass logo and gold-colored Title */}
        <div className="relative z-10 flex items-center gap-2">
          <Compass className="w-6 h-6 text-brand-accent animate-[spin_10s_linear_infinite]" />
          <span className="font-serif text-xl tracking-wider font-extrabold text-brand-accent">
            Travel Tales
          </span>
        </div>

        <div className="relative z-10 max-w-sm">
          <h1 className="font-serif text-4xl font-extrabold leading-tight mb-4 text-white">
            Document your <span className="text-brand-accent">journeys</span>.
          </h1>
          <p className="text-sm font-medium text-stone-200 leading-relaxed">
            Record geographic milestones, write memoirs, and archive visual memories under the stars.
          </p>
        </div>

        <div className="relative z-10 text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
          Explorer's Scrapbook &copy; {new Date().getFullYear()}
        </div>
      </div>

      {/* Right Column: Sign in panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-16">
        <div className="w-full max-w-sm bg-white dark:bg-brand-surface-dark border border-brand-border/60 dark:border-brand-border-dark/60 p-8 rounded-2xl shadow-sm transition-colors duration-150">
          <div className="mb-6">
            <h2 className="font-serif text-2xl font-bold text-slate-800 dark:text-slate-100 mb-1">
              Sign In
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Welcome back explorer. Access your notebooks.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="input-label">Email</label>
              <input
                type="email"
                placeholder="email@example.com"
                className="input-box"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="input-label">Password</label>
              <PasswordInput
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
              />
            </div>

            {error && (
              <div className="text-[11px] font-semibold text-rose-500 bg-rose-500/10 p-2 rounded-lg border border-rose-500/20">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary mt-6 cursor-pointer disabled:opacity-50"
            >
              {loading ? "Signing In..." : "Login"}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-brand-border/40 dark:border-brand-border-dark/40" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase">
              <span className="bg-white dark:bg-brand-surface-dark px-3 text-slate-400 dark:text-slate-500 font-bold">
                New Journal
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate("/sign-up")}
            className="w-full btn-primary btn-light cursor-pointer text-xs font-semibold py-2.5 rounded-lg"
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login
