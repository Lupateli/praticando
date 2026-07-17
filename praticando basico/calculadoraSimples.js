function calcular(num1, num2, operacao){
    let resultado = 0;

    switch(operacao){
            case "+":
                resultado = num1 + num2;
                break;
            case "-":
                resultado = num1 - num2;
                break;
            case "*":
                resultado = num1 * num2;
                break;
            case "/":
                resultado = num1 / num2;
                break;
            default:
                resultado ="Operação inválida";
                break;
    }
   return resultado;
}

console.log(calcular(10,15,"%"));