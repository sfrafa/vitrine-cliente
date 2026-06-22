# 🛍️ Vitrine Digital — Fase 1

Vitrine responsiva com WhatsApp integrado. Funciona em Android, iPhone e desktop — sem precisar instalar nas lojas.

---

## 📁 Estrutura dos arquivos

```
vitrine/
├── index.html      → estrutura da página
├── style.css       → todo o visual
├── app.js          → lógica + dados dos produtos + WhatsApp
├── manifest.json   → configuração do PWA (instalar no celular)
└── vercel.json     → configuração de deploy
```

---

## ✏️ Como personalizar para cada cliente

Abra o arquivo `app.js` e edite o bloco `CONFIG` no topo:

```js
const CONFIG = {
  whatsappNumber: "5513991029242", // número do cliente (só dígitos)
  sellerName: "Rafael",              // nome do vendedor
  defaultMessage: "Olá, Rafael! ...", // mensagem padrão de contato
};
```

Para trocar os produtos, edite o array `PRODUCTS` no mesmo arquivo. Cada produto tem:

| Campo         | O que é                              |
|---------------|--------------------------------------|
| `name`        | Nome do produto                      |
| `category`    | Categoria (eletronicos/casa/moda)    |
| `price`       | Preço atual (número)                 |
| `oldPrice`    | Preço antigo (ou `null`)             |
| `badge`       | Etiqueta: "Novo", "Oferta" ou `null` |
| `description` | Descrição no modal                   |
| `image`       | URL da imagem (Unsplash, drive etc.) |
| `destaque`    | `true` ou `false`                    |

---

## 🚀 Como subir no Vercel (passo a passo)

### 1. Criar conta no GitHub
Acesse https://github.com e crie uma conta gratuita (se não tiver).

### 2. Criar um repositório
- Clique em "New repository"
- Nome: `vitrine-cliente` (ou o nome do cliente)
- Deixe público
- Clique em "Create repository"

### 3. Subir os arquivos
Você pode usar o próprio site do GitHub:
- Na tela do repositório, clique em "uploading an existing file"
- Arraste todos os arquivos da pasta `vitrine/`
- Clique em "Commit changes"

### 4. Criar conta no Vercel
Acesse https://vercel.com e clique em "Sign up with GitHub".

### 5. Importar o projeto
- No painel do Vercel, clique em "Add New → Project"
- Selecione o repositório que você criou
- Clique em "Deploy" (sem mexer em nada)

### 6. Pronto! 🎉
O Vercel vai gerar um link tipo:
`https://vitrine-cliente.vercel.app`

Esse link já funciona em Android e iPhone.

---

## 🌐 Domínio personalizado (opcional)

Se o cliente quiser um endereço próprio (ex: `lojadorafael.com.br`):

1. Compre o domínio em https://registro.br (~R$ 40/ano para `.com.br`)
2. No painel do Vercel, vá em Settings → Domains
3. Digite o domínio e siga as instruções de DNS

---

## 📱 Como o cliente instala no celular (PWA)

**Android (Chrome):**
1. Abra o link no Chrome
2. Clique nos 3 pontinhos → "Adicionar à tela inicial"
3. Aparece como app na tela inicial ✓

**iPhone (Safari):**
1. Abra o link no Safari
2. Toque no botão de compartilhar (quadrado com seta)
3. Selecione "Adicionar à Tela de Início"
4. Aparece como app na tela inicial ✓

---

## 🔄 Como atualizar produtos depois

1. Edite o arquivo `app.js` localmente
2. Suba o arquivo atualizado no GitHub (substituindo o antigo)
3. O Vercel atualiza automaticamente em ~30 segundos

---

## 💰 Custos recorrentes

| Item                    | Custo       |
|-------------------------|-------------|
| Hospedagem (Vercel)     | Grátis      |
| Domínio `.com.br`       | ~R$ 40/ano  |
| Manutenção (você cobra) | R$ 100–300/mês |
