// API client utilities for TextTract

export interface ProcessImageResult {
  filename: string
  fileSize: number
  fileType: string
  extractedText: string
  structuredData: {
    documentType: string
    fields: Record<string, any>
    confidence: number
  }
  processingTime: number
}

export interface ProcessImagesResponse {
  success: boolean
  message: string
  results: ProcessImageResult[]
  totalFiles: number
  timestamp: string
}

export class TextTractAPI {
  private baseUrl: string

  constructor(baseUrl = "") {
    this.baseUrl = baseUrl
  }

  async processImages(files: File[]): Promise<ProcessImagesResponse> {
    const formData = new FormData()

    files.forEach((file, index) => {
      formData.append("image", file)
    })

    const response = await fetch(`${this.baseUrl}/api/process-images`, {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
    }

    return response.json()
  }

  async healthCheck(): Promise<{ status: string; service: string; timestamp: string }> {
    const response = await fetch(`${this.baseUrl}/api/process-images`, {
      method: "GET",
    })

    if (!response.ok) {
      throw new Error(`Health check failed: ${response.status}`)
    }

    return response.json()
  }
}

// Default API client instance
export const apiClient = new TextTractAPI()
