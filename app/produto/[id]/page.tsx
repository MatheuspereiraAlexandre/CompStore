"use client"

import Header from "@/components/header"
import Recommendations from "@/components/recommendations"
import ProductDetail from "@/components/product-detail"

export default function ProductPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header onSearch={() => {}} />
      <main className="flex-1 p-6">
        <ProductDetail />
        <Recommendations />
      </main>
    </div>
  )
}
