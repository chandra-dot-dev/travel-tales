import React, { useState } from "react"
import { Plus, X, RotateCw } from "lucide-react"
import DateSelector from "./DateSelector"
import ImageSelector from "./ImageSelector"
import TagInput from "./TagInput"
import axiosInstance from "../utils/axiosInstance"
import moment from "moment"
import { toast } from "react-toastify"
import uploadImage from "../utils/uploadImage"

const AddEditTravelStory = ({
  storyInfo,
  type,
  onClose,
  getAllTravelStories,
}) => {
  const [visitedDate, setVisitedDate] = useState(storyInfo?.visitedDate || null)
  const [title, setTitle] = useState(storyInfo?.title || "")
  const [storyImg, setStoryImg] = useState(storyInfo?.imageUrl || null)
  const [story, setStory] = useState(storyInfo?.story || "")
  const [visitedLocation, setVisitedLocation] = useState(
    storyInfo?.visitedLocation || []
  )

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const addNewTravelStory = async () => {
    setLoading(true)
    try {
      let imageUrl = ""
      if (storyImg) {
        const imgUploadRes = await uploadImage(storyImg)
        imageUrl = imgUploadRes.imageUrl || ""
      }

      const response = await axiosInstance.post("/travel-story/add", {
        title,
        story,
        imageUrl: imageUrl || "",
        visitedLocation,
        visitedDate: visitedDate
          ? moment(visitedDate).valueOf()
          : moment().valueOf(),
      })

      if (response.data && response.data.story) {
        toast.success("Story added successfully!")
        getAllTravelStories()
        onClose()
      }
    } catch (error) {
      console.log(error)
      setError("Failed to create story. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const updateTravelStory = async () => {
    setLoading(true)
    const storyId = storyInfo._id

    try {
      let imageUrl = ""
      let postData = {
        title,
        story,
        imageUrl: storyInfo.imageUrl || "",
        visitedLocation,
        visitedDate: visitedDate
          ? moment(visitedDate).valueOf()
          : moment().valueOf(),
      }

      if (typeof storyImg === "object" && storyImg !== null) {
        const imageUploadRes = await uploadImage(storyImg)
        imageUrl = imageUploadRes.imageUrl || ""
        postData = {
          ...postData,
          imageUrl: imageUrl,
        }
      }

      const response = await axiosInstance.post(
        "/travel-story/edit-story/" + storyId,
        postData
      )

      if (response.data && response.data.story) {
        toast.success("Story updated successfully!")
        getAllTravelStories()
        onClose()
      }
    } catch (error) {
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        setError(error.response.data.message)
      } else {
        setError("Something went wrong! Please try again.")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleAddOrUpdateClick = () => {
    if (!title.trim()) {
      setError("Please enter the title")
      return
    }

    if (!story.trim()) {
      setError("Please enter the story")
      return
    }

    setError("")

    if (type === "edit") {
      updateTravelStory()
    } else {
      addNewTravelStory()
    }
  }

  const handleDeleteStoryImage = async () => {
    try {
      const deleteImageResponse = await axiosInstance.delete(
        "/travel-story/delete-image",
        {
          params: {
            imageUrl: storyInfo.imageUrl,
          },
        }
      )

      if (deleteImageResponse.data) {
        const storyId = storyInfo._id
        const postData = {
          title,
          story,
          visitedLocation,
          visitedDate: moment().valueOf(),
          imageUrl: "",
        }

        const response = await axiosInstance.post(
          "/travel-story/edit-story/" + storyId,
          postData
        )

        if (response.data) {
          toast.success("Story image deleted successfully")
          setStoryImg(null)
          getAllTravelStories()
        }
      }
    } catch (err) {
      console.log(err)
      toast.error("Failed to delete story image")
    }
  }

  return (
    <div className="relative bg-white dark:bg-brand-surface-dark transition-colors duration-150">
      
      {/* Memoir Header Control */}
      <div className="flex items-center justify-between border-b border-brand-border dark:border-brand-border-dark pb-4.5 mb-5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {type === "add" ? "Write New Journey" : "Edit Memoir"}
        </span>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleAddOrUpdateClick}
            disabled={loading}
            className="flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase bg-brand-primary hover:bg-brand-primary/95 text-white dark:bg-brand-primary-dark dark:hover:bg-brand-primary-dark/95 px-3 py-2 rounded-lg cursor-pointer transition-all duration-150 disabled:opacity-50"
          >
            {loading ? (
              <RotateCw className="w-3.5 h-3.5 animate-spin" />
            ) : type === "add" ? (
              <>Save Entry</>
            ) : (
              <>Update Entry</>
            )}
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

      {error && (
        <div className="text-xs font-semibold text-rose-500 bg-rose-500/10 p-2.5 rounded-lg border border-rose-500/20 mb-4">
          {error}
        </div>
      )}

      {/* Inputs body */}
      <div className="space-y-4">
        <div>
          <label className="input-label">Title</label>
          <input
            type="text"
            className="input-box"
            placeholder="Journeys name..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="input-label">Travel Date</label>
            <DateSelector date={visitedDate} setDate={setVisitedDate} />
          </div>
          <div>
            <label className="input-label">Visited Locations</label>
            <TagInput tags={visitedLocation} setTags={setVisitedLocation} />
          </div>
        </div>

        <div>
          <label className="input-label">Cover Photo</label>
          <ImageSelector
            image={storyImg}
            setImage={setStoryImg}
            handleDeleteImage={handleDeleteStoryImage}
          />
        </div>

        <div>
          <label className="input-label">Story Narrative</label>
          <textarea
            className="input-box min-h-[140px] resize-none leading-relaxed"
            placeholder="Begin cataloging your experiences..."
            rows={5}
            value={story}
            onChange={(e) => setStory(e.target.value)}
          />
        </div>
      </div>
    </div>
  )
}

export default AddEditTravelStory
