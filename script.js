/* =====================================
   LECONDE - CARDÁPIO E PEDIDOS
===================================== */

const WHATSAPP = "5546999212560";

const imagens = {
  burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85",
  pizza: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=800&q=85",
  batata: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85",
  porcao: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=85",
  bebida: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=85",
  frango: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=85"
};

const produtos = [
  // PIZZAS
  {
    nome: "Pizza Pequena",
    categoria: "Pizzas",
    descricao: "25 cm, 6 fatias. Até 2 sabores.",
    preco: 58,
    imagem: "pizza",
    destaque: "6 FATIAS",
    variavel: true
  },
  {
    nome: "Pizza Média",
    categoria: "Pizzas",
    descricao: "35 cm, 8 fatias. Até 2 sabores.",
    preco: 80,
    imagem: "pizza",
    destaque: "8 FATIAS",
    variavel: true
  },
  {
    nome: "Pizza Grande",
    categoria: "Pizzas",
    descricao: "40 cm, 12 fatias. Até 3 sabores.",
    preco: 98,
    imagem: "pizza",
    destaque: "MAIS PEDIDA",
    variavel: true
  },
  {
    nome: "Pizza Big GG",
    categoria: "Pizzas",
    descricao: "45 cm, 16 fatias. Até 4 sabores.",
    preco: 132,
    imagem: "pizza",
    destaque: "16 FATIAS",
    variavel: true
  },

  // BURGERS DA CASA
  {
    nome: "O Conde",
    categoria: "Burgers da Casa",
    descricao: "Geleia de bacon, cheddar cremoso, picles, burger 130g, queijo LeConde, molho Jack e pão brioche.",
    preco: 36,
    imagem: "burger",
    destaque: "ESPECIAL"
  },
  {
    nome: "O Duque",
    categoria: "Burgers da Casa",
    descricao: "Cebola roxa, picles, alface americana, burger 130g, queijo LeConde, molho Jack e pão brioche.",
    preco: 30,
    imagem: "burger"
  },
  {
    nome: "Lady Salada",
    categoria: "Burgers da Casa",
    descricao: "Alface americana, tomate, burger 130g, queijo LeConde, molho Jack e pão brioche.",
    preco: 30,
    imagem: "burger"
  },
  {
    nome: "Sir Bacon",
    categoria: "Burgers da Casa",
    descricao: "Bacon, burger 130g, queijo LeConde, molho Jack e pão brioche.",
    preco: 32,
    imagem: "burger"
  },
  {
    nome: "Burguês",
    categoria: "Burgers da Casa",
    descricao: "Burger 130g, queijo LeConde, molho Jack e pão brioche.",
    preco: 27,
    imagem: "burger"
  },
  {
    nome: "Rei Barbecue",
    categoria: "Burgers da Casa",
    descricao: "Bacon, barbecue com cerveja Stout sem álcool, leve pimenta defumada, alface, burger 130g, queijo LeConde, molho Jack e brioche.",
    preco: 36,
    imagem: "burger",
    destaque: "ESPECIAL"
  },
  {
    nome: "Capitão Frango",
    categoria: "Burgers da Casa",
    descricao: "Burger empanado de frango com requeijão, alface americana, queijo LeConde, molho Jack, cebola roxa e pão brioche.",
    preco: 34,
    imagem: "frango"
  },
  {
    nome: "Fino Kids",
    categoria: "Burgers da Casa",
    descricao: "Smash burger de 90g, queijo LeConde, molho Jack e pão brioche.",
    preco: 25,
    imagem: "burger"
  },
  {
    nome: "Fino Duplo",
    categoria: "Burgers da Casa",
    descricao: "Dois smash burgers de 90g, dois queijos LeConde, molho Jack e pão brioche.",
    preco: 33,
    imagem: "burger"
  },
  {
    nome: "Fininho Duplo Bacon",
    categoria: "Burgers da Casa",
    descricao: "Dois smash burgers de 90g, bacon intercalado, dois queijos LeConde, molho Jack e pão brioche.",
    preco: 38,
    imagem: "burger",
    destaque: "BACON"
  },
  {
    nome: "Monarca",
    categoria: "Burgers da Casa",
    descricao: "Dois burgers de 130g, dobro de queijo LeConde, molho Jack e pão brioche.",
    preco: 38,
    imagem: "burger"
  },
  {
    nome: "Imperador",
    categoria: "Burgers da Casa",
    descricao: "Três burgers de 130g, triplo de queijo LeConde, molho Jack e pão brioche.",
    preco: 46,
    imagem: "burger",
    destaque: "TRIPLO"
  },
  {
    nome: "Veg Rei Barbecue",
    categoria: "Burgers da Casa",
    descricao: "Anéis de cebola empanados, barbecue com cerveja Stout sem álcool, alface, burger de grão-de-bico 100g, queijo LeConde, molho Jack e brioche.",
    preco: 37,
    imagem: "burger",
    destaque: "VEGETARIANO"
  },
  {
    nome: "Veg Duque",
    categoria: "Burgers da Casa",
    descricao: "Cebola roxa, picles, alface americana, burger de grão-de-bico 100g, queijo LeConde, molho Jack e brioche.",
    preco: 30,
    imagem: "burger",
    destaque: "VEGETARIANO"
  },
  {
    nome: "Veg Lady Salada",
    categoria: "Burgers da Casa",
    descricao: "Alface americana, tomate, burger de grão-de-bico 100g, queijo LeConde, molho Jack e brioche.",
    preco: 30,
    imagem: "burger",
    destaque: "VEGETARIANO"
  },
  {
    nome: "Veg Burguês",
    categoria: "Burgers da Casa",
    descricao: "Burger de grão-de-bico 100g, queijo LeConde, molho Jack e pão brioche.",
    preco: 27,
    imagem: "burger",
    destaque: "VEGETARIANO"
  },

  // MINI BURGER
  {
    nome: "4 Mini Burger + Fondue",
    categoria: "Mini Burger",
    descricao: "Quatro mini burgers diferentes, uma porção pequena à escolha e fondue de 3 queijos ou cheddar.",
    preco: 49.90,
    imagem: "burger",
    destaque: "NOVIDADE",
    esgotado: true
  },

  // PORÇÕES PEQUENAS
  {
    nome: "Mandioca Frita",
    categoria: "Porções Pequenas",
    descricao: "Porção individual, aproximadamente 150g.",
    preco: 10,
    imagem: "batata"
  },
  {
    nome: "Batata Rústica",
    categoria: "Porções Pequenas",
    descricao: "Porção individual, aproximadamente 150g.",
    preco: 10,
    imagem: "batata"
  },
  {
    nome: "Polenta Frita",
    categoria: "Porções Pequenas",
    descricao: "Palitos fritos de polenta. Porção individual.",
    preco: 10,
    imagem: "batata"
  },
  {
    nome: "Anéis de Cebola",
    categoria: "Porções Pequenas",
    descricao: "Porção individual, aproximadamente 150g.",
    preco: 15,
    imagem: "porcao"
  },
  {
    nome: "Dados de Tapioca",
    categoria: "Porções Pequenas",
    descricao: "Porção individual de dados crocantes.",
    preco: 20,
    imagem: "porcao",
    esgotado: true
  },
  {
    nome: "Coxinha Artesanal de Frango sem Massa",
    categoria: "Porções Pequenas",
    descricao: "7 unidades de 30g cada.",
    preco: 18,
    imagem: "frango"
  },
  {
    nome: "Bolinho de Carne Seca",
    categoria: "Porções Pequenas",
    descricao: "Bolinho artesanal de carne seca.",
    preco: 20,
    imagem: "porcao"
  },
  {
    nome: "Bolinho de Cupim",
    categoria: "Porções Pequenas",
    descricao: "Puro cupim desfiado com requeijão cremoso e tempero especial. 5 unidades de 45g.",
    preco: 26,
    imagem: "porcao",
    esgotado: true
  },
  {
    nome: "Batata Frita",
    categoria: "Porções Pequenas",
    descricao: "Porção individual, aproximadamente 150g.",
    preco: 10,
    imagem: "batata"
  },

  // PORÇÕES GRANDES
  {
    nome: "Batata Frita",
    categoria: "Porções Grandes",
    descricao: "Batatas crocantes. Consulte os tamanhos disponíveis.",
    preco: 10,
    imagem: "batata",
    variavel: true
  },
  {
    nome: "Batata Rústica",
    categoria: "Porções Grandes",
    descricao: "Porção de batata rústica. Consulte os tamanhos.",
    preco: 10,
    imagem: "batata",
    variavel: true
  },
  {
    nome: "Mandioca Frita",
    categoria: "Porções Grandes",
    descricao: "Porção de mandioca frita. Consulte os tamanhos.",
    preco: 10,
    imagem: "batata",
    variavel: true
  },
  {
    nome: "Dados de Tapioca",
    categoria: "Porções Grandes",
    descricao: "Queijo coalho e tapioca, crocantes com recheio cremoso.",
    preco: 15,
    imagem: "porcao",
    variavel: true,
    esgotado: true
  },
  {
    nome: "Anéis de Cebola",
    categoria: "Porções Grandes",
    descricao: "Anéis de cebola empanados e crocantes.",
    preco: 15,
    imagem: "porcao",
    variavel: true
  },
  {
    nome: "Batata com Cheddar",
    categoria: "Porções Grandes",
    descricao: "Batata frita com cheddar cremoso.",
    preco: 24,
    imagem: "batata",
    variavel: true
  },
  {
    nome: "Batata com Cheddar e Bacon",
    categoria: "Porções Grandes",
    descricao: "Batata frita coberta com cheddar e bacon.",
    preco: 27,
    imagem: "batata",
    variavel: true
  },
  {
    nome: "Batata Frita Completa",
    categoria: "Porções Grandes",
    descricao: "Batata frita com bacon em tiras, calabresa, muçarela e cheddar.",
    preco: 30,
    imagem: "batata",
    variavel: true
  },

  // PORÇÕES ESPECIAIS
  {
    nome: "Tilápia à Milanesa",
    categoria: "Porções Especiais",
    descricao: "Tiras de tilápia empanadas em farinha de milho. Acompanha molho de alho.",
    preco: 60,
    imagem: "porcao"
  },
  {
    nome: "Tilápia à Milanesa com Fritas",
    categoria: "Porções Especiais",
    descricao: "Tiras de tilápia empanadas e meia porção de batata frita (250g crua). Acompanha molho de alho.",
    preco: 76,
    imagem: "porcao"
  },
  {
    nome: "Alcatra na Chapa",
    categoria: "Porções Especiais",
    descricao: "Alcatra em cubos, tempero especial e toque de shoyu. Acompanha pão torrado e molho de alho.",
    preco: 90,
    imagem: "porcao"
  },
  {
    nome: "Alcatra com Queijo",
    categoria: "Porções Especiais",
    descricao: "Alcatra em cubos com tempero especial, shoyu e muçarela derretida. Acompanha pão torrado e molho de alho.",
    preco: 97,
    imagem: "porcao"
  },
  {
    nome: "Alcatra à Parmegiana",
    categoria: "Porções Especiais",
    descricao: "Tiras de alcatra empanadas e fritas, cobertas de muçarela e molho de tomate. Acompanha molho de alho.",
    preco: 100,
    imagem: "porcao"
  },
  {
    nome: "Calabresa Acebolada",
    categoria: "Porções Especiais",
    descricao: "Rodelas de calabresa douradas na chapa com cebola. Acompanha molho de alho e pão.",
    preco: 50,
    imagem: "porcao"
  },
  {
    nome: "Tiras de Frango",
    categoria: "Porções Especiais",
    descricao: "Tiras de frango temperadas e empanadas. Acompanha molhos da casa.",
    preco: 45,
    imagem: "frango"
  },
  {
    nome: "Nachos com Carne",
    categoria: "Porções Especiais",
    descricao: "Chips Doritos cobertos de carne, molho cheddar e queijo muçarela.",
    preco: 60,
    imagem: "porcao"
  },

  // BEBIDAS
  {
    nome: "Água Mineral",
    categoria: "Bebidas",
    descricao: "Água mineral.",
    preco: 4,
    imagem: "bebida"
  },
  {
    nome: "Coca-Cola Lata",
    categoria: "Bebidas",
    descricao: "Refrigerante em lata.",
    preco: 6.50,
    imagem: "bebida"
  },
  {
    nome: "Guaraná Antarctica Lata",
    categoria: "Bebidas",
    descricao: "Refrigerante em lata.",
    preco: 6.50,
    imagem: "bebida"
  },
  {
    nome: "Guaraná Antarctica 600ml",
    categoria: "Bebidas",
    descricao: "Garrafa PET 600ml.",
    preco: 11,
    imagem: "bebida"
  },
  {
    nome: "Coca-Cola 600ml",
    categoria: "Bebidas",
    descricao: "Garrafa PET 600ml.",
    preco: 11,
    imagem: "bebida"
  },
  {
    nome: "Guaraná Antarctica 2L",
    categoria: "Bebidas",
    descricao: "Garrafa de 2 litros.",
    preco: 18,
    imagem: "bebida"
  },
  {
    nome: "Coca-Cola 2L",
    categoria: "Bebidas",
    descricao: "Garrafa de 2 litros.",
    preco: 18,
    imagem: "bebida"
  },
  {
    nome: "Coca-Cola 2L Zero",
    categoria: "Bebidas",
    descricao: "Garrafa de 2 litros sem açúcar.",
    preco: 18,
    imagem: "bebida"
  },
  {
    nome: "Coca-Cola 1L",
    categoria: "Bebidas",
    descricao: "Garrafa de 1 litro.",
    preco: 14,
    imagem: "bebida"
  },
  {
    nome: "Coca-Cola 1L Zero",
    categoria: "Bebidas",
    descricao: "Garrafa de 1 litro sem açúcar.",
    preco: 14,
    imagem: "bebida"
  }
];

