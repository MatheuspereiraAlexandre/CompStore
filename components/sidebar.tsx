"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, ChevronLeft } from "lucide-react"

interface SidebarProps {
  selectedCategory: string
  onSelectCategory: (category: string) => void
  priceRange: [number, number]
  onPriceChange: (range: [number, number]) => void
  isOpen?: boolean
  onClose?: () => void
  isCollapsed?: boolean
  onToggleCollapse?: () => void
}

const categories = [
  { id: "all", label: "Todos" },
  { id: "microcontrollers", label: "Microcontroladores" },
  { id: "sensors", label: "Sensores" },
  { id: "modules", label: "Módulos" },
  { id: "boards", label: "Placas" },
  { id: "components", label: "Componentes" },
  { id: "kits", label: "Kits" },
]

const priceOptions = [
  { label: "Até R$ 150", range: [0, 150] },
  { label: "R$150 a R$250", range: [150, 250] },
  { label: "Mais de R$250", range: [250, 5000] },
]

export default function Sidebar({
  selectedCategory,
  onSelectCategory,
  priceRange,
  onPriceChange,
  isOpen = true,
  onClose,
  isCollapsed = false,
  onToggleCollapse,
}: SidebarProps) {
  const [minPrice, setMinPrice] = useState(priceRange[0].toString())
  const [maxPrice, setMaxPrice] = useState(priceRange[1].toString())

  const handleMinPriceChange = (value: string) => {
    setMinPrice(value)
    const numValue = value === "" ? 0 : Math.max(0, Number.parseInt(value) || 0)
    if (numValue <= Number.parseInt(maxPrice || "5000")) {
      onPriceChange([numValue, Number.parseInt(maxPrice || "5000")])
    }
  }

  const handleMaxPriceChange = (value: string) => {
    setMaxPrice(value)
    const numValue = value === "" ? 5000 : Math.min(5000, Number.parseInt(value) || 5000)
    if (numValue >= Number.parseInt(minPrice || "0")) {
      onPriceChange([Number.parseInt(minPrice || "0"), numValue])
    }
  }

  const handlePriceOption = (range: number[]) => {
    onPriceChange([range[0], range[1]])
    setMinPrice(range[0].toString())
    setMaxPrice(range[1].toString())
  }

  const handleReset = () => {
    setMinPrice("0")
    setMaxPrice("5000")
    onPriceChange([0, 5000])
  }

  if (isCollapsed) {
    return (
      <aside className="hidden md:flex flex-col items-center w-16 bg-sidebar border-r border-sidebar-border p-3 gap-4 h-screen sticky top-16">
        <button
          onClick={onToggleCollapse}
          className="p-2 hover:bg-sidebar-border rounded transition-colors"
          aria-label="Expand sidebar"
        >
          <ChevronLeft className="h-5 w-5 text-sidebar-foreground rotate-180" />
        </button>
      </aside>
    )
  }

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30 top-16"
          onClick={() => onClose?.()}
          aria-hidden="true"
        />
      )}

      <aside
        className={`${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } md:relative fixed md:w-56 w-64 bg-sidebar border-r border-sidebar-border p-6 h-screen md:h-auto top-16 md:top-0 left-0 z-40 md:z-auto overflow-y-auto transition-transform duration-300 ease-in-out`}
      >
        {/* Close Button Mobile */}
        <button
          onClick={onClose}
          className="md:hidden absolute top-4 right-4 p-2 hover:bg-sidebar-border rounded transition-colors"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5 text-sidebar-foreground" />
        </button>

        {/* Collapse Button Desktop */}
        <button
          onClick={onToggleCollapse}
          className="hidden md:block absolute top-4 right-4 p-2 hover:bg-sidebar-border rounded transition-colors"
          aria-label="Collapse sidebar"
        >
          <ChevronLeft className="h-5 w-5 text-sidebar-foreground" />
        </button>

        {/* Categories */}
        <h2 className="text-lg font-bold mb-6 mt-2 text-sidebar-foreground">Categorias</h2>
        <div className="space-y-2 mb-6">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "ghost"}
              className="w-full justify-start text-left"
              onClick={() => {
                onSelectCategory(category.id)
                onClose?.()
              }}
            >
              {category.label}
            </Button>
          ))}
        </div>

        <hr className="my-6 border-sidebar-border" />

        {/* Price Filter */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-sidebar-foreground">Preço</h3>
          </div>

          {/* Price Options */}
          <div className="space-y-2 mb-6">
            {priceOptions.map((option) => (
              <button
                key={option.label}
                onClick={() => handlePriceOption(option.range)}
                className="w-full text-left px-3 py-2 text-sm text-accent hover:bg-sidebar-border rounded transition-colors"
              >
                {option.label}
              </button>
            ))}
          </div>

          {/* Custom Price Inputs */}
          <div className="space-y-3">
            <div className="flex gap-2 items-center">
              <Input
                type="number"
                min="0"
                max="5000"
                placeholder="Mínimo"
                value={minPrice}
                onChange={(e) => handleMinPriceChange(e.target.value)}
                className="flex-1 h-9 text-sm"
              />
              <span className="text-sidebar-foreground font-medium">-</span>
              <Input
                type="number"
                min="0"
                max="5000"
                placeholder="Máximo"
                value={maxPrice}
                onChange={(e) => handleMaxPriceChange(e.target.value)}
                className="flex-1 h-9 text-sm"
              />
            </div>

            {/* Reset Button */}
            <button
              onClick={handleReset}
              className="w-full mt-3 px-3 py-2 text-sm bg-muted text-sidebar-foreground hover:bg-sidebar-border rounded transition-colors"
            >
              Limpar
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
