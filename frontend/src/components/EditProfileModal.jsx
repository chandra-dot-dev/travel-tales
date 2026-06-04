import React, { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { X, RotateCw, User, Mail, Lock } from "lucide-react"
import { toast } from "react-toastify"
import axiosInstance from "../utils/axiosInstance"
import { validateEmail } from "../utils/helper"
import {
  updateUserStart,
  updateUserSuccess,
  updateUserFailure,
} from "../redux/slice/userSlice"
import PasswordInput from "./PasswordInput"

const EditProfileModal = ({ onClose }) => {
  const dispatch = useDispatch()
  const { currentUser, loading } = useSelector((state) => state.user)

  const [username, setUsername] = useState(currentUser?.username || "")
  const [email, setEmail] = useState(currentUser?.email || "")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleUpdate = async (e) => {
    e.preventDefault()

    if (!username.trim()) {
      setError("Name cannot be empty.")
      return
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.")
      return
    }

    setError(null)
    dispatch(updateUserStart())

    try {
      const updateData = {
        username,
        email,
      }
      if (password.trim() !== "") {
        updateData.password = password
      }

      const response = await axiosInstance.put(
        `/user/update/${currentUser._id}`,
        updateData
      )

      if (response.data) {
        dispatch(updateUserSuccess(response.data))
        toast.success("Profile updated successfully!")
        onClose()
      } else {
        dispatch(updateUserFailure("An unexpected error occurred."))
        setError("Failed to update profile.")
      }
    } catch (err) {
      const errMsg =
        err.response?.data?.message || "Something went wrong. Please try again."
      dispatch(updateUserFailure(errMsg))
      setError(errMsg)
    }
  }

  return (
    <div className="relative bg-white dark:bg-brand-surface-dark transition-colors duration-150">
      {/* Modal Header */}
      <div className="flex items-center justify-between border-b border-brand-border dark:border-brand-border-dark pb-4.5 mb-5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Edit Profile Settings
        </span>
        <button
          className="p-1 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors cursor-pointer"
          onClick={onClose}
          aria-label="Close"
        >
          <X className="w-4.5 h-4.5" />
        </button>
      </div>

      {error && (
        <div className="text-xs font-semibold text-rose-500 bg-rose-500/10 p-2.5 rounded-lg border border-rose-500/20 mb-4">
          {error}
        </div>
      )}

      {/* Update Form */}
      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="input-label flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" /> Full Name
          </label>
          <input
            type="text"
            className="input-box"
            placeholder="Your Name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="input-label flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5" /> Email Address
          </label>
          <input
            type="email"
            className="input-box"
            placeholder="email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="input-label flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" /> Change Password (optional)
          </label>
          <PasswordInput
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="New password (leave blank to keep current)"
          />
        </div>

        <div className="pt-2 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-1/2 btn-primary btn-light py-2.5 rounded-lg text-xs"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="w-1/2 btn-primary py-2.5 rounded-lg text-xs flex items-center justify-center gap-1.5"
          >
            {loading ? (
              <RotateCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              "Save Changes"
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditProfileModal
