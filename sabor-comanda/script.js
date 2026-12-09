
// ---------------------------------------------
// FRASES E CORES
// O que faz: guarda as frases e as cores num lugar só,
// para trocar fácil sem procurar pelo código.
// Veio do: Jogo (o objeto "config").
// ---------------------------------------------
const config = {
  fraseVisitante: "visitante",
  fraseVazio: "Pedido vazio. Escolha um prato!",
  fraseSemPrato: "Esse número não existe no cardápio.",
  fraseSemNome: "Digite o seu nome primeiro!",
  fraseSemPedido: "Adicione pelo menos um prato ao pedido!",
  fraseSucesso: "Pedido enviado! Obrigado pela preferência.",

  corSucesso: "#2E7D32",
  corNormal: ""          // vazio = volta para a cor do CSS
};


// ---------------------------------------------
// ELEMENTOS DA PÁGINA
// O que faz: pega cada elemento do HTML pelo id
// e guarda numa variável para usar depois.
// Veio do: Crachá (os "let ... = document.querySelector(...)").
// ---------------------------------------------
let nomeDoCliente = document.querySelector("#nome");
let botaoTema = document.querySelector("#botao-tema");
let mensagem = document.querySelector("#mensagem");

let seletorCategoria = document.querySelector("#categoria");
let listaPratos = document.querySelector("#lista-pratos");

let campoNumero = document.querySelector("#numero");
let botaoAdicionar = document.querySelector("#adicionar");
let listaPedido = document.querySelector("#itens-pedido");
let totalNaTela = document.querySelector("#total");
let botaoLimpar = document.querySelector("#limpar");

let formulario = document.querySelector("#formulario");
let campoNome = document.querySelector("#campo-nome");
let campoLocal = document.querySelector("#local");
let campoPagamento = document.querySelector("#pagamento");
let campoCor = document.querySelector("#cor");

let comanda = document.querySelector("#comanda");
let comandaNome = document.querySelector("#comanda-nome");
let comandaLocal = document.querySelector("#comanda-local");
let comandaItens = document.querySelector("#comanda-itens");
let comandaTotal = document.querySelector("#comanda-total");


// ---------------------------------------------
// OS PRATOS
// O que faz: guarda todos os pratos do cardápio. Cada prato é um
// objeto com número, nome, preço (reais inteiros, sem R$) e categoria.
// Para criar um prato novo, copie uma linha e mude os valores.
// Veio do: Jogo (listas de objetos, como "moedas" e "inimigos").
// ---------------------------------------------
let pratos = [
  { numero: 1, nome: "X-Burger",        preco: 18, categoria: "Lanches" },
  { numero: 2, nome: "X-Salada",        preco: 20, categoria: "Lanches" },
  { numero: 3, nome: "Batata frita",    preco: 14, categoria: "Lanches" },

  { numero: 4, nome: "Suco de laranja", preco: 8,  categoria: "Bebidas" },
  { numero: 5, nome: "Refrigerante",    preco: 6,  categoria: "Bebidas" },
  { numero: 6, nome: "Água",            preco: 4,  categoria: "Bebidas" },

  { numero: 7, nome: "Brownie",         preco: 12, categoria: "Sobremesas" },
  { numero: 8, nome: "Pudim",           preco: 10, categoria: "Sobremesas" }
];

// O que faz: guarda o pedido enquanto ele vai crescendo.
// Veio do: Jogo (variáveis que mudam, como o "moedasPegas").
let total = 0;            // quanto o pedido custa até agora
let quantidade = 0;       // quantos pratos já foram escolhidos
let textoPedido = "";     // a lista dos pratos escolhidos, em texto


// ---------------------------------------------
// SAUDAÇÃO
// O que faz: pergunta o nome da pessoa e escreve "Olá, nome!".
// Se ela cancelar ou deixar vazio, usa "visitante".
// Veio do: Arquivo (prompt, if com null ou vazio, e textContent).
// ---------------------------------------------
let nome = prompt("Qual é o seu nome?");

if (nome === null || nome === "") {
  nome = config.fraseVisitante;
}

nomeDoCliente.textContent = "Olá, " + nome + "!";


// ---------------------------------------------
// O CARDÁPIO
// O que faz: monta o texto do cardápio. Passa por cada prato da
// lista e, se a categoria combina, coloca o prato no texto.
// O "\n" é uma linha nova.
// Veio do: Jogo (o "for (let moeda of moedas)" com um if dentro)
//          e do Arquivo (textContent para escrever na página).
// ---------------------------------------------
function mostrarCardapio(categoria) {
  let texto = "";

  for (let prato of pratos) {
    if (categoria === "Todos" || prato.categoria === categoria) {
      texto = texto + prato.numero + " · " + prato.nome + " — R$ " + prato.preco + "\n";
    }
  }

  listaPratos.textContent = texto;
}

