# 🍽️ Sabor Comanda – Cardápio e comanda online

Site de cardápio para um restaurante fictício, feito com **HTML, CSS e JavaScript puro** (sem bibliotecas), como atividade do curso de Análise e Desenvolvimento de Sistemas (CEUNSP).

## O que o site faz

- Pergunta o nome da pessoa e mostra uma saudação personalizada
- Mostra o cardápio e filtra por categoria (Lanches, Bebidas, Sobremesas)
- Monta o pedido pelo número do prato, somando o total automaticamente
- Limpa o pedido com um clique
- Valida o formulário (nome preenchido e pelo menos um prato) antes de finalizar
- Gera a **comanda** com nome, mesa ou endereço, itens, total e forma de pagamento, na cor escolhida pelo cliente
- Alterna entre **modo claro e modo escuro**

## Tecnologias

- **HTML5:** estrutura da página e formulário
- **CSS3:** layout em cartões, modo escuro e estilos da comanda
- **JavaScript:** lista de objetos, laços e condicionais, eventos (`click`, `change`, `submit`), manipulação do DOM

## Estrutura

```
sabor-comanda/
├── index.html   # estrutura da página
├── style.css    # estilos e modo escuro
└── script.js    # lógica do cardápio, pedido e comanda
```

## Como rodar

Baixe a pasta e abra o `index.html` no navegador. Não precisa instalar nada.

## Como alterar o cardápio

No `script.js`, a lista `pratos` guarda todos os itens. Para criar um prato novo, copie uma linha e mude número, nome, preço e categoria. As frases e as cores de aviso ficam no objeto `config`, no topo do arquivo.

## Ideias de melhoria

- Escolher a quantidade de cada prato
- Remover um item específico do pedido
- Salvar o pedido no navegador (`localStorage`)
- Layout melhor para celular
