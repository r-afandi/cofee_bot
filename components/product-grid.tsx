'use client'

import Image from 'next/image'
import { ShoppingCart, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { Sparkles, Grid3x3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { cn } from '@/lib/utils'

import { products } from '@/lib/products'

const PREVIEW_COUNT = 4
const ITEMS_PER_PAGE = 6

export function ProductGrid() {
  const [addedItems, setAddedItems] = useState<Set<string>>(new Set())
  const [viewMode, setViewMode] = useState<'preview' | 'all'>('preview')
  const [currentPage, setCurrentPage] = useState(1)

  const handleAdd = (id: string) => {
    setAddedItems((prev) => new Set(prev).add(id))
    setTimeout(() => {
      setAddedItems((prev) => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }, 1500)
  }

  // Determine which products to show
  const displayedProducts = viewMode === 'preview'
    ? products.slice(0, PREVIEW_COUNT)
    : products.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE)

  return (
    <section aria-labelledby="recommendations-heading">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-5">
        {viewMode === 'preview' ? (
          <Sparkles className="w-5 h-5 text-accent" />
        ) : (
          <Grid3x3 className="w-5 h-5 text-primary" />
        )}
        <h2 id="recommendations-heading" className="font-bold text-lg text-foreground">
          {viewMode === 'preview' ? 'Rekomendasi Hari Ini' : 'Katalog Produk'}
        </h2>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-4">
        {displayedProducts.map((product) => (
          <article
            key={product.id}
            className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          >
            {/* Product Image */}
            <div className="relative w-full aspect-square">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 200px"
              />
              {!product.available && (
                <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] flex items-center justify-center">
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    Habis
                  </span>
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="p-3 flex flex-col h-[180px]">
              <p className="text-[11px] text-muted-foreground mb-0.5 truncate">{product.origin}</p>
              <h3 className="font-semibold text-sm text-foreground leading-snug mb-2 line-clamp-2">{product.title}</h3>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-2">
                {product.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag.label}
                    className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', tag.color)}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-auto">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="text-xs font-medium text-foreground/70">{product.rating}</span>
              </div>

              {/* Price + Add Button */}
              <div className="flex items-center justify-between mt-2">
                <p className="font-bold text-sm text-primary">{product.price}</p>
                <Button
                  size="icon"
                  className={cn(
                    'w-8 h-8 rounded-xl transition-colors shrink-0',
                    addedItems.has(product.id)
                      ? 'bg-green-500 hover:bg-green-500'
                      : 'bg-primary hover:bg-primary/90',
                    'text-primary-foreground',
                  )}
                  onClick={() => handleAdd(product.id)}
                  disabled={!product.available}
                  aria-label={`Tambah ${product.title} ke keranjang`}
                >
                  {addedItems.has(product.id) ? (
                    <span className="text-xs font-bold">✓</span>
                  ) : (
                    <ShoppingCart className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Footer Controls */}
      {viewMode === 'preview' ? (
        <div className="mt-5 text-center">
          <Button 
            variant="outline" 
            onClick={() => setViewMode('all')}
            className="w-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Lihat Semua Produk
          </Button>
        </div>
      ) : (
        <div className="mt-6 flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Sebelumnya</span>
          </Button>
          
          <span className="text-xs font-medium text-muted-foreground">
            Hal {currentPage} dari {totalPages}
          </span>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="flex items-center gap-1"
          >
            <span className="hidden sm:inline">Selanjutnya</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </section>
  )
}