// O que faz: quando a pessoa escolhe outra categoria, mostra só ela.
// Veio do: Crachá (addEventListener), com o evento "change"
//          do select no lugar do "submit".
seletorCategoria.addEventListener("change", function () {
  mostrarCardapio(seletorCategoria.value);
});


// ---------------------------------------------
// MOSTRAR O PEDIDO
// O que faz: escreve na tela os pratos escolhidos e o total.
// Se o pedido está vazio, mostra o recado "Pedido vazio".
// Veio do: Jogo (o "mensagem.textContent" que escreve recados)
//          e do Crachá (o "style" que troca a cor).
// ---------------------------------------------
function mostrarPedido() {
  listaPedido.textContent = textoPedido;
  totalNaTela.textContent = "Total: R$ " + total;

  mensagem.style.color = config.corNormal;
  if (quantidade === 0) {
    mensagem.textContent = config.fraseVazio;
  } else {
    mensagem.textContent = "";
  }
}


// ---------------------------------------------
// LIMPAR O PEDIDO
// O que faz: volta o pedido para o começo (total zero, sem pratos)
// e mostra uma frase.
// Veio do: Jogo (a função "recomecar").
// ---------------------------------------------
function recomecar(frase) {
  total = 0;
  quantidade = 0;
  textoPedido = "";

  mostrarPedido();
  mensagem.textContent = frase;
}

botaoLimpar.addEventListener("click", function () {
  recomecar(config.fraseVazio);
});


// ---------------------------------------------
// ADICIONAR UM PRATO
// O que faz: quando clica em Adicionar, procura o prato com o
// número digitado. Se achar, soma o preço e coloca no pedido.
// Se não achar, avisa com um alerta.
// Veio do: Jogo (o for...of com if dentro e a soma
//          "moedasPegas = moedasPegas + 1")
//          e do Crachá (o if / else com alert).
// ---------------------------------------------
botaoAdicionar.addEventListener("click", function () {

  let numero = Number(campoNumero.value);
  let achou = false;

  for (let prato of pratos) {
    if (prato.numero === numero) {
      achou = true;
      total = total + prato.preco;
      quantidade = quantidade + 1;
      textoPedido = textoPedido + "• " + prato.nome + " — R$ " + prato.preco + "\n";
    }
  }

  if (achou) {
    mostrarPedido();
  } else {
    alert(config.fraseSemPrato);
  }
});


// ---------------------------------------------
// FINALIZAR O PEDIDO
// O que faz: quando envia o formulário, confere se tem nome e se o
// pedido não está vazio. Se estiver tudo certo, escreve a comanda,
// pinta ela com a cor escolhida e mostra o recado em verde.
// Veio do: Crachá (o "formulario.addEventListener("submit")"
//          inteiro, com preventDefault, if / else, alert
//          e style.backgroundColor).
// ---------------------------------------------
formulario.addEventListener("submit", function (evento) {

  // não deixa a página recarregar
  evento.preventDefault();

  // lê o que a pessoa escolheu
  let nomeDigitado = campoNome.value;
  let local = campoLocal.value;
  let pagamento = campoPagamento.value;
  let cor = campoCor.value;

  // conferir se está tudo certo
  if (nomeDigitado === "") {
    alert(config.fraseSemNome);
  } else if (quantidade === 0) {
    alert(config.fraseSemPedido);
  } else {
    // escreve na comanda
    comandaNome.textContent = nomeDigitado;
    comandaLocal.textContent = local;
    comandaItens.textContent = textoPedido;
    comandaTotal.textContent = "Total: R$ " + total + " no " + pagamento;

    // pinta a comanda com a cor escolhida
    comanda.style.backgroundColor = cor;

    // o recado, em verde
    mensagem.textContent = config.fraseSucesso;
    mensagem.style.color = config.corSucesso;
  }
});


// ---------------------------------------------
// MODO ESCURO
// O que faz: cada clique no botão liga ou desliga a classe "escuro"
// no body. O CSS troca as cores quando a classe está ligada.
// Veio do: Crachá (o botão do modo escuro com classList.toggle).
// ---------------------------------------------
botaoTema.addEventListener("click", function () {
  document.body.classList.toggle("escuro");
});


// ---------------------------------------------
// COMEÇAR
// O que faz: quando a página abre, mostra o cardápio completo
// e o pedido vazio.
// ---------------------------------------------
mostrarCardapio("Todos");
mostrarPedido();