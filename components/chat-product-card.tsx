import Image from 'next/image'
import { ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ChatProductCardProps {
  image: string
  title: string
  price: string
  roastLevel: string
  roastColor: string
}

export function ChatProductCard({ image, title, price, roastLevel, roastColor }: ChatProductCardProps) {
  return (
    <div className="mt-3 border border-border rounded-xl overflow-hidden bg-card shadow-sm max-w-[280px]">
      <div className="relative w-full h-32">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="280px"
        />
      </div>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h4 className="text-sm font-semibold text-foreground leading-snug">{title}</h4>
          <span className={`shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${roastColor}`}>
            {roastLevel}
          </span>
        </div>
        <p className="text-primary font-bold text-sm mb-3">{price}</p>
        <Button className="w-full h-8 text-xs bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5">
          <ShoppingCart className="w-3.5 h-3.5" />
          Tambah ke Keranjang
        </Button>
      </div>
    </div>
  )
}
