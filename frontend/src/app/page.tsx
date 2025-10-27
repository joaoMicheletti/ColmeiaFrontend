"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  function handleLogin() {
    if (!email || !password) {
      alert("Preencha todos os campos")
      return
    }

    // Simula um login (mock)
    localStorage.setItem("user", JSON.stringify({ email }))
    router.push("/catalog")
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <Card className="p-8 w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold text-center">Bem-vindo 👋</h1>
        <p className="text-center text-gray-300">Faça login para continuar</p>

        <Input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button className="w-full mt-4" onClick={handleLogin}>
          Entrar
        </Button>
      </Card>
    </main>
  )
}
