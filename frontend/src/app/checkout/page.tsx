"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Product = { id: number; name: string; price: number; quantity: number }
type User = { email: string; name: string; phone?: string }

export default function CheckoutPage() {
  const [cart, setCart] = useState<Product[]>([])
  const [user, setUser] = useState<User | null>(null)
  const [method, setMethod] = useState<"pix" | "cartao" | "boleto">("pix")
  const [status, setStatus] = useState<"inicial" | "processando" | "finalizado">("inicial")
  const [message, setMessage] = useState("")
  const router = useRouter()

  // Carrega dados do carrinho e do usuário logado
  useEffect(() => {
    const cartData = localStorage.getItem("cart")
    const userData = localStorage.getItem("user")
    if (!cartData || !userData) router.push("/catalog")
    else {
      setCart(JSON.parse(cartData))
      setUser(JSON.parse(userData))
    }
  }, [router])

  const total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0).toFixed(2)

  function handlePayment() {
  // Gerar chave idempotente única para cada sessão de pagamento
  const idempotencyKey = `${user?.email}-${Date.now()}`
  const existingPayment = localStorage.getItem("lastPayment")

  // Verifica se já existe um pagamento igual pendente/finalizado
  if (existingPayment) {
    const parsed = JSON.parse(existingPayment)
    if (parsed.key === idempotencyKey) {
      alert("⚠️ Pagamento já processado anteriormente.")
      setMessage(parsed.result)
      setStatus("finalizado")
      return
    }
  }

  setStatus("processando")
  setMessage("⏳ Processando pagamento...")

  // Simula o processamento do pagamento (mock)
  setTimeout(() => {
    const r = Math.random()
    let result = ""
    if (r < 0.7) result = "✅ Pagamento aprovado!"
    else if (r < 0.9) result = "❌ Falha no pagamento."
    else result = "⌛ Pagamento expirado."

    // Salva o resultado junto com a chave idempotente
    localStorage.setItem(
      "lastPayment",
      JSON.stringify({ key: idempotencyKey, result })
    )

    setMessage(result)
    setStatus("finalizado")
    localStorage.removeItem("cart")
  }, 2000)
}


  if (!user) return null

  return (
    <main className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center mb-2">💳 Checkout</h1>

        {/* 🧍 Dados do comprador */}
        <div className="space-y-2 border-b border-gray-700 pb-4">
          <h2 className="text-lg font-semibold mb-2">Dados do comprador</h2>
          <Input
            placeholder="Nome completo"
            value={user.name || ""}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
          />
          <Input
            placeholder="E-mail"
            value={user.email || ""}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
          <Input
            placeholder="Telefone"
            value={user.phone || ""}
            onChange={(e) => setUser({ ...user, phone: e.target.value })}
          />
        </div>

        {/* 🛍️ Resumo dos produtos */}
        {cart.length > 0 && (
          <div className="space-y-2">
            {cart.map((p) => (
              <div key={p.id} className="flex justify-between">
                <span>
                  {p.name} x {p.quantity}
                </span>
                <span>R$ {(p.price * p.quantity).toFixed(2)}</span>
              </div>
            ))}
            <p className="text-right font-bold mt-2">Total: R$ {total}</p>
          </div>
        )}

        {/* 💰 Método de pagamento */}
        <div className="mt-6">
          <h2 className="font-semibold mb-2">Método de Pagamento</h2>
          <div className="flex gap-2">
            {(["pix", "cartao", "boleto"] as const).map((m) => (
              <Button
                key={m}
                variant={method === m ? "default" : "outline"}
                onClick={() => setMethod(m)}
              >
                {m.toUpperCase()}
              </Button>
            ))}
          </div>
        </div>

        {/* 🔢 Inputs de pagamento */}
        {method === "cartao" && (
          <div className="space-y-2 mt-4">
            <Input placeholder="Número do cartão" />
            <Input placeholder="Validade (MM/AA)" />
            <Input placeholder="CVV" />
          </div>
        )}

        {method === "boleto" && (
          <>
            <p className="mt-4 text-center">🔢 Gerando boleto fictício...</p>
          </>
        )}

        {method === "pix" && (
          <>
            <p className="mt-4 text-center">Copie o código Pix abaixo:</p>
            <div className="bg-gray-800 rounded-md p-3 mt-4">
              <p className="text-sm break-all text-gray-300 select-all">
                00020126360014BR.GOV.BCB.PIX0111+5511999999995204000053039865405100.005802BR5920Joao Micheletti6009SaoPaulo62070503***6304ABCD
              </p>
              <Button
                onClick={() => {
                  navigator.clipboard.writeText(
                    "00020126360014BR.GOV.BCB.PIX0111+5511999999995204000053039865405100.005802BR5920Joao Micheletti6009SaoPaulo62070503***6304ABCD"
                  )
                  alert("✅ Código Pix copiado!")
                }}
                className="w-full mt-3"
              >
                Copiar código Pix
              </Button>
            </div>
          </>
        )}

        {/* 🔁 Estados de pagamento */}
        {status === "inicial" && (
          <Button className="w-full mt-4" onClick={handlePayment}>
            Confirmar Pagamento
          </Button>
        )}

        {status === "processando" && (
          <p className="text-center mt-4 animate-pulse">{message}</p>
        )}

        {status === "finalizado" && (
          <div className="text-center space-y-4 mt-4">
            <p className="font-semibold">{message}</p>
            <Button onClick={() => router.push("/catalog")}>Voltar ao catálogo</Button>
          </div>
        )}
      </Card>
    </main>
  )
}
