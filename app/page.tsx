import { Navbar } from '@/components/navbar'
import { AIBarista } from '@/components/ai-barista'
import { ProductGrid } from '@/components/product-grid'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page intro */}
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-2xl md:text-3xl font-extrabold text-foreground text-balance">
              Temukan Kopi Sempurna{' '}
              <span className="text-accent">Bersama AI Barista</span>
            </h1>
            <p className="mt-2 text-muted-foreground text-sm md:text-base leading-relaxed">
              Tanya, eksplorasi, dan beli biji kopi premium – semuanya dalam satu percakapan.
            </p>
          </div>

          {/* Two-column layout */}
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Left: AI Barista Chatbot — 60% */}
            <div className="w-full lg:w-[60%]">
              <AIBarista />
            </div>

            {/* Right: Product Grid — 40% */}
            <div className="w-full lg:w-[40%]">
              <ProductGrid />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
