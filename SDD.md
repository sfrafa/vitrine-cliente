# SDD — Software Design Document
## Vitrine Digital com WhatsApp — Fase 1

**Versão:** 1.0  
**Data:** 2025  
**Autor:** [seu nome]  
**Status:** Produção

---

## 1. Visão Geral

Vitrine digital responsiva para um único vendedor expor seus produtos e receber contato de clientes via WhatsApp com mensagem pré-preenchida. Funciona como PWA (Progressive Web App) — acessível pelo navegador em Android e iPhone, podendo ser instalado na tela inicial sem precisar das lojas de aplicativos.

**Objetivo de negócio:** permitir que freelancers entreguem uma loja digital funcional rapidamente, personalizando apenas o arquivo `config.js` para cada cliente.

---

## 2. Arquitetura dos Arquivos

```
vitrine/
├── config.js       ★ ÚNICO arquivo que muda por cliente
├── index.html        Estrutura HTML da página
├── style.css         Visual, cores, responsividade
├── app.js            Lógica, renderização, WhatsApp, PWA
├── manifest.json     Configuração PWA (ícone, nome, cor)
└── vercel.json       Configuração de deploy (Vercel/Netlify)
```

### Regra de ouro
> **Nunca edite `app.js`, `style.css` ou `index.html` para personalizar um cliente.**  
> Todo dado de cliente vive em `config.js`. Os outros arquivos são o motor — `config.js` é o combustível.

---

## 3. Fluxo de Dados

```
config.js (dados do cliente)
      ↓ carregado antes
app.js (lê CONFIG, renderiza página)
      ↓
index.html (recebe o HTML gerado)
      ↓
Usuário vê a vitrine no celular
      ↓ clica num produto
Modal abre com detalhes
      ↓ clica em "Tenho interesse"
WhatsApp abre com mensagem pré-preenchida
```

---

## 4. Funcionalidades da Fase 1

| Funcionalidade | Status | Onde está |
|---|---|---|
| Vitrine de produtos com grid responsivo | ✅ | `app.js` → `renderCards()` |
| Filtro por categoria | ✅ | `app.js` → `buildFilters()` |
| Modal de detalhes do produto | ✅ | `app.js` → `openModal()` |
| Botão WhatsApp com mensagem automática | ✅ | `app.js` → `buildProductMessage()` |
| Banner de instalação no celular (PWA) | ✅ | `app.js` → `showInstallBanner()` |
| Tutorial de instalação no iPhone | ✅ | `app.js` → iOS guide |
| Responsivo (Android + iPhone + desktop) | ✅ | `style.css` |
| Design escuro profissional | ✅ | `style.css` |

---

## 5. O Arquivo config.js — Referência Completa

### 5.1 Dados da Loja

```js
storeName:      "Loja do Rafael"   // Nome exibido no header e rodapé
storeInitials:  "JV"             // Iniciais do avatar (máx. 2 letras)
storeTagline:   "..."            // Frase abaixo do título principal
```

### 5.2 WhatsApp

```js
whatsappNumber:  "5513991029242" // DDI + DDD + número (só dígitos, sem espaço ou traço)
sellerName:      "Rafael"          // Usado dentro da mensagem automática
defaultMessage:  "..."           // Mensagem ao clicar no botão geral de contato
```

> A mensagem por produto é gerada automaticamente:  
> *"Olá, [sellerName]! Vi sua vitrine e tenho interesse no produto [nome] — R$ [preço]. Poderia me dar mais informações? 😊"*

### 5.3 Hero (Banner Principal)

```js
heroEyebrow:    "Novidades desta semana"        // Texto pequeno acima do título
heroTitle:      "Produtos selecionados pra você" // Título principal
heroHighlight:  "selecionados"                   // Palavra que ganha cor verde
```

### 5.4 Categorias

```js
categories: [
  { key: "destaque",    label: "⭐ Destaques"  },
  { key: "eletronicos", label: "Eletrônicos"   },
  { key: "casa",        label: "Casa"          },
  { key: "moda",        label: "Moda"          },
]
```

