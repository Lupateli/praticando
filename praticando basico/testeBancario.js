let saldo = 1000;

function depositar(valor){
     if(valor<=0){
        return "Valor inválido";
    }
    saldo += valor;
    return saldo;
}
function sacar(valor){
    if(valor<=0 || valor>saldo){
        return "Valor inválido";
    }
    saldo -= valor;
    return saldo;    
}
function verSaldo(){
    return saldo
}

console.log(verSaldo());
console.log(depositar(500));
console.log(verSaldo());
console.log(sacar(300));
console.log(verSaldo());