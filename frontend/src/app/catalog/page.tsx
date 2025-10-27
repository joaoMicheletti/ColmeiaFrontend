"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

// Agora o tipo Product inclui a quantidade
type Product = { id: number; name: string; price: number; quantity?: number }

const products: Product[] = [
  { id: 1, name: "Plano Basic", price: 49.9 },
  { id: 2, name: "Plano Premium", price: 99.9 },
  { id: 3, name: "Plano Pro", price: 149.9 },
]

export default function CatalogPage() {
  const [user, setUser] = useState<any>(null)
  const [cart, setCart] = useState<Product[]>([])
  const router = useRouter()

  // Garante que o usuário está logado
  useEffect(() => {
    const logged = localStorage.getItem("user")
    if (!logged) router.push("/")
    else setUser(JSON.parse(logged))
  }, [router])

  // Função para adicionar ao carrinho
  const addToCart = (product: Product) => {
    const existing = cart.find((item) => item.id === product.id)
    let newCart
    if (existing) {
      newCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      )
    } else {
      newCart = [...cart, { ...product, quantity: 1 }]
    }
    setCart(newCart)
    localStorage.setItem("cart", JSON.stringify(newCart))
  }

  if (!user) return null

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">
          Olá, {user.email}! 🛍️ Escolha seu produto:
        </h1>
        {cart.length > 0 && (
          <Button onClick={() => router.push("/cart")}>
            Ir para o carrinho ({cart.length})
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <Card key={p.id} className="p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-semibold">{p.name}</h2>
              <p className="text-gray-400 mt-1">R$ {p.price.toFixed(2)}</p>
            </div>
            <Button className="mt-4" onClick={() => addToCart(p)}>
              Adicionar ao carrinho
            </Button>
          </Card>
        ))}
      </div>
    </main>
  )
}