- `key` → valor interno, usado no campo `category` dos produtos
- `label` → texto exibido no botão de filtro
- Para **adicionar** uma categoria: adicione um item ao array e use o `key` nos produtos
- Para **remover**: retire o item do array (produtos daquela categoria somem automaticamente)

### 5.5 Produtos

```js
{
  id:          1,              // Número único. Nunca repita.
  name:        "Nome",         // Nome do produto
  category:    "eletronicos",  // Deve bater com um key das categorias
  price:       189.90,         // Preço atual (número, sem R$)
  oldPrice:    249.90,         // Preço riscado (ou null para não exibir)
  badge:       "Oferta",       // Etiqueta: "Novo", "Oferta", ou null
  badgeClass:  "off",          // "novo" = verde | "off" = vermelho | "" = dourado
  description: "...",          // Texto exibido no modal de detalhes
  image:       "https://...",  // URL da imagem (Unsplash, Google Drive, etc.)
  destaque:    true,           // true = aparece no filtro "Destaques"
}
```

**Como usar imagens do cliente:**
- Unsplash (fotos gratuitas): `https://images.unsplash.com/photo-ID?w=600&q=80`
- Google Drive: compartilhe o arquivo → "qualquer pessoa com o link" → use a URL direta
- Qualquer hospedagem de imagem pública funciona

---

## 6. Personalização Visual (style.css)

As cores principais estão em variáveis CSS no topo do `style.css`. Se precisar trocar a cor de destaque (verde WhatsApp por padrão), edite estas duas linhas:

```css
--accent:      #25D366;   /* cor principal — botões, preços, destaques */
--accent-dark: #1aab50;   /* versão escura usada no hover */
```

Para mudar para azul, por exemplo:
```css
--accent:      #2563eb;
--accent-dark: #1d4ed8;
```

---

## 7. Deploy e Atualização

### Subir pela primeira vez
1. Criar repositório no GitHub
2. Subir todos os arquivos da pasta `vitrine/`
3. Conectar repositório ao Netlify ou Vercel
4. Deploy automático — recebe URL pública

### Atualizar cliente existente
1. Editar `config.js` localmente
2. Subir o arquivo atualizado no GitHub
3. Netlify/Vercel detecta e publica em ~30 segundos

### Domínio personalizado
- Comprar em registro.br (~R$ 40/ano para `.com.br`)
- Configurar em: Netlify → Site → Domain management

---

## 8. PWA — Instalação no Celular

### Comportamento do banner
- Aparece 3 segundos após a **primeira visita**
- Se o usuário fechar, **não aparece mais** (salvo no dispositivo via localStorage)
- Se já estiver instalado, **não aparece**

### Android (Chrome)
- Banner aparece → clique em "Instalar" → prompt nativo do sistema → instalado

### iPhone (Safari)
- Banner aparece → clique em "Instalar" → tutorial com 3 passos aparece
- Usuário segue os passos manualmente (limitação do iOS — Apple não permite automação)

---

## 9. Fases Futuras Planejadas

| Fase | Funcionalidade | Complexidade |
|---|---|---|
| Fase 2 | Cadastro de usuário + carrinho + pagamento (Pix/cartão) | Alta |
| Fase 3 | Programa de pontos (compra, indicação, compartilhamento) | Alta |
| Fase 4 | Jogos interativos (roleta, quiz, desafios) | Muito alta |

> A arquitetura da Fase 1 foi pensada para ser **base das fases seguintes** — o `config.js` pode crescer sem quebrar o que já existe.

---

## 10. Custos de Operação por Cliente

| Item | Custo | Periodicidade |
|---|---|---|
| Hospedagem (Netlify/Vercel) | Grátis | — |
| Domínio `.com.br` | ~R$ 40 | Anual |
| Sua manutenção | R$ 100–300 | Mensal |

---

## 11. Histórico de Versões

| Versão | Data | O que mudou |
|---|---|---|
| 1.0 | 2025 | Versão inicial — vitrine + WhatsApp + PWA |
| 1.1 | 2025 | Banner de instalação PWA + tutorial iOS |
| 1.2 | 2025 | Separação config.js + geração do SDD |

