import moment from "moment"
import React, { useState } from "react"
import { Calendar, X } from "lucide-react"
import { DayPicker } from "react-day-picker"

const DateSelector = ({ date, setDate }) => {
  const [openDatePicker, setOpenDatePicker] = useState(false)

  return (
    <div className="relative">
      <button
        type="button"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-primary bg-brand-primary/10 hover:bg-brand-primary/15 border border-brand-primary/20 dark:text-brand-primary-dark dark:bg-brand-primary-dark/10 dark:hover:bg-brand-primary-dark/15 dark:border-brand-primary-dark/20 px-3.5 py-2.5 rounded-lg cursor-pointer transition-colors duration-150"
        onClick={() => {
          setOpenDatePicker(true)
        }}
      >
        <Calendar className="w-4 h-4" />

        {date
          ? moment(date).format("Do MMM YYYY")
          : moment().format("Do MMM YYYY")}
      </button>

      {openDatePicker && (
        <div className="absolute top-12 left-0 z-40 p-4 bg-white dark:bg-brand-surface-dark border border-brand-border dark:border-brand-border-dark rounded-xl shadow-lg transition-all duration-150">
          <div className="flex items-center justify-between border-b border-brand-border/40 dark:border-brand-border-dark/40 pb-2 mb-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Select Date</span>
            <button
              type="button"
              className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              onClick={() => {
                setOpenDatePicker(false)
              }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <DayPicker
            captionLayout="dropdown"
            mode="single"
            selected={date}
            onSelect={(selectedDate) => {
              setDate(selectedDate)
              setOpenDatePicker(false)
            }}
            pagedNavigation
          />
        </div>
      )}
    </div>
  )
}

export default DateSelector
