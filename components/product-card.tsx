"use client"

import { Star } from "lucide-react"

interface Product {
  id: string
  name: string
  price: number
  originalPrice: number
  rating: number
  reviews: number
  image: string
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  return (
    <div className="bg-card rounded-lg overflow-hidden hover:shadow-lg transition-shadow border border-border cursor-pointer group">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-muted h-48">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
        {discount > 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
            -{discount}%
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-sm line-clamp-2 text-foreground mb-2">{product.name}</h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-muted-foreground"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-accent">R$ {product.price.toFixed(2)}</span>
            <span className="text-sm text-muted-foreground line-through">R$ {product.originalPrice.toFixed(2)}</span>
          </div>
        </div>

        {/* Shipping */}
        <p className="text-xs text-primary font-semibold">Frete grátis</p>
      </div>
    </div>
  )
}