let categoriaAtual = "Todos";
let carrinho = [];

/* FORMATAÇÃO DE PREÇO */

function dinheiro(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

/* MOSTRAR PRODUTOS */

function renderProducts() {
  const container = document.getElementById("product-list");
  const busca = document.getElementById("search").value
    .toLowerCase()
    .trim();

  const filtrados = produtos
    .map((produto, id) => ({ ...produto, id }))
    .filter(produto => {
      const correspondeCategoria =
        categoriaAtual === "Todos" ||
        produto.categoria === categoriaAtual;

      const correspondeBusca =
        produto.nome.toLowerCase().includes(busca) ||
        produto.descricao.toLowerCase().includes(busca);

      return correspondeCategoria && correspondeBusca;
    });

  if (filtrados.length === 0) {
    container.innerHTML =
      '<div class="no-results">Nenhum produto encontrado.</div>';
    return;
  }

  container.innerHTML = filtrados.map(produto => `
    <article class="product-card ${produto.esgotado ? "sold-out" : ""}">
      <div class="product-image">
        <img
          src="${imagens[produto.imagem]}"
          alt="${produto.nome}"
          loading="lazy"
        >
        ${produto.destaque ? `
          <span class="product-tag">${produto.destaque}</span>
        ` : ""}
        ${produto.esgotado ? `
          <span class="product-tag">ESGOTADO</span>
        ` : ""}
      </div>

      <div class="product-info">
        <h3>${produto.nome}</h3>
        <p>${produto.descricao}</p>

        <div class="product-bottom">
          <span class="product-price">
            ${produto.variavel ? "A partir de " : ""}
            ${dinheiro(produto.preco)}
          </span>

          <button
            class="add-btn"
            ${produto.esgotado ? "disabled" : ""}
            onclick="addToCart(${produto.id})"
          >
            ${produto.esgotado ? "ESGOTADO" : "+ ADICIONAR"}
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

/* FILTROS */

function filterCategory(categoria, botao) {
  categoriaAtual = categoria;

  document.querySelectorAll(".filter").forEach(item => {
    item.classList.remove("active");
  });

  if (botao) {
    botao.classList.add("active");
  } else {
    document.querySelectorAll(".filter").forEach(item => {
      const texto = item.textContent.toLowerCase();

      if (
        categoria === "Pizzas" && texto.includes("pizzas") ||
        categoria === "Burgers da Casa" && texto.includes("burgers") ||
        categoria === "Bebidas" && texto.includes("bebidas") ||
        categoria === "Porções Grandes" && texto.includes("porções grandes")
      ) {
        item.classList.add("active");
      }
    });
  }

  renderProducts();
}

/* CARRINHO */

function addToCart(id) {
  const produto = produtos[id];

  if (!produto || produto.esgotado) return;

  const existente = carrinho.find(item => item.id === id);

  if (existente) {
    existente.quantidade++;
  } else {
    carrinho.push({
      id: id,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: 1,
      variavel: produto.variavel
    });
  }

  atualizarCarrinho();
  toggleCart(true);
}

function alterarQuantidade(id, valor) {
  const item = carrinho.find(produto => produto.id === id);

  if (!item) return;

  item.quantidade += valor;

  if (item.quantidade <= 0) {
    carrinho = carrinho.filter(produto => produto.id !== id);
  }

  atualizarCarrinho();
}

function atualizarCarrinho() {
  const container = document.getElementById("cart-items");
  const contador = document.getElementById("cart-count");
  const totalElemento = document.getElementById("cart-total");

  const quantidadeTotal = carrinho.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  const subtotal = carrinho.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0
  );

  contador.textContent = quantidadeTotal;
  totalElemento.textContent = dinheiro(subtotal);

  if (carrinho.length === 0) {
    container.innerHTML = `
      <p class="empty-cart">
        Seu carrinho está vazio. Que tal escolher algo delicioso?
      </p>
    `;
    return;
  }

  container.innerHTML = carrinho.map(item => `
    <div class="cart-item">
      <div>
        <h4>${item.nome}</h4>
        <small>
          ${dinheiro(item.preco)} ${item.variavel ? "(preço inicial)" : ""}
        </small>
      </div>

      <div class="quantity">
        <button onclick="alterarQuantidade(${item.id},-1)">−</button>
        <strong>${item.quantidade}</strong>
        <button onclick="alterarQuantidade(${item.id},1)">+</button>
      </div>
    </div>
  `).join("");
}

/* ABRIR E FECHAR CARRINHO */

function toggleCart(forcarAbrir = false) {
  const aberto = document.body.classList.contains("cart-open");

  if (forcarAbrir) {
    document.body.classList.add("cart-open");
  } else {
    document.body.classList.toggle("cart-open", !aberto);
  }
}

/* WHATSAPP */

function openWhatsApp() {
  const mensagem =
    "Olá, LeConde! Gostaria de saber mais sobre o cardápio e fazer um pedido.";

  window.open(
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`,
    "_blank"
  );
}

/* FINALIZAR PEDIDO */

function checkout() {
  if (carrinho.length === 0) {
    alert("Adicione algum produto ao carrinho primeiro!");
    return;
  }

  const subtotal = carrinho.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0
  );

  let mensagem = "Olá, LeConde! Gostaria de fazer este pedido:\n\n";

  carrinho.forEach(item => {
    mensagem +=
      `${item.quantidade}x ${item.nome} - ` +
      `${dinheiro(item.preco * item.quantidade)}`;

    if (item.variavel) {
      mensagem += " (preço inicial, confirmar valor e tamanho)";
    }

    mensagem += "\n";
  });

  mensagem += "\n------------------------\n";
  mensagem += `SUBTOTAL: ${dinheiro(subtotal)}\n`;
  mensagem += "------------------------\n\n";
  mensagem += "Gostaria de confirmar meu pedido, disponibilidade e valor da entrega. Obrigado!";

  const link =
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

  window.open(link, "_blank");
}

/* MENU PARA CELULAR */

function toggleMenu() {
  document.querySelector(".nav").classList.toggle("show");
}

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".nav").classList.remove("show");
  });
});

/* INICIALIZAÇÃO */

renderProducts();
atualizarCarrinho();
