"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Search, ShoppingCart, User, Moon, Sun, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/context/cart-context"

interface HeaderProps {
  onSearch: (query: string) => void
  onMenuToggle?: (isOpen: boolean) => void
}

export default function Header({ onSearch, onMenuToggle }: HeaderProps) {
  const [searchValue, setSearchValue] = useState("")
  const { totalItems, isDark, toggleDarkMode } = useCart()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchValue)
  }

  return (
    <header className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-primary-foreground hover:bg-white/10"
            onClick={() => onMenuToggle?.(true)}
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <h1 className="text-2xl font-bold">MercadoHub</h1>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl hidden sm:block">
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Buscar produtos..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="bg-white text-foreground placeholder:text-muted-foreground"
              />
              <Button type="submit" variant="secondary" size="icon">
                <Search className="h-5 w-5" />
              </Button>
            </div>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-white/10"
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-white/10">
              <User className="h-5 w-5" />
            </Button>
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="hover:bg-white/10 relative">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>

        <form onSubmit={handleSearch} className="sm:hidden mt-4">
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Buscar produtos..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="bg-white text-foreground placeholder:text-muted-foreground flex-1"
            />
            <Button type="submit" variant="secondary" size="icon">
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </form>
      </div>
    </header>
  )
}
