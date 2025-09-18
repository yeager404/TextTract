"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { apiClient, type ProcessImagesResponse } from "@/lib/api-client"

interface UploadedFile {
  file: File
  preview: string
  id: string
}

export function ImageUpload() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [isDragOver, setIsDragOver] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [results, setResults] = useState<ProcessImagesResponse | null>(null)
  const { toast } = useToast()

  const validateFile = (file: File): boolean => {
    // Check file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: `${file.name} exceeds 10MB limit`,
        variant: "destructive",
      })
      return false
    }

    // Check file type
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/heic", "application/pdf"]
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: `${file.name} is not a supported format`,
        variant: "destructive",
      })
      return false
    }

    return true
  }

  const handleFiles = useCallback(
    (files: FileList) => {
      const fileArray = Array.from(files)

      // Check if adding these files would exceed the 5-file limit
      if (uploadedFiles.length + fileArray.length > 5) {
        toast({
          title: "Too many files",
          description: "You can upload a maximum of 5 images at once",
          variant: "destructive",
        })
        return
      }

      const validFiles: UploadedFile[] = []

      fileArray.forEach((file) => {
        if (validateFile(file)) {
          const preview = URL.createObjectURL(file)
          validFiles.push({
            file,
            preview,
            id: Math.random().toString(36).substr(2, 9),
          })
        }
      })

      setUploadedFiles((prev) => [...prev, ...validFiles])
    },
    [uploadedFiles.length, toast],
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragOver(false)

      const files = e.dataTransfer.files
      if (files.length > 0) {
        handleFiles(files)
      }
    },
    [handleFiles],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      handleFiles(files)
    }
  }

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => {
      const updated = prev.filter((file) => file.id !== id)
      // Clean up object URLs
      const fileToRemove = prev.find((file) => file.id === id)
      if (fileToRemove) {
        URL.revokeObjectURL(fileToRemove.preview)
      }
      return updated
    })
  }

  const processImages = async () => {
    if (uploadedFiles.length === 0) {
      toast({
        title: "No images selected",
        description: "Please upload at least one image to process",
        variant: "destructive",
      })
      return
    }

    setIsProcessing(true)
    setResults(null)

    try {
      const files = uploadedFiles.map((uf) => uf.file)
      const response = await apiClient.processImages(files)

      setResults(response)

      toast({
        title: "Success!",
        description: response.message,
      })

      // Clear uploaded files after successful processing
      uploadedFiles.forEach((file) => URL.revokeObjectURL(file.preview))
      setUploadedFiles([])
    } catch (error) {
      console.error("Processing error:", error)
      toast({
        title: "Processing failed",
        description:
          error instanceof Error ? error.message : "There was an error processing your images. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card
        className={`p-8 border-2 border-dashed transition-colors ${
          isDragOver ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
        }`}
      >
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className="text-center space-y-4"
        >
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Upload your images</h3>
            <p className="text-muted-foreground mb-4">Drag and drop your files here, or click to browse</p>
            <p className="text-sm text-muted-foreground">
              Maximum 5 images • Up to 10MB each • JPG, PNG, PDF, WEBP, HEIC
            </p>
          </div>

          <div>
            <input
              type="file"
              multiple
              accept="image/*,.pdf"
              onChange={handleFileInput}
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload">
              <Button variant="outline" className="cursor-pointer bg-transparent" asChild>
                <span>Choose Files</span>
              </Button>
            </label>
          </div>
        </div>
      </Card>

      {/* Uploaded Files Preview */}
      {uploadedFiles.length > 0 && (
        <Card className="p-6">
          <h4 className="font-semibold mb-4">Uploaded Files ({uploadedFiles.length}/5)</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {uploadedFiles.map((uploadedFile) => (
              <div key={uploadedFile.id} className="relative group">
                <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                  {uploadedFile.file.type === "application/pdf" ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <svg
                        className="w-12 h-12 text-muted-foreground"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                  ) : (
                    <img
                      src={uploadedFile.preview || "/placeholder.svg"}
                      alt={uploadedFile.file.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <button
                  onClick={() => removeFile(uploadedFile.id)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <p className="text-xs text-muted-foreground mt-2 truncate">{uploadedFile.file.name}</p>
                <p className="text-xs text-muted-foreground">{(uploadedFile.file.size / 1024 / 1024).toFixed(1)} MB</p>
              </div>
            ))}
          </div>

          <Button onClick={processImages} disabled={isProcessing} className="w-full" size="lg">
            {isProcessing ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Processing Images...
              </>
            ) : (
              "Process Images"
            )}
          </Button>
        </Card>
      )}

      {results && (
        <Card className="p-6">
          <h4 className="font-semibold mb-4">Processing Results</h4>
          <div className="space-y-4">
            {results.results.map((result, index) => (
              <div key={index} className="border border-border rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <h5 className="font-medium">{result.filename}</h5>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                    {(result.confidence * 100).toFixed(1)}% confidence
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h6 className="text-sm font-medium mb-2">Extracted Text</h6>
                    <p className="text-sm text-muted-foreground bg-muted p-3 rounded max-h-32 overflow-y-auto">
                      {result.extractedText}
                    </p>
                  </div>

                  <div>
                    <h6 className="text-sm font-medium mb-2">Structured Data</h6>
                    <pre className="text-xs bg-muted p-3 rounded max-h-32 overflow-y-auto">
                      {JSON.stringify(result.structuredData, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            className="w-full mt-4 bg-transparent"
            onClick={() => {
              const dataStr = JSON.stringify(results, null, 2)
              const dataBlob = new Blob([dataStr], { type: "application/json" })
              const url = URL.createObjectURL(dataBlob)
              const link = document.createElement("a")
              link.href = url
              link.download = `texttract-results-${new Date().toISOString().split("T")[0]}.json`
              link.click()
              URL.revokeObjectURL(url)
            }}
          >
            Download Results as JSON
          </Button>
        </Card>
      )}
    </div>
  )
}
