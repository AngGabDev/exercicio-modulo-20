function indicesMaiorMenor(array) {
  if (array.length === 0) {       // Verifica se 
    return "O array está vazio!";
  }

  let indiceMaior = 0;
  let indiceMenor = 0;

  for (let i = 1; i < array.length; i++) { 
    if (array[i] > array[indiceMaior]) {    // Compara o numero com aquele que esta no indice, se for maior, troca pelo indice do numero maior
      indiceMaior = i;
    }
    if (array[i] < array[indiceMenor]) {    // Compara o numero com o do indice menor, se for menor, troca pelo indice do numero menor
      indiceMenor = i;
    }
  }

  return {      // Retorna o resultado
    indiceMaior,
    indiceMenor
  };
}

// Exemplo:
const numeros = [99, 34, 22, 3, 17, 2];
const resultado = indicesMaiorMenor(numeros);

console.log(`Índice maior: ${resultado.indiceMaior}`);
console.log(`Índice menor: ${resultado.indiceMenor}`);