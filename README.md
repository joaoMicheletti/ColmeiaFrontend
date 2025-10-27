# 💳 Desafio Frontend — Fluxo de Checkout (100% Mockado)

Este projeto foi desenvolvido como parte do desafio técnico **Frontend — Sistema de Pagamentos**, com o objetivo de construir um **fluxo de checkout completo e mockado**, do login ao pagamento, simulando as etapas reais de um sistema de e-commerce.

---

## 🚀 Tecnologias Utilizadas

- **Next.js 14 (App Router)** — Framework React para renderização híbrida e rotas automáticas  
- **TypeScript** — Tipagem estática e segurança no código  
- **TailwindCSS** — Framework de estilização responsiva e moderna  
- **Shadcn UI** — Biblioteca de componentes baseada em Tailwind  
- **Lucide React** — Ícones otimizados para React  
- **Next/Image** — Gerenciamento e otimização de imagens (QR Code)  
- **LocalStorage** — Simulação de autenticação, carrinho e persistência de dados  

---

## 🧩 Estrutura do Projeto

src/
 ┣ app/
 ┃ ┣ page.tsx                → Login (mockado)
 ┃ ┣ catalog/page.tsx        → Catálogo de produtos
 ┃ ┣ cart/page.tsx           → Carrinho (quantidade e remoção)
 ┃ ┗ checkout/page.tsx       → Checkout (dados do comprador + pagamento)
 ┣ components/
 ┃ ┗ ui/                     → Componentes gerados pelo Shadcn (button, card, input)
 ┣ lib/
 ┃ ┗ utils.ts                → Funções utilitárias
public/
 ┗ assets/
    ┗ qrcode.jpg             → QR Code utilizado nos pagamentos Pix/Boleto

---

## 🧠 Fluxo Simulado

### 1️⃣ Login / Cadastro (mock)
- Tela única para simular login e cadastro.  
- Qualquer e-mail e senha são aceitos.  
- Dados do usuário são salvos em `localStorage`.

### 2️⃣ Catálogo
- Lista de produtos fictícios (Planos Basic, Premium, Pro).  
- Permite adicionar produtos ao carrinho.  
- Carrinho persiste no `localStorage` até o checkout.

### 3️⃣ Carrinho
- Exibe todos os itens adicionados.  
- Permite aumentar, diminuir e remover quantidades.  
- Calcula o total em tempo real.  
- Botão “Ir para pagamento” redireciona ao checkout.

### 4️⃣ Checkout
- Mostra os **dados do comprador** pré-preenchidos (nome, e-mail, telefone).  
- Exibe resumo do pedido e total.  
- Métodos de pagamento disponíveis:
  - **Pix** — Exibe QR Code e botão “Copiar código Pix”.
  - **Cartão** — Inputs de número, validade e CVV.
  - **Boleto** — QR Code e simulação de boleto.
- Simula o processamento e retorna status:
  - ✅ Pago
  - ❌ Falhou
  - ⏳ Expirado

---

## 🔐 Conceito de Idempotência (Implementado)

Para evitar múltiplas cobranças, o checkout implementa uma **chave idempotente (idempotencyKey)**.  
Mesmo que o usuário clique várias vezes em “Confirmar Pagamento”, apenas **uma transação é processada**.

**Como funciona:**
- Gera uma chave única combinando o e-mail do usuário e o timestamp (`userEmail-Date.now()`).
- Antes de processar o pagamento, o sistema verifica se a mesma chave já foi executada.
- Caso exista, retorna o mesmo resultado sem gerar novo pagamento.

> Exemplo de retorno:
> ⚠️ Pagamento já processado anteriormente.
> ✅ Pagamento aprovado!

---

## 💾 Persistência e Estados

- **Usuário logado** → salvo em `localStorage.user`  
- **Carrinho** → salvo em `localStorage.cart`  
- **Pagamento idempotente** → salvo em `localStorage.lastPayment`  
- **Estados** → controlados via React `useState` + `useEffect`  

---

## 🧭 Fluxo Completo

1️⃣ **Login** → Usuário mockado  
2️⃣ **Catálogo** → Adiciona produtos  
3️⃣ **Carrinho** → Gerencia quantidades  
4️⃣ **Checkout** → Dados + pagamento + idempotência  
5️⃣ **Status final** → Mostra resultado e opção de voltar ao catálogo  

---

## ⚙️ Como Rodar o Projeto Localmente

### 1️⃣ Clonar o repositório
git clone https://github.com/joaoMicheletti/ColmeiaFrontend.git
cd checkout-app

### 2️⃣ Instalar dependências
npm install

### 3️⃣ Rodar o servidor de desenvolvimento
npm run dev

### 4️⃣ Acessar a aplicação
Abra o navegador e vá até:
http://localhost:3000

---

## 🧾 Observações Finais

- O projeto é **100% mockado**, sem backend real.  
- Todos os dados são manipulados no frontend.  
- A aplicação demonstra:
  - Controle de **estado e persistência**  
  - Uso de **idempotência em simulação de pagamentos**  
  - **Boas práticas de organização e UX fluida**  

---

## 👨‍💻 Autor

**Desenvolvido por:** João Micheletti  
**Desafio:** Frontend — Fluxo de Checkout  
**Stack:** Next.js • TypeScript • TailwindCSS • Shadcn UI • LocalStorage • Idempotência
