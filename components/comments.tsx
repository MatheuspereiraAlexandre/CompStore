"use client"

import { Star, ThumbsUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface Comment {
  id: string
  author: string
  rating: number
  title: string
  text: string
  date: string
  helpful: number
  avatar: string
}

const mockComments: Comment[] = [
  {
    id: "1",
    author: "João Silva",
    rating: 5,
    title: "Excelente produto!",
    text: "Fone de excelente qualidade. O som é cristalino e o cancelamento de ruído é muito eficaz. Superou minhas expectativas!",
    date: "10/11/2024",
    helpful: 145,
    avatar: "/usuario1.jpg",
  },
  {
    id: "2",
    author: "Maria Santos",
    rating: 4,
    title: "Muito bom, bateria excelente",
    text: "Adorei a bateria que dura muito. Único ponto negativo é um pequeno desconforto após uso prolongado.",
    date: "08/11/2024",
    helpful: 89,
    avatar: "/usuario2.jpg",
  },
  {
    id: "3",
    author: "Pedro Costa",
    rating: 4,
    title: "Ótimo custo-benefício",
    text: "Considerando o preço, é um excelente fone. Qualidade de áudio muito boa para a faixa de preço.",
    date: "05/11/2024",
    helpful: 67,
    avatar: "/usuario3.jpg",
  },
]

export default function Comments() {
  const [comments, setComments] = useState(mockComments)

  const renderStars = (rating: number) => (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < rating ? "fill-accent text-accent" : "text-muted-foreground"}`} />
      ))}
    </div>
  )

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-foreground mb-6">Avaliações dos Clientes</h2>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 p-6 bg-card rounded-lg border border-border">
        <div className="text-center">
          <p className="text-3xl font-bold text-accent mb-2">4.5</p>
          <div className="flex justify-center gap-1 mb-2">{renderStars(4)}</div>
          <p className="text-sm text-muted-foreground">301 avaliações</p>
        </div>

        <div className="md:col-span-3">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center gap-2 mb-2">
              <span className="text-sm w-12">{rating} ⭐</span>
              <div className="flex-1 h-2 bg-muted rounded">
                <div className="h-full bg-accent rounded" style={{ width: `${Math.random() * 100}%` }} />
              </div>
              <span className="text-sm text-muted-foreground w-8">{Math.floor(Math.random() * 150)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="p-4 bg-card rounded-lg border border-border">
            <div className="flex items-start gap-4">
              <img src={comment.avatar || "/placeholder.svg"} alt={comment.author} className="w-10 h-10 rounded-full" />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold text-foreground">{comment.author}</p>
                    <p className="text-xs text-muted-foreground">{comment.date}</p>
                  </div>
                  <div>{renderStars(comment.rating)}</div>
                </div>

                <h4 className="font-semibold text-foreground mb-2">{comment.title}</h4>
                <p className="text-muted-foreground mb-3">{comment.text}</p>

                <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-accent">
                  <ThumbsUp className="h-4 w-4" />
                  Útil ({comment.helpful})
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-6">
        <Button variant="outline" className="gap-2 bg-transparent">
          Ver todas as avaliações
        </Button>
      </div>
    </section>
  )
}
