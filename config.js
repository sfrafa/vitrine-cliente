// ============================================================
//  CONFIG.JS — Arquivo de configuração do cliente
//  Edite APENAS este arquivo para personalizar a vitrine.
//  Não mexa nos outros arquivos (app.js, style.css, index.html)
// ============================================================

var CONFIG = {

  // ----------------------------------------------------------
  // LOJA
  // ----------------------------------------------------------
  storeName:      "Loja do Rafael",       // Nome exibido no header e rodapé
  storeInitials:  "JV",                 // Iniciais do avatar (máx. 2 letras)
  storeTagline:   "Qualidade garantida. Fale direto com o vendedor pelo WhatsApp.",

  // ----------------------------------------------------------
  // WHATSAPP
  // ----------------------------------------------------------
  whatsappNumber:  "5513991029242",     // DDI + DDD + número (só dígitos)
  sellerName:      "Rafael",              // Usado na mensagem automática
  defaultMessage:  "Olá, Rafael! Vi sua vitrine online e gostaria de saber mais sobre seus produtos. 😊",

  // ----------------------------------------------------------
  // HERO (banner principal)
  // ----------------------------------------------------------
  heroEyebrow: "Novidades desta semana",
  heroTitle:   "Produtos selecionados pra você",  // A palavra "selecionados" fica destacada
  heroHighlight: "selecionados",                  // Palavra que ganha cor de destaque

  // ----------------------------------------------------------
  // CATEGORIAS (filtros no topo da vitrine)
  // Cada item: { key, label }
  //   key   → valor interno, usado nos produtos abaixo
  //   label → texto exibido no botão
  // ----------------------------------------------------------
  categories: [
    { key: "destaque",   label: "⭐ Destaques"  },
    { key: "eletronicos",label: "Eletrônicos"   },
    { key: "casa",       label: "Casa"          },
    { key: "moda",       label: "Moda"          },
  ],

  // ----------------------------------------------------------
  // PRODUTOS
  // Campos obrigatórios: id, name, category, price, image
  // Campos opcionais:    oldPrice, badge, badgeClass, description, destaque
  //
  // badgeClass pode ser: "novo" (verde) | "off" (vermelho) | "" (dourado)
  // ----------------------------------------------------------
  products: [
    {
      id:            1,
      name:          "Fone Bluetooth Pro Max",
      category:      "eletronicos",
      price:         189.90,
      oldPrice:      249.90,
      badge:         "Oferta",
      badgeClass:    "off",
      description:   "Fone de ouvido sem fio com cancelamento de ruído ativo, bateria de 30 horas e conexão estável. Ideal para trabalho e viagens.",
      image:         "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
      destaque:      true,
    },
    {
      id:            2,
      name:          "Smartwatch Fit Series 5",
      category:      "eletronicos",
      price:         299.00,
      oldPrice:      null,
      badge:         "Novo",
      badgeClass:    "novo",
      description:   "Relógio inteligente com monitor cardíaco, GPS integrado, resistente à água e 7 dias de bateria. Compatível com Android e iOS.",
      image:         "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
      destaque:      true,
    },
    {
      id:            3,
      name:          "Luminária de Mesa LED",
      category:      "casa",
      price:         89.90,
      oldPrice:      120.00,
      badge:         "Oferta",
      badgeClass:    "off",
      description:   "Luminária com ajuste de intensidade e temperatura de cor. Design minimalista, perfeita para home office ou quarto.",
      image:         "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
      destaque:      false,
    },
    {
      id:            4,
      name:          "Tênis Runner Ultra Boost",
      category:      "moda",
      price:         249.00,
      oldPrice:      null,
      badge:         "Novo",
      badgeClass:    "novo",
      description:   "Tênis leve com amortecimento avançado e solado antiderrapante. Disponível nos tamanhos 36 ao 44.",
      image:         "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
      destaque:      true,
    },
    {
      id:            5,
      name:          "Caixa de Som Portátil 360°",
      category:      "eletronicos",
      price:         159.00,
      oldPrice:      199.00,
      badge:         "Oferta",
      badgeClass:    "off",
      description:   "Som 360° com baixo potente, Bluetooth 5.0, resistente à água IPX7 e bateria de 24 horas. Ideal para praia e piscina.",
      image:         "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
      destaque:      true,
    },
    {
      id:            6,
      name:          "Jogo de Almofadas Veludo",
      category:      "casa",
      price:         79.90,
      oldPrice:      null,
      badge:         null,
      badgeClass:    null,
      description:   "Kit com 4 almofadas em veludo premium. Disponível em 5 cores. Conforto e estilo para qualquer ambiente.",
      image:         "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
      destaque:      false,
    },
    {
      id:            7,
      name:          "Mochila Urbana Slim",
      category:      "moda",
      price:         129.90,
      oldPrice:      160.00,
      badge:         "Oferta",
      badgeClass:    "off",
      description:   "Mochila impermeável com compartimento para notebook até 15,6\", porta USB embutida e design discreto. Preto e cinza.",
      image:         "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
      destaque:      false,
    },
    {
      id:            8,
      name:          "Carregador Turbo 65W GaN",
      category:      "eletronicos",
      price:         69.90,
      oldPrice:      null,
      badge:         "Novo",
      badgeClass:    "novo",
      description:   "Carregador universal 65W com tecnologia GaN. Carrega notebook, celular e tablet ao mesmo tempo. Compacto para viagens.",
      image:         "https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=600&q=80",
      destaque:      false,
    },
  ],

};
