import moment from "moment"
import React from "react"
import { X } from "lucide-react"

const FilterInfoTitle = ({ filterType, filterDate, onClear }) => {
  const DateRangeChip = ({ date }) => {
    const startDate = date?.from
      ? moment(date?.from).format("Do MMM YYYY")
      : "N/A"

    const endDate = date?.to ? moment(date?.to).format("Do MMM YYYY") : "N/A"

    return (
      <div className="inline-flex items-center gap-2 bg-beige text-ocean dark:bg-slate-gray/30 dark:text-white-soft px-3 py-1.5 rounded-full border border-soft-stone/30 dark:border-slate-gray/30 text-xs font-semibold">
        <span>
          {startDate} - {endDate}
        </span>

        <button onClick={onClear} className="p-0.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors cursor-pointer" aria-label="Clear filter">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    )
  }

  return (
    filterType && (
      <div className="flex items-center gap-3">
        {filterType === "search" ? (
          <div className="inline-flex items-center gap-2 bg-beige text-ocean dark:bg-slate-gray/30 dark:text-white-soft px-3 py-1.5 rounded-full border border-soft-stone/30 dark:border-slate-gray/30 text-xs font-semibold">
            <span>Search Results Active</span>
            <button onClick={onClear} className="p-0.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors cursor-pointer" aria-label="Clear search">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase font-bold tracking-widest text-slate-400">Filtering:</span>
            <DateRangeChip date={filterDate} />
          </div>
        )}
      </div>
    )
  )
}

export default FilterInfoTitle
