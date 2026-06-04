import React from "react"
import { useSelector } from "react-redux"
import { getInitials } from "../utils/helper"
import { LogOut } from "lucide-react"

const Profile = ({ onLogout, onEditProfile }) => {
  const { currentUser } = useSelector((state) => state.user)

  if (!currentUser) return null

  return (
    <div className="flex items-center gap-3.5 pl-4 border-l border-brand-border dark:border-brand-border-dark">
      {/* Clickable user profile details wrapper */}
      <div
        onClick={onEditProfile}
        className="flex items-center gap-2.5 cursor-pointer hover:opacity-85 active:scale-[0.99] transition-all group"
        title="Edit Profile Settings"
      >
        <div className="w-10 h-10 flex items-center justify-center rounded-full text-brand-primary dark:text-brand-primary-dark font-semibold bg-brand-primary/10 dark:bg-brand-primary-dark/15 border border-brand-primary/20 dark:border-brand-primary-dark/20 shadow-sm text-sm group-hover:ring-2 group-hover:ring-brand-primary/20 dark:group-hover:ring-brand-primary-dark/20 transition-all">
          {getInitials(currentUser?.username)}
        </div>

        <div className="hidden sm:block text-left">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-none">
            {currentUser.username || ""}
          </p>
          <span className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold mt-0.5 block">
            Explorer
          </span>
        </div>
      </div>

      <button
        onClick={onLogout}
        className="p-2 text-slate-400 hover:text-rose-500 dark:text-slate-500 dark:hover:text-rose-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer"
        title="Log Out"
      >
        <LogOut className="w-4 h-4" />
      </button>
    </div>
  )
}

export default Profile
