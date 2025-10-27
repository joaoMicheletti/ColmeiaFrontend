"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type Product = { id: number; name: string; price: number; quantity: number }

export default function CartPage() {
  const [cart, setCart] = useState<Product[] | null>(null)
  const router = useRouter()

  // 🔹 Carrega o carrinho ao montar o componente
  useEffect(() => {
    const stored = localStorage.getItem("cart")
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) {
          setCart(parsed)
        } else {
          setCart([])
        }
      } catch {
        setCart([])
      }
    } else {
      setCart([])
    }
  }, [])

  // 🔹 Atualiza o localStorage sempre que o carrinho mudar
  useEffect(() => {
    if (cart) localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  // 🔹 Funções de manipulação do carrinho
  const increaseQuantity = (id: number) => {
    if (!cart) return
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }

  const decreaseQuantity = (id: number) => {
    if (!cart) return
    setCart(
      cart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    )
  }

  const removeItem = (id: number) => {
    if (!cart) return
    const updated = cart.filter((item) => item.id !== id)
    setCart(updated)
    if (updated.length === 0) localStorage.removeItem("cart")
  }

  // 🔹 Calcula total
  const total =
    cart && cart.length > 0
      ? cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
      : "0.00"

  // 🔹 Enquanto carrega o carrinho
  if (cart === null) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <p>Carregando seu carrinho...</p>
      </main>
    )
  }

  // 🔹 Se carrinho estiver vazio
  if (cart.length === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
        <p className="text-lg mb-4">Seu carrinho está vazio 🛒</p>
        <Button onClick={() => router.push("/catalog")}>Voltar ao catálogo</Button>
      </main>
    )
  }

  // 🔹 Renderização principal
  return (
    <main className="min-h-screen bg-gray-900 text-white p-6">
      <Card className="w-full max-w-2xl mx-auto p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center mb-4">🛒 Seu Carrinho</h1>

        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border-b border-gray-700 pb-2"
          >
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-gray-400">
                R$ {item.price.toFixed(2)} x {item.quantity} ={" "}
                <span className="font-medium text-white">
                  R$ {(item.price * item.quantity).toFixed(2)}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" onClick={() => decreaseQuantity(item.id)}>
                ➖
              </Button>
              <span className="font-semibold">{item.quantity}</span>
              <Button size="sm" variant="outline" onClick={() => increaseQuantity(item.id)}>
                ➕
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => removeItem(item.id)}
                className="ml-2"
              >
                🗑️
              </Button>
            </div>
          </div>
        ))}

        <p className="text-right font-bold text-xl mt-4">Total: R$ {total}</p>

        <div className="flex justify-between mt-6">
          <Button variant="outline" onClick={() => router.push("/catalog")}>
            ← Continuar comprando
          </Button>
          <Button onClick={() => router.push("/checkout")}>
            Ir para pagamento →
          </Button>
        </div>
      </Card>
    </main>
  )
}
