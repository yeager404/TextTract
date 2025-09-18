import { ImageUpload } from "@/components/image-upload"

export default function UploadPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-accent/10 to-secondary/20">
      <div className="pt-24 container mx-auto px-4 py-8">
        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Upload Your Documents</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {
                "Upload up to 5 images of receipts, invoices, forms, or any document. Our AI will extract and structure the text data for you."
              }
            </p>
          </div>

          <ImageUpload />

          {/* How it works */}
          <div className="mt-12 bg-card/50 backdrop-blur-sm rounded-xl p-8 border border-border/50">
            <h3 className="text-xl font-semibold mb-6 text-center">How it works</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold">1</span>
                </div>
                <h4 className="font-semibold mb-2">Upload</h4>
                <p className="text-sm text-muted-foreground">Select and upload your document images</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold">2</span>
                </div>
                <h4 className="font-semibold mb-2">Process</h4>
                <p className="text-sm text-muted-foreground">AI extracts and structures the text data</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold">3</span>
                </div>
                <h4 className="font-semibold mb-2">Download</h4>
                <p className="text-sm text-muted-foreground">Get structured JSON data ready to use</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
