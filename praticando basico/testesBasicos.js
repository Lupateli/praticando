
//Usando variaveis
const nome = "Gabriel";
const idade = 21;
const cidade = "Sorocaba";
const profissao = "Desenvolvedor";

console.log(`Olá, meu nome é ${nome}, tenho ${idade} anos, moro em ${cidade} e sou ${profissao}`);


//Validando idade
function avaliarIdade(idade){
    if(idade<12){
        return"Criança";
    }
    else if(idade<=17){
        return"Adolescente";
    }
    else if(idade<60){
        return"Adulto";
    }
    else{
        return"Idoso";
    }
} 

console.log(avaliarIdade(15));

//Loops
function sequencial(){
    var seq = 0
    while(seq<300){
        var num = seq +=1;
        console.log(num);
    }

}
sequencial();


function sequencialPar(){
    var pares = 0;
    
    for(i=0;i<50;i++){
        pares += 2;
        console.log(pares)
    }

}

sequencialPar();


//Arrays
const numeros = [5,8,2,10,15,3];

let maior = numeros[0];
let menor = numeros[0];
let soma = 0;
let media = 0;

for(i=0; i<numeros.length; i++){
    if(numeros[i]>maior){
        maior = numeros[i];
    }

    if(numeros[i]<menor){
        menor = numeros[i];
    }

    soma = soma + numeros[i];

    media = soma/(numeros.length+1);
}
console.log(maior);
console.log(menor);
console.log(soma);
console.log(media);


//Objetos
const pessoa = {
    nome: "Gabriel",
    idade: 21,
    profissao: "Desenvolvedor"
}

console.log(pessoa);
console.log(pessoa.salario = 2000);
console.log(pessoa.profissao = "Desenvolvedor Jr");
delete(pessoa.idade);
console.log(pessoa);



//Trabalhando com arrays de objetos
const alunos = [
    { nome: "Ana", nota: 8 },
    { nome: "Pedro", nota: 4 },
    { nome: "Maria", nota: 7 },
    { nome: "João", nota: 5 }
];

let aprov = 0;
let reprov = 0;
let maior = 0;
let nomeMaior = "";
let soma = 0;
let media = 0;
let quantidade = alunos.length;

for(let i=0; i<quantidade; i++){
       if(alunos[i].nota>maior){
              maior = alunos[i].nota
              nomeMaior = alunos[i].nome;
       }

       if(alunos[i].nota >= 7 ){
              aprov += 1;
       }else{
              reprov += 1;
       }
       soma += alunos[i].nota
       media = soma/quantidade;
}
       
console.log(`Quantidade de alunos aprovados: ${aprov} \nQuantidade de alunos reprovados:  ${reprov} \nSoma das notas: ${soma} \nMedia das Notas: ${media}\nAluno com maior nota: ${nomeMaior}`)
