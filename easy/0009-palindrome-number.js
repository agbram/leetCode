// Dado um inteiro x, devolva verdadeiro se x for um palindromo, e falso caso contrario

// solucao

const isPalindrome = function (x) {
  // Transforma o número em texto para poder acessar cada dígito por posição
  const number = x.toString();

  // Percorre todas as posições da string
  for (let i = 0; i < (number.length / 2); i++) {
    // Dígito da posição atual, contando do começo
    const first = number[i];

    // Dígito da posição espelhada, contando do fim
    // Ex.: em "1221" (length 4), i = 0 pega a posição 3, i = 1 pega a posição 2
    const last = number[number.length - 1 - i];

    // Se algum par espelhado for diferente, já sabemos que não é palíndromo
    if (first !== last) {
      return false;
    }
  }

  // Se nenhum par foi diferente, é palíndromo
  return true;
};

console.log(isPalindrome(121));  // true
console.log(isPalindrome(1211)); // false (1 ≠ 1 passa, mas 2 ≠ 1 falha: espelhos são 1-1, 2-1)
console.log(isPalindrome(-121)); // false ("-" ≠ "1")
console.log(isPalindrome(10));   // false ("1" ≠ "0")
