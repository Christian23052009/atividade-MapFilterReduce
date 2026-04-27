// const numeros = [1, 2, 3, 4,]

// const dobrados = numeros.map(num => num * 2 );

// console.log(dobrados);

//

// const numeros =  [1, 2, 3, 4, 5, 6,];

// const pares = numeros.filter(num => num % 2 === 0);

// console.log(pares);

//

// const precos = [10, 20, 30];

// const total = precos.reduce((acumulador, precoAtual) => {
//     return acumulador + precoAtual;
// })

// console.log(total);

/////////////////////////////

// Dado um array de preços sem impostos [10, 25, 40], cria um novo array com os preços com IVA (adiciona 23% a cada valor). Multiplica por 1.23.

// const precoInicial = [10, 25, 40];

// const precoIVA = precoInicial.map(preco => preco * 1.23);

// console.log(precoIVA);

/////////////////////////////

// Dado o array ['sol', 'programação', 'mar', 'javascript', 'céu'], usa o filter para criar um array apenas com as palavras que tenham mais de 5 letras.

// const palavrasIniciais = ['sol', 'programação', 'mar', 'javascript', 'céu'];

// const palavrasG = palavrasIniciais.filter(palavras => palavras.length > 5);

// console.log(palavrasG);

//////////////////////////////

// Tens um array de itens num carrinho: [{nome: 'Rato', preço: 20}, {nome: 'Teclado', preço: 45}, {nome: 'Monitor', preço: 150}]. Descobre o valor total a pagar.

const carrinho = [
    {nome: 'Rato', preço: 20},
    {nome: 'Teclado', preço: 45},
    {nome: 'Monitor', preço: 150}

];

const valorFinal = carrinho.reduce((acc, produto) => acc + produto.preco, 0);

console.log(valorFinal);

// const carrinho = [
//   {nome: 'Rato', preco: 20},
//   {nome: 'Teclado', preco: 45},
//   {nome: 'Monitor', preco: 150}
// ];

// const total = carrinho.reduce((acc, item) => acc + item.preco, 0);

// console.log(total); // 215