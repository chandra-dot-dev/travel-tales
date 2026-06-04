import React from "react"
import { X, Edit2, Trash2, Calendar, MapPin } from "lucide-react"
import moment from "moment"

const ViewTravelStory = ({
  storyInfo,
  onClose,
  onEditClick,
  onDeleteClick,
}) => {
  if (!storyInfo) return null

  return (
    <div className="relative bg-white dark:bg-brand-surface-dark transition-colors duration-150">
      
      {/* Controls Bar */}
      <div className="flex items-center justify-between border-b border-brand-border dark:border-brand-border-dark pb-4.5 mb-5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Memoir Log
        </span>
        <div className="flex items-center gap-2.5">
          <button 
            className="btn-small text-xs flex items-center gap-1 cursor-pointer"
            onClick={onEditClick}
          >
            <Edit2 className="w-3 h-3" /> Edit
          </button>

          <button 
            className="btn-small btn-delete text-xs flex items-center gap-1 cursor-pointer" 
            onClick={onDeleteClick}
          >
            <Trash2 className="w-3 h-3" /> Delete
          </button>

          <button 
            className="p-1 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors cursor-pointer"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Memoir Content */}
      <div className="space-y-5">
        {/* Cover Photo */}
        <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl bg-slate-50 dark:bg-brand-bg-dark border border-brand-border/40 dark:border-brand-border-dark/40">
          <img
            src={storyInfo.imageUrl}
            alt={storyInfo.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Narrative Title & Timeline info */}
        <div>
          <h2 className="font-serif text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100 mb-3">
            {storyInfo.title}
          </h2>

          <div className="flex flex-wrap gap-y-2 gap-x-4 items-center text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{moment(storyInfo.visitedDate).format("DD MMMM YYYY")}</span>
            </div>

            {storyInfo.visitedLocation && storyInfo.visitedLocation.length > 0 && (
              <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{storyInfo.visitedLocation.join(", ")}</span>
              </div>
            )}
          </div>
        </div>

        {/* Story Text body */}
        <div className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm whitespace-pre-line text-justify font-sans pt-4 border-t border-brand-border/40 dark:border-brand-border-dark/40">
          {storyInfo.story}
        </div>
      </div>
    </div>
  )
}

export default ViewTravelStory
