import React, { useState } from "react"
import { Eye, EyeOff } from "lucide-react"

const PasswordInput = ({ value, onChange, placeholder }) => {
  const [isShowPassword, setIsShowPassword] = useState(false)

  const toggleShowPassword = () => {
    setIsShowPassword(!isShowPassword)
  }

  return (
    <div className="flex items-center bg-white dark:bg-brand-surface-dark border border-brand-border dark:border-brand-border-dark rounded-lg px-4 py-1 mb-4 focus-within:ring-2 focus-within:ring-brand-primary/20 focus-within:border-brand-primary dark:focus-within:ring-brand-primary-dark/20 dark:focus-within:border-brand-primary-dark transition-all duration-150">
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder || "Password"}
        className="w-full text-sm bg-transparent py-2.5 mr-3 outline-none text-brand-text dark:text-brand-text-dark placeholder-slate-400"
        type={isShowPassword ? "text" : "password"}
      />

      {isShowPassword ? (
        <Eye
          className="w-4 h-4 text-brand-primary dark:text-brand-primary-dark cursor-pointer transition-colors duration-200"
          onClick={toggleShowPassword}
        />
      ) : (
        <EyeOff
          className="w-4 h-4 text-slate-400 dark:text-slate-500 cursor-pointer transition-colors duration-200"
          onClick={toggleShowPassword}
        />
      )}
    </div>
  )
}

export default PasswordInput
