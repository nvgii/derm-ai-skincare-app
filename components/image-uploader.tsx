"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ImageUploaderProps = {
  onImageSelect: (file: File, dataUrl: string) => void
  selectedImage: string | null
  onClear: () => void
}

export function ImageUploader({ onImageSelect, selectedImage, onClear }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Bitte wähle eine Bilddatei aus.")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string
      onImageSelect(file, dataUrl)
    }
    reader.readAsDataURL(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  return (
    <div className="space-y-4">
      {!selectedImage ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all hover:border-primary hover:bg-muted/50",
            isDragging ? "border-primary bg-muted/50 scale-105" : "border-border",
          )}
        >
          <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-sm font-medium mb-2">Ziehe ein Foto hierher oder klicke zum Auswählen</p>
          <p className="text-xs text-muted-foreground">JPG, PNG oder WEBP (max. 10MB)</p>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileInput} className="hidden" />
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden">
          <img
            src={selectedImage || "/placeholder.svg"}
            alt="Hochgeladenes Bild"
            className="w-full h-auto max-h-96 object-cover"
          />
          <Button onClick={onClear} variant="destructive" size="icon" className="absolute top-4 right-4 rounded-full">
            <X className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  )
}
