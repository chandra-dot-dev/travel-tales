import React, { useEffect, useRef, useState } from "react"
import { Camera, Trash2 } from "lucide-react"

const ImageSelector = ({ image, setImage, handleDeleteImage }) => {
  const inputRef = useRef(null)
  const [previewUrl, setPreviewUrl] = useState(null)

  const handleImageChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      setImage(file)
    }
  }

  const onChooseFile = () => {
    inputRef.current.click()
  }

  const handleRemoveImage = (e) => {
    e.stopPropagation()
    setImage(null)
    handleDeleteImage()
  }

  useEffect(() => {
    if (typeof image === "string") {
      setPreviewUrl(image)
    } else if (image) {
      setPreviewUrl(URL.createObjectURL(image))
    } else {
      setPreviewUrl(null)
    }

    return () => {
      if (previewUrl && typeof previewUrl === "string" && !image) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [image])

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      {!image ? (
        <button
          type="button"
          className="w-full h-[200px] flex flex-col items-center justify-center gap-3 bg-brand-primary/5 dark:bg-brand-primary-dark/5 border-2 border-dashed border-brand-border dark:border-brand-border-dark rounded-xl hover:border-brand-primary dark:hover:border-brand-primary-dark transition-all duration-300 group cursor-pointer"
          onClick={onChooseFile}
        >
          <div className="w-12 h-12 flex items-center justify-center bg-brand-bg dark:bg-brand-bg-dark rounded-full border border-brand-border dark:border-brand-border-dark text-slate-400 group-hover:text-brand-primary dark:group-hover:text-brand-primary-dark transition-all duration-300">
            <Camera className="w-5 h-5" />
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
            Click to upload your travel cover image
          </p>
        </button>
      ) : (
        <div className="w-full relative overflow-hidden rounded-xl border border-brand-border/30 dark:border-brand-border-dark/30">
          <img
            src={previewUrl}
            alt="Selected"
            className="w-full h-[260px] object-cover"
          />

          <button
            type="button"
            className="absolute top-3.5 right-3.5 p-2 rounded-full backdrop-blur-md bg-black/40 border border-white/20 text-white hover:bg-rose-600 hover:text-white transition-all duration-200 cursor-pointer shadow-md"
            onClick={handleRemoveImage}
            title="Delete image"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  )
}

export default ImageSelector
