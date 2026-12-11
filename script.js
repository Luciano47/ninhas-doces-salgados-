// Cardápio e carrinho simples — Ninhas Doces e Salgados.
// ATENÇÃO: preços de EXEMPLO, apenas ilustrativos.

const cardapio = [
  { id: 1, nome: "Brigadeiro (cento)", categoria: "doces", preco: 90.0 },
  { id: 2, nome: "Beijinho (cento)", categoria: "doces", preco: 85.0 },
  { id: 3, nome: "Bolo de chocolate (kg)", categoria: "doces", preco: 70.0 },
  { id: 4, nome: "Coxinha (cento)", categoria: "salgados", preco: 80.0 },
  { id: 5, nome: "Bolinha de queijo (cento)", categoria: "salgados", preco: 85.0 },
  { id: 6, nome: "Empadinha (cento)", categoria: "salgados", preco: 95.0 },
];

const carrinho = new Map(); // id -> quantidade

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function adicionar(id) {
  carrinho.set(id, (carrinho.get(id) || 0) + 1);
  desenharCarrinho();
}

function totalCarrinho() {
  let total = 0;
  for (const [id, qtd] of carrinho) {
    const item = cardapio.find((i) => i.id === id);
    if (item) total += item.preco * qtd;
  }
  return total;
}

function desenharCardapio() {
  for (const categoria of ["doces", "salgados"]) {
    const caixa = document.getElementById(categoria);
    for (const item of cardapio.filter((i) => i.categoria === categoria)) {
      const div = document.createElement("div");
      div.className = "item";
      div.innerHTML =
        `<h3>${item.nome}</h3>` +
        `<p class="preco">${formatarPreco(item.preco)} <small>(exemplo)</small></p>`;
      const botao = document.createElement("button");
      botao.type = "button";
      botao.textContent = "Adicionar";
      botao.addEventListener("click", () => adicionar(item.id));
      div.appendChild(botao);
      caixa.appendChild(div);
    }
  }
}

function desenharCarrinho() {
  const lista = document.getElementById("itens-carrinho");
  lista.innerHTML = "";
  if (carrinho.size === 0) {
    lista.innerHTML = "<li>Nenhum item ainda — clique em Adicionar.</li>";
  }
  for (const [id, qtd] of carrinho) {
    const item = cardapio.find((i) => i.id === id);
    const li = document.createElement("li");
    li.textContent =
      `${qtd} x ${item.nome} — ${formatarPreco(item.preco * qtd)} (exemplo)`;
    lista.appendChild(li);
  }
  document.getElementById("total").textContent =
    `Total de exemplo: ${formatarPreco(totalCarrinho())}`;
}

document.getElementById("limpar").addEventListener("click", () => {
  carrinho.clear();
  desenharCarrinho();
});

desenharCardapio();
desenharCarrinho();
