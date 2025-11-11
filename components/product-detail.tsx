"use client"

import { useState } from "react"
import { ShoppingCart, Heart, Share2, Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"
import Link from "next/link"
import { useParams } from "next/navigation"

const mockProducts = [
  {
    id: "1",
    name: "Arduino uno R3",
    price: 149.9,
    originalPrice: 249.9,
    rating: 5.0,
    reviews: 200,
    image: "/arduino-uno-r3.jpg",
    images: [
      "/arduino-uno-r3w.jpg",
      "/arduino-uno-r3.jpg",
      "/arduino-uno-r3.jpg",
    ],
    description:
      "Fone Bluetooth de alta qualidade com cancelamento ativo de ruído. Bateria de até 30 horas de autonomia.",
    specs: {
      Conectividade: "Bluetooth 5.0",
      Peso: "250g",
      Cor: "Verde",
    },
    inStock: true,
    seller: "TechStore Premium",
  }
]

export default function ProductPage() {
  const params = useParams()
  const productId = params.id as string

  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const { addToCart } = useCart()

  const product = mockProducts.find((p) => p.id === productId)

  if (!product) {
    return (
      <div className="p-6 text-center text-muted-foreground">
        <h2 className="text-xl font-semibold mb-2">Produto não encontrado 😕</h2>
        <p>
          Verifique o link ou volte para a{" "}
          <Link href="/" className="text-primary underline">
            página inicial
          </Link>.
        </p>
      </div>
    )
  }

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  )

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
    })
    setQuantity(1)
    alert("Produto adicionado ao carrinho!")
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
      {/* Images */}
      <div className="lg:col-span-1">
        <div className="bg-muted rounded-lg overflow-hidden mb-4 h-96">
          <img
            src={product.images?.[selectedImage] || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex gap-2">
          {product.images?.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(idx)}
              className={`w-16 h-16 rounded border-2 overflow-hidden ${
                selectedImage === idx ? "border-accent" : "border-border"
              }`}
            >
              <img
                src={img || "/placeholder.svg"}
                alt=""
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="lg:col-span-2">
        <div className="mb-4">
          <span className="text-xs text-primary font-semibold">
            Por {product.seller}
          </span>
          <h1 className="text-3xl font-bold text-foreground mt-2">
            {product.name}
          </h1>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-6 pb-6 border-b border-border">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${
                  i < Math.floor(product.rating)
                    ? "fill-accent text-accent"
                    : "text-muted-foreground"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            {product.rating} ({product.reviews} avaliações)
          </span>
        </div>

        {/* Price */}
        <div className="mb-6 pb-6 border-b border-border">
          <p className="text-sm text-muted-foreground line-through mb-2">
            R$ {product.originalPrice.toFixed(2)}
          </p>
          <p className="text-4xl font-bold text-accent mb-2">
            R$ {product.price.toFixed(2)}
          </p>
          <p className="text-sm text-primary font-semibold">
            ✓ Economia de R${" "}
            {(product.originalPrice - product.price).toFixed(2)} ({discount}%)
          </p>
        </div>

        {/* Stock */}
        <div className="mb-6 pb-6 border-b border-border">
          <p
            className={
              product.inStock
                ? "text-green-600 font-semibold"
                : "text-red-600 font-semibold"
            }
          >
            {product.inStock ? "✓ Em Estoque" : "Fora de Estoque"}
          </p>
        </div>

        {/* Description */}
        <div className="mb-6 pb-6 border-b border-border">
          <h3 className="font-semibold text-foreground mb-2">Descrição</h3>
          <p className="text-muted-foreground">{product.description}</p>
        </div>

        {/* Specifications */}
        <div className="mb-6 pb-6 border-b border-border">
          <h3 className="font-semibold text-foreground mb-3">Especificações</h3>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key}>
                <p className="text-sm text-muted-foreground">{key}</p>
                <p className="font-semibold text-foreground">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center border border-border rounded-lg">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-2 hover:bg-muted transition"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="px-4 font-semibold">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-2 hover:bg-muted transition"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <Button
            onClick={handleAddToCart}
            className="flex-1 bg-primary text-primary-foreground hover:opacity-90 gap-2"
          >
            <ShoppingCart className="h-5 w-5" />
            Adicionar ao Carrinho
          </Button>

          <Link href="/checkout" className="flex-1">
            <Button className="w-full bg-secondary text-secondary-foreground hover:opacity-90">
              Comprar Agora
            </Button>
          </Link>

          <Button variant="outline" size="icon">
            <Heart className="h-5 w-5" />
          </Button>

          <Button variant="outline" size="icon">
            <Share2 className="h-5 w-5" />
          </Button>
        </div>

        <div className="mt-6 p-4 bg-muted rounded-lg">
          <p className="text-sm font-semibold text-foreground mb-2">
            Frete Grátis
          </p>
          <p className="text-sm text-muted-foreground">
            Entrega em 5-7 dias úteis
          </p>
        </div>
      </div>
    </div>
  )
}

function Star({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}
