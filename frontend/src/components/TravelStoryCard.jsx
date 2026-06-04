import React from "react"
import moment from "moment"
import { MapPin, Calendar, Heart } from "lucide-react"

const TravelStoryCard = ({
  imageUrl,
  title,
  story,
  date,
  visitedLocation,
  isFavourite,
  onClick,
  onFavouriteClick,
}) => {
  return (
    <div 
      onClick={onClick}
      className="journal-card group flex flex-col h-[380px] bg-white dark:bg-brand-surface-dark border border-brand-border/60 dark:border-brand-border-dark/60 rounded-xl overflow-hidden hover:shadow-md hover:border-brand-border dark:hover:border-brand-border-dark cursor-pointer transition-all duration-200"
    >
      {/* Cover image container with fixed aspect ratio */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-50 dark:bg-brand-bg-dark">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
          loading="lazy"
        />
        
        {/* Favorite Icon - Clean outline button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            onFavouriteClick()
          }}
          className="absolute top-3 right-3 p-1.5 rounded-full bg-white/80 dark:bg-slate-900/80 hover:bg-white dark:hover:bg-slate-900 text-slate-400 dark:text-slate-500 hover:text-rose-500 transition-colors duration-150 cursor-pointer shadow-sm"
          aria-label="Add to favorites"
        >
          <Heart
            className={`w-4 h-4 transition-transform duration-150 active:scale-125 ${
              isFavourite ? "fill-rose-500 text-rose-500" : ""
            }`}
          />
        </button>
      </div>

      {/* Card Info details - 8px spacing based padding */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          {/* Metadata timeline (Date & Locations) */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{date ? moment(date).format("DD MMM YYYY") : "-"}</span>
            </div>
            
            {visitedLocation && visitedLocation.length > 0 && (
              <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span className="truncate max-w-[130px]">
                  {visitedLocation.join(", ")}
                </span>
              </div>
            )}
          </div>

          {/* Heading - Playfair Display serif */}
          <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-brand-primary dark:group-hover:text-brand-primary-dark transition-colors duration-150 line-clamp-1 mb-2">
            {title}
          </h3>

          {/* Excerpt */}
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
            {story}
          </p>
        </div>
      </div>
    </div>
  )
}

export default TravelStoryCard
