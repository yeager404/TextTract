import { ScannerAnimation } from "./scanner-animation"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 bg-gradient-to-br from-background via-accent/20 to-secondary/30">
      <div className="text-center space-y-8 max-w-4xl mx-auto">
        {/* Hero Title with Scanner Animation */}
        <div className="mb-8">
          <ScannerAnimation />
        </div>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {
            "Transform your documents into structured data with AI-powered OCR technology. Upload receipts, invoices, forms, and more."
          }
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 mb-12">
          <div className="bg-card/50 backdrop-blur-sm p-6 rounded-xl border border-border/50">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-lg mb-2">Smart OCR</h3>
            <p className="text-muted-foreground text-sm">
              Advanced text recognition with high accuracy for all document types
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur-sm p-6 rounded-xl border border-border/50">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-lg mb-2">Structured Data</h3>
            <p className="text-muted-foreground text-sm">
              Convert unstructured text into organized JSON format automatically
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur-sm p-6 rounded-xl border border-border/50">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-semibold text-lg mb-2">Lightning Fast</h3>
            <p className="text-muted-foreground text-sm">
              Process multiple images quickly with our optimized AI pipeline
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/upload">
            <Button
              size="lg"
              className="px-8 py-6 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Upload Images
            </Button>
          </Link>
          <Button variant="outline" size="lg" className="px-8 py-6 text-lg bg-transparent">
            Learn More
          </Button>
        </div>

        {/* Supported formats */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-4">Supports all major image formats</p>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            <span className="bg-muted px-3 py-1 rounded-full">JPG</span>
            <span className="bg-muted px-3 py-1 rounded-full">PNG</span>
            <span className="bg-muted px-3 py-1 rounded-full">PDF</span>
            <span className="bg-muted px-3 py-1 rounded-full">WEBP</span>
            <span className="bg-muted px-3 py-1 rounded-full">HEIC</span>
          </div>
        </div>
      </div>
    </section>
  )
}
