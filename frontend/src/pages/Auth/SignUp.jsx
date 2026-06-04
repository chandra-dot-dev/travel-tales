import React, { useEffect, useState } from "react"
import PasswordInput from "../../components/PasswordInput"
import { useNavigate } from "react-router-dom"
import axiosInstance from "../../utils/axiosInstance"
import { validateEmail } from "../../utils/helper"
import { Compass } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"

const SignUp = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const { loading, currentUser } = useSelector((state) => state.user)

  const handleSignUp = async (e) => {
    e.preventDefault()

    if (!name) {
      setError("Please enter your name.")
      return
    }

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
      const response = await axiosInstance.post("/auth/signup", {
        username: name,
        email,
        password,
      })

      if (response.data) {
        navigate("/login")
      }
    } catch (error) {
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
          backgroundImage: "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1200')"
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
            Capture your <span className="text-brand-accent">adventures</span>.
          </h1>
          <p className="text-sm font-medium text-stone-200 leading-relaxed">
            Open your personal notebook to start documenting new coordinates, uploading photos, and journaling your adventures.
          </p>
        </div>

        <div className="relative z-10 text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
          Explorer's Scrapbook &copy; {new Date().getFullYear()}
        </div>
      </div>

      {/* Right Column: Sign up panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-16">
        <div className="w-full max-w-sm bg-white dark:bg-brand-surface-dark border border-brand-border/60 dark:border-brand-border-dark/60 p-8 rounded-2xl shadow-sm transition-colors duration-150">
          <div className="mb-6">
            <h2 className="font-serif text-2xl font-bold text-slate-800 dark:text-slate-100 mb-1">
              Create Journal
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Open your notebook to start documenting new coordinates.
            </p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-4">
            <div>
              <label className="input-label">Full Name</label>
              <input
                type="text"
                placeholder="Explorer Name"
                className="input-box"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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
              {loading ? "Creating..." : "Sign Up"}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-brand-border/40 dark:border-brand-border-dark/40" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase">
              <span className="bg-white dark:bg-brand-surface-dark px-3 text-slate-400 dark:text-slate-500 font-bold">
                Have an account?
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate("/login")}
            className="w-full btn-primary btn-light cursor-pointer text-xs font-semibold py-2.5 rounded-lg"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  )
}

export default SignUp
