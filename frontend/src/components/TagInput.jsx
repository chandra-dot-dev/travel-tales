import React, { useState } from "react"
import { Plus, X, MapPin } from "lucide-react"

const TagInput = ({ tags, setTags }) => {
  const [inputValue, setInputValue] = useState("")

  const addNewTag = () => {
    if (inputValue.trim() !== "") {
      setTags([...tags, inputValue.trim()])
      setInputValue("")
    }
  }

  const handleInputChange = (e) => {
    setInputValue(e.target.value)
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addNewTag()
    }
  }

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove))
  }

  return (
    <div className="space-y-3.5">
      {tags.length > 0 && (
        <div className="flex items-center gap-2.5 flex-wrap">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary bg-brand-primary/10 border border-brand-primary/20 dark:text-brand-primary-dark dark:bg-brand-primary-dark/10 dark:border-brand-primary-dark/20 px-3 py-1.5 rounded-lg"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{tag}</span>
              <button
                type="button"
                onClick={() => handleRemoveTag(tag)}
                className="p-0.5 ml-1 text-slate-400 hover:text-rose-500 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                title="Remove location"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-3">
        <input
          type="text"
          value={inputValue}
          className="input-box mb-0"
          placeholder="e.g. Kyoto, Japan"
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />

        <button
          type="button"
          className="w-10 h-10 flex items-center justify-center rounded-lg border border-brand-border bg-brand-surface hover:bg-slate-50 dark:hover:bg-slate-800 text-brand-primary dark:border-brand-border-dark dark:bg-brand-surface-dark dark:text-brand-primary-dark cursor-pointer transition-all duration-150 shrink-0"
          onClick={addNewTag}
          title="Add location"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default TagInput
