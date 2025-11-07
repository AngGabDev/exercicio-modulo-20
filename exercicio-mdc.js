function mdc(a, b) {
  a = Math.abs(a);  //Garante que os números sejam positivos
  b = Math.abs(b);

  // Algoritmo
  while (b !== 0) {
    let resto = a % b;
    a = b;
    b = resto;
  }

  return a; // Resultado
}

// Exemplo:
let num1 = 56;
let num2 = 98;

console.log(`O MDC de ${num1} e ${num2} é ${mdc(num1, num2)}`);