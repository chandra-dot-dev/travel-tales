import React from "react"
import { BookOpen } from "lucide-react"

const EmptyCard = ({ imgSrc, message, setOpenAddEditModal }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 max-w-md mx-auto text-center bg-white dark:bg-slate-blue border border-soft-stone/60 dark:border-slate-gray/40 rounded-2xl shadow-sm mt-10 transition-colors duration-300">
      <div className="w-16 h-16 flex items-center justify-center bg-beige dark:bg-slate-gray/30 rounded-full border border-sunset/15 text-ocean dark:text-ocean-dark mb-5 shadow-inner">
        <BookOpen className="w-6 h-6 stroke-1.5" />
      </div>

      <p className="font-serif text-lg font-bold text-slate-deep dark:text-white-soft leading-snug max-w-xs mb-3">
        Your Travel Scrapbook is Empty
      </p>
      
      <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs mb-6">
        {message || "Every landmark, cafe, and shoreline has a story waiting to be catalogued."}
      </p>

      <button
        className="btn-primary px-5 py-2.5 text-xs tracking-wider cursor-pointer shadow-md hover:shadow-lg"
        onClick={() => {
          setOpenAddEditModal({ isShown: true, type: "add", data: null })
        }}
      >
        Write First Tale
      </button>
    </div>
  )
}

export default EmptyCard
