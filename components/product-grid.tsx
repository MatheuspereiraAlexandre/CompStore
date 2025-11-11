"use client"

import Link from "next/link"
import ProductCard from "./product-card"

interface ProductGridProps {
  searchQuery: string
  selectedCategory: string
  priceRange: [number, number]
}

const mockProducts = [
  {
    id: "1",
    name: "Arduino Uno R3",
    price: 149.9,
    originalPrice: 249.9,
    rating: 4.8,
    reviews: 312,
    image: "/arduino-uno-r3.jpg",
    category: "microcontrollers",
  },
  {
    id: "2",
    name: "Raspberry Pi 5",
    price: 599.9,
    originalPrice: 899.9,
    rating: 4.9,
    reviews: 428,
    image: "/raspberry-pi-5.jpg",
    category: "boards",
  },
  {
    id: "3",
    name: "Sensor Ultrassônico HC-SR04",
    price: 35.9,
    originalPrice: 59.9,
    rating: 4.6,
    reviews: 185,
    image: "/sensor-ultrass-nico-hc-sr04.jpg",
    category: "sensors",
  },
  {
    id: "4",
    name: "Módulo WiFi ESP32",
    price: 89.9,
    originalPrice: 149.9,
    rating: 4.7,
    reviews: 267,
    image: "/m-dulo-wifi-esp32.jpg",
    category: "modules",
  },
  {
    id: "5",
    name: "Display LCD 16x2",
    price: 45.9,
    originalPrice: 79.9,
    rating: 4.4,
    reviews: 142,
    image: "/display-lcd-16x2.jpg",
    category: "components",
  },
  {
    id: "6",
    name: "Sensor de Temperatura DHT22",
    price: 55.9,
    originalPrice: 99.9,
    rating: 4.7,
    reviews: 198,
    image: "/sensor-de-temperatura-dht22.jpg",
    category: "sensors",
  },
  {
    id: "7",
    name: "Micro Servo Motor 9g",
    price: 29.9,
    originalPrice: 49.9,
    rating: 4.5,
    reviews: 221,
    image: "/micro-servo-motor-9g.jpg",
    category: "components",
  },
  {
    id: "8",
    name: "Kit Iniciante Arduino",
    price: 299.9,
    originalPrice: 499.9,
    rating: 4.8,
    reviews: 356,
    image: "/kit-iniciante-arduino.jpg",
    category: "kits",
  },
  {
    id: "9",
    name: "STM32 Nucleo-F446RE",
    price: 189.9,
    originalPrice: 329.9,
    rating: 4.6,
    reviews: 134,
    image: "/stm32-nucleo-f446re.jpg",
    category: "boards",
  },
  {
    id: "10",
    name: "Sensor Infravermelha IR",
    price: 39.9,
    originalPrice: 69.9,
    rating: 4.5,
    reviews: 167,
    image: "/sensor-infravermelha-ir.jpg",
    category: "sensors",
  },
  {
    id: "11",
    name: "Módulo Relé 4 Canais",
    price: 75.9,
    originalPrice: 129.9,
    rating: 4.6,
    reviews: 203,
    image: "/m-dulo-rel--4-canais.jpg",
    category: "modules",
  },
  {
    id: "12",
    name: "Kit Completo IoT com Sensores",
    price: 549.9,
    originalPrice: 899.9,
    rating: 4.9,
    reviews: 412,
    image: "/kit-completo-iot-com-sensores.jpg",
    category: "kits",
  },
]

export default function ProductGrid({ searchQuery, selectedCategory, priceRange }: ProductGridProps) {
  let filteredProducts = mockProducts

  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter((p) => p.category === selectedCategory)
  }

  if (searchQuery) {
    filteredProducts = filteredProducts.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  }

  filteredProducts = filteredProducts.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-balance">
        {selectedCategory === "all" ? "Todos os Produtos" : "Produtos Selecionados"} ({filteredProducts.length})
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredProducts.map((product) => (
          <Link key={product.id} href={`/produto/${product.id}`}>
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">Nenhum produto encontrado</p>
        </div>
      )}
    </div>
  )
}
