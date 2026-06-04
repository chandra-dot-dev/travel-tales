import React from "react"
import { Search, X } from "lucide-react"

const SearchBar = ({ value, onChange, handleSearch, onClearSearch }) => {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  return (
    <div className="w-80 flex items-center px-4 bg-white/60 dark:bg-brand-surface-dark/60 border border-brand-border dark:border-brand-border-dark rounded-full focus-within:ring-2 focus-within:ring-brand-primary/20 focus-within:border-brand-primary dark:focus-within:ring-brand-primary-dark/20 dark:focus-within:border-brand-primary-dark transition-all duration-200">
      <input
        type="text"
        placeholder="Search travel tales..."
        className="w-full text-sm bg-transparent py-2 outline-none text-brand-text dark:text-brand-text-dark placeholder-slate-400"
        value={value}
        onChange={onChange}
        onKeyDown={handleKeyDown}
      />

      {value && (
        <X
          className="w-4 h-4 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer mr-2 transition-colors duration-200"
          onClick={onClearSearch}
        />
      )}

      <Search
        className="w-4 h-4 text-slate-400 hover:text-brand-primary dark:hover:text-brand-primary-dark cursor-pointer transition-colors duration-200"
        onClick={handleSearch}
      />
    </div>
  )
}

export default SearchBar
