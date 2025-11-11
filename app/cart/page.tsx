"use client"

import { useCart } from "@/context/cart-context"
import Header from "@/components/header"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Trash2, Minus, Plus } from "lucide-react"
import { useRouter } from "next/navigation"

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart()
  const router = useRouter()

  const handleCheckout = () => {
    if (items.length === 0) {
      alert("Seu carrinho está vazio!")
      return
    }
    router.push("/checkout")
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header onSearch={() => {}} />
      <main className="flex-1 max-w-6xl mx-auto w-full p-6">
        <h1 className="text-3xl font-bold mb-8 text-foreground">Meu Carrinho</h1>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-6">Seu carrinho está vazio</p>
            <Link href="/">
              <Button>Continuar Comprando</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Products */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-lg border border-border overflow-hidden">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-4 border-b border-border last:border-b-0">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">R$ {item.price.toFixed(2)}</p>
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-muted transition"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="px-4 font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-muted transition"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Subtotal */}
                    <div className="w-24 text-right">
                      <p className="font-semibold text-foreground">R$ {(item.price * item.quantity).toFixed(2)}</p>
                    </div>

                    {/* Remove */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:bg-red-100 hover:text-red-600"
                    >
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="bg-card rounded-lg border border-border p-6 h-fit">
              <h2 className="text-xl font-bold mb-4 text-foreground">Resumo do Pedido</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="font-semibold text-foreground">R$ {totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Frete:</span>
                  <span className="font-semibold text-green-600">Grátis</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between">
                  <span className="font-bold text-foreground">Total:</span>
                  <span className="font-bold text-accent text-lg">R$ {totalPrice.toFixed(2)}</span>
                </div>
              </div>
              <Button onClick={handleCheckout} className="w-full bg-primary text-primary-foreground mb-2">
                Prosseguir para Checkout
              </Button>
              <Link href="/">
                <Button variant="outline" className="w-full bg-transparent">
                  Continuar Comprando
                </Button>
              </Link>
              <button
                onClick={() => clearCart()}
                className="w-full mt-2 text-sm text-muted-foreground hover:text-foreground"
              >
                Limpar Carrinho
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
