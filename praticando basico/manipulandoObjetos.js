const produtos = [
    { nome: "Mouse", preco: 50 },
    { nome: "Teclado", preco: 120 },
    { nome: "Monitor", preco: 900 },
    { nome: "Headset", preco: 200 }
];

let maior = 0;
let nomeMaior = "";
let maisCem = "";
let verdadeiro = 0;
let quantidade = produtos.length; 
let soma = 0;

for(let i = 0; i<quantidade; i++){

    //travei aqui
    if(produtos[i].preco>100){
        maisCem += `${produtos[i].nome}, ` 
    }

    //produto mais caro
    if(produtos[i].preco>maior){
        maior = produtos[i].preco;
        nomeMaior = produtos[i].nome;     
    }

    soma += produtos[i].preco;
}

console.log(maior);
console.log(nomeMaior);
console.log(maisCem);
console.log(soma);