import React, { useEffect, useState } from "react"
import Navbar from "../../components/Navbar"
import axiosInstance from "../../utils/axiosInstance"
import TravelStoryCard from "../../components/TravelStoryCard"
import { ToastContainer, toast } from "react-toastify"
import { Plus, Calendar, MapPin, Layers, Award, FileText, Compass } from "lucide-react"
import Modal from "react-modal"
import AddEditTravelStory from "../../components/AddEditTravelStory"
import ViewTravelStory from "./ViewTravelStory"
import EmptyCard from "../../components/EmptyCard"
import { DayPicker } from "react-day-picker"
import moment from "moment"
import FilterInfoTitle from "../../components/FilterInfoTitle"
import { getEmptyCardMessage } from "../../utils/helper"
import { useTheme } from "../../utils/ThemeContext"
import { motion, AnimatePresence } from "framer-motion"
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts"

const Home = () => {
  const [allStories, setAllStories] = useState([])
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState("")
  const [dateRange, setDateRange] = useState({ from: null, to: null })
  const { theme } = useTheme()

  // Modals state
  const [openAddEditModal, setOpenAddEditModal] = useState({
    isShown: false,
    type: "add",
    data: null,
  })

  const [openViewModal, setOpenViewModal] = useState({
    isShown: false,
    data: null,
  })

  // Get all travel stories
  const getAllTravelStories = async () => {
    try {
      const response = await axiosInstance.get("/travel-story/get-all")
      if (response.data && response.data.stories) {
        setAllStories(response.data.stories)
      }
    } catch (error) {
      console.log("Something went wrong. Please try again.")
    }
  }

  // Handle Edit Story
  const handleEdit = async (data) => {
    setOpenAddEditModal({ isShown: true, type: "edit", data: data })
  }

  const handleViewStory = (data) => {
    setOpenViewModal({ isShown: true, data })
  }

  const updateIsFavourite = async (storyData) => {
    const storyId = storyData._id
    try {
      const response = await axiosInstance.put(
        "/travel-story/update-is-favourite/" + storyId,
        {
          isFavorite: !storyData.isFavorite,
        }
      )
      if (response.data && response.data.story) {
        toast.success(storyData.isFavorite ? "Removed from favorites" : "Added to favorites")
        getAllTravelStories()
      }
    } catch (error) {
      console.log("Something went wrong. Please try again.")
    }
  }

  // Delete story
  const deleteTravelStory = async (data) => {
    const storyId = data._id
    try {
      const response = await axiosInstance.delete(
        "/travel-story/delete-story/" + storyId
      )
      if (response.data && !response.data.error) {
        toast.success("Story deleted successfully!")
        setOpenViewModal((prevState) => ({ ...prevState, isShown: false }))
        getAllTravelStories()
      }
    } catch (error) {
      console.log("Something went wrong. Please try again.")
    }
  }

  // Search story
  const onSearchStory = async (query) => {
    try {
      const response = await axiosInstance.get("/travel-story/search", {
        params: { query },
      })
      if (response.data && response.data.stories) {
        setFilterType("search")
        setAllStories(response.data.stories)
      }
    } catch (error) {
      console.log("Something went wrong. Please try again.")
    }
  }

  // Clear search
  const handleClearSearch = () => {
    setFilterType("")
    getAllTravelStories()
  }

  // Filter travel story by date range
  const filterStoriesByDate = async (day) => {
    try {
      const startDate = day.from ? moment(day.from).valueOf() : null
      const endDate = day.to ? moment(day.to).valueOf() : null

      if (startDate && endDate) {
        const response = await axiosInstance.get("/travel-story/filter", {
          params: { startDate, endDate },
        })
        if (response.data && response.data.stories) {
          setFilterType("date")
          setAllStories(response.data.stories)
        }
      }
    } catch (error) {
      console.log("Something went wrong. Please try again.")
    }
  }

  const handleDayClick = (day) => {
    setDateRange(day)
    filterStoriesByDate(day)
  }

  const resetFilter = () => {
    setDateRange({ from: null, to: null })
    setFilterType("")
    getAllTravelStories()
  }

  useEffect(() => {
    getAllTravelStories()
    return () => {}
  }, [])

  // --- Dynamic Dashboard Stats calculation (Simplified to exactly 4) ---
  const totalTrips = allStories.length
  const totalMemories = allStories.filter(s => s.story?.length > 150).length || totalTrips

  // Unique countries check
  const uniqueCountries = new Set()
  allStories.forEach(s => {
    s.visitedLocation?.forEach(loc => {
      if (loc) {
        const parts = loc.split(",")
        uniqueCountries.add(parts[parts.length - 1].trim().toLowerCase())
      }
    })
  })
  const countriesVisited = uniqueCountries.size

  // Favorite destination (latest favorited location)
  const favoriteStories = allStories.filter(s => s.isFavorite)
  const favoriteDestination = favoriteStories.length > 0
    ? favoriteStories[0].visitedLocation?.[0] || "None Logged"
    : allStories[0]?.visitedLocation?.[0] || "None Logged"

  // --- Dynamic Recharts Chart Data (Line & Bar only) ---
  const prepareChartData = () => {
    const monthlyActivity = {}
    const locationCounts = {}

    allStories.forEach(story => {
      const month = moment(story.visitedDate).format("MMM YY")
      monthlyActivity[month] = (monthlyActivity[month] || 0) + 1

      story.visitedLocation?.forEach(loc => {
        if (loc) {
          const cleanLoc = loc.trim()
          locationCounts[cleanLoc] = (locationCounts[cleanLoc] || 0) + 1
        }
      })
    })

    const lineData = Object.entries(monthlyActivity)
      .map(([month, count]) => ({
        name: month,
        Tales: count
      }))
      .sort((a, b) => moment(a.name, "MMM YY").diff(moment(b.name, "MMM YY")))

    const barData = Object.entries(locationCounts)
      .map(([loc, count]) => ({
        location: loc.split(",")[0].trim(), // only show the city name to avoid label overlapping
        count
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)

    return { lineData, barData }
  }

  const { lineData, barData } = prepareChartData()

  // Theme-aware colors for Recharts
  const isDark = theme === "dark"
  const chartColors = {
    stroke: isDark ? "#3B82F6" : "#2563EB",
    barColor: isDark ? "#F97316" : "#EA580C",
    text: isDark ? "#94A3B8" : "#64748B",
    grid: isDark ? "#334155" : "#E2E8F0",
    bg: isDark ? "#1E293B" : "#FFFFFF",
    border: isDark ? "#334155" : "#E2E8F0"
  }

  return (
    <div className="min-h-screen bg-transparent transition-colors duration-200 pb-16">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchNote={onSearchStory}
        handleClearSearch={handleClearSearch}
      />

      {/* Minimal Header */}
      <header className="max-w-6xl mx-auto px-6 pt-10 pb-6 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-1 rounded-md bg-brand-primary/10 dark:bg-brand-primary-dark/15 border border-brand-primary/20 dark:border-brand-primary-dark/20 text-brand-primary dark:text-brand-primary-dark shadow-sm">
              <Compass className="w-5.5 h-5.5 animate-[spin_20s_linear_infinite]" />
            </div>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
              Journal Notebook
            </h1>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1.5 font-medium">
            Record coordinates, snapshots, and thoughts of your travel diaries.
          </p>
        </div>

        <button
          onClick={() => setOpenAddEditModal({ isShown: true, type: "add", data: null })}
          className="btn-primary inline-flex items-center gap-1.5 w-auto py-2.5 px-4 rounded-lg shadow-sm text-xs font-semibold uppercase tracking-wider"
        >
          <Plus className="w-4 h-4" /> Create Entry
        </button>
      </header>

      {/* Main Content container with side-by-side layout */}
      <main className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* LEFT COLUMN: 2/3 width - Chronicles List */}
          <div className="w-full lg:w-2/3 space-y-6">
            
            {/* Filter Title Header & Calendar Picker controls */}
            <section className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-border/60 dark:border-brand-border-dark/60 pb-3">
              <div className="flex items-center gap-3">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Chronicles
                </h2>
                <FilterInfoTitle
                  filterType={filterType}
                  filterDate={dateRange}
                  onClear={resetFilter}
                />
              </div>

              <div className="relative group">
                <button className="btn-small text-xs flex items-center gap-1.5 cursor-pointer">
                  <Calendar className="w-3.5 h-3.5" /> Date Filter
                </button>
                
                {/* Popover DayPicker Calendar */}
                <div className="absolute right-0 mt-2 p-3 bg-white dark:bg-brand-surface-dark border border-brand-border dark:border-brand-border-dark rounded-xl shadow-lg z-30 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200">
                  <DayPicker
                    captionLayout="dropdown"
                    mode="range"
                    selected={dateRange}
                    onSelect={handleDayClick}
                    pagedNavigation
                  />
                </div>
              </div>
            </section>

            {/* Standard, Responsive Card Grid (2 columns on left side) */}
            <section>
              {allStories.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {allStories.map((item) => (
                    <TravelStoryCard
                      key={item._id}
                      id={item._id}
                      imageUrl={item.imageUrl}
                      title={item.title}
                      story={item.story}
                      date={item.visitedDate}
                      visitedLocation={item.visitedLocation}
                      isFavourite={item.isFavorite}
                      onClick={() => handleViewStory(item)}
                      onFavouriteClick={() => updateIsFavourite(item)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyCard
                  imgSrc=""
                  message={getEmptyCardMessage(filterType)}
                  setOpenAddEditModal={setOpenAddEditModal}
                />
              )}
            </section>
          </div>

          {/* RIGHT COLUMN: 1/3 width - Stats & Charts stacked */}
          <div className="w-full lg:w-1/3 space-y-6 lg:sticky lg:top-24">
            
            {/* Simple 4-Card Statistics Widget (arranged in 2x2 grid on right side) */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Total Trips", value: totalTrips, icon: Layers },
                { label: "Memories", value: totalMemories, icon: FileText },
                { label: "Countries", value: countriesVisited, icon: Award },
                { label: "Fav Spot", value: favoriteDestination, icon: MapPin },
              ].map((stat, i) => {
                const Icon = stat.icon
                return (
                  <div 
                    key={i} 
                    className="bg-white dark:bg-brand-surface-dark border border-brand-border/60 dark:border-brand-border-dark/60 p-4 rounded-xl shadow-xs flex flex-col justify-between h-[96px] transition-colors duration-150"
                  >
                    <div className="flex items-center justify-between text-slate-400 dark:text-slate-500">
                      <span className="text-[9px] font-bold uppercase tracking-wider truncate mr-1">
                        {stat.label}
                      </span>
                      <Icon className="w-3.5 h-3.5 stroke-[1.8] shrink-0" />
                    </div>
                    <span className="font-serif text-sm font-bold text-slate-800 dark:text-slate-100 truncate mt-1">
                      {stat.value}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Stacked Recharts Charts */}
            {allStories.length > 0 && (
              <div className="space-y-6">
                {/* Line chart: Activity */}
                <div className="bg-white dark:bg-brand-surface-dark border border-brand-border/60 dark:border-brand-border-dark/60 p-4.5 rounded-xl shadow-xs">
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                    Journeys Over Time
                  </h3>
                  <div className="w-full h-44">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={lineData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
                        <XAxis dataKey="name" stroke={chartColors.text} fontSize={9} tickLine={false} />
                        <YAxis stroke={chartColors.text} fontSize={9} tickLine={false} axisLine={false} allowDecimals={false} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: chartColors.bg,
                            borderColor: chartColors.border,
                            color: isDark ? "#F8FAFC" : "#1E293B",
                            fontSize: 10,
                            borderRadius: 6
                          }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="Tales" 
                          stroke={chartColors.stroke} 
                          strokeWidth={1.8}
                          activeDot={{ r: 5 }} 
                          dot={{ r: 2.5 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Bar chart: Top locations */}
                <div className="bg-white dark:bg-brand-surface-dark border border-brand-border/60 dark:border-brand-border-dark/60 p-4.5 rounded-xl shadow-xs">
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                    Top Visited Spots
                  </h3>
                  <div className="w-full h-44">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={barData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
                        <XAxis dataKey="location" stroke={chartColors.text} fontSize={9} tickLine={false} />
                        <YAxis stroke={chartColors.text} fontSize={9} tickLine={false} axisLine={false} allowDecimals={false} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: chartColors.bg,
                            borderColor: chartColors.border,
                            color: isDark ? "#F8FAFC" : "#1E293B",
                            fontSize: 10,
                            borderRadius: 6
                          }}
                        />
                        <Bar dataKey="count" fill={chartColors.barColor} radius={[3, 3, 0, 0]} maxBarSize={20} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>

      {/* Floating Entry CTA (Subtle and minimal) */}
      <button
        onClick={() => setOpenAddEditModal({ isShown: true, type: "add", data: null })}
        className="w-12 h-12 flex items-center justify-center rounded-full bg-brand-primary dark:bg-brand-primary-dark text-white hover:bg-brand-primary/95 dark:hover:bg-brand-primary-dark/95 shadow-md fixed right-6 bottom-6 transition-transform hover:scale-105 active:scale-[0.98] cursor-pointer z-40"
        title="Write new travel tale"
      >
        <Plus className="w-5 h-5 stroke-[2.5]" />
      </button>

      {/* Add & Edit Travel Story Modal */}
      <Modal
        isOpen={openAddEditModal.isShown}
        onRequestClose={() => setOpenAddEditModal({ isShown: false, type: "add", data: null })}
        style={{
          overlay: {
            backgroundColor: "rgba(15, 23, 42, 0.4)",
            backdropFilter: "blur(4px)",
            zIndex: 999,
          },
        }}
        appElement={document.getElementById("root")}
        className="w-[92vw] sm:w-[80vw] md:w-[50vw] lg:w-[40vw] max-h-[85vh] bg-white dark:bg-brand-surface-dark border border-brand-border dark:border-brand-border-dark rounded-2xl mx-auto mt-14 p-6 overflow-y-auto scrollbar z-50 shadow-xl outline-none"
      >
        <AddEditTravelStory
          storyInfo={openAddEditModal.data}
          type={openAddEditModal.type}
          onClose={() => setOpenAddEditModal({ isShown: false, type: "add", data: null })}
          getAllTravelStories={getAllTravelStories}
        />
      </Modal>

      {/* View travel story modal */}
      <Modal
        isOpen={openViewModal.isShown}
        onRequestClose={() => setOpenViewModal((prevState) => ({ ...prevState, isShown: false }))}
        style={{
          overlay: {
            backgroundColor: "rgba(15, 23, 42, 0.4)",
            backdropFilter: "blur(4px)",
            zIndex: 999,
          },
        }}
        appElement={document.getElementById("root")}
        className="w-[92vw] sm:w-[80vw] md:w-[50vw] lg:w-[40vw] max-h-[85vh] bg-white dark:bg-brand-surface-dark border border-brand-border dark:border-brand-border-dark rounded-2xl mx-auto mt-14 p-6 overflow-y-auto scrollbar z-50 shadow-xl outline-none"
      >
        <ViewTravelStory
          storyInfo={openViewModal.data || null}
          onClose={() => setOpenViewModal((prevState) => ({ ...prevState, isShown: false }))}
          onEditClick={() => {
            setOpenViewModal((prevState) => ({ ...prevState, isShown: false }))
            handleEdit(openViewModal.data || null)
          }}
          onDeleteClick={() => deleteTravelStory(openViewModal.data || null)}
        />
      </Modal>

      <ToastContainer position="bottom-right" theme={theme} />
    </div>
  )
}

export default Home
