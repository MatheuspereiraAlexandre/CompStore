"use client"

import Link from "next/link"
import ProductCard from "./product-card"

const recommendedProducts = [
  {
    id: "1",
    name: "Uno arduino r3",
    price: 159.9,
    originalPrice: 299.9,
    rating: 4.8,
    reviews: 234,
    image: "/arduino-uno-r3.jpg",
    category: "electronics",
  },
]

export default function Recommendations() {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-foreground mb-6">Produtos Recomendados</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {recommendedProducts.map((product) => (
          <Link key={product.id} href={`/produto/${product.id}`}>
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
    </section>
  )
}
