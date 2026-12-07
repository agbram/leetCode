/**
 * @param {string[]} strs
 * @return {string}
 */
let longestCommonPrefix = function (strs) {
  // 1. Escolher uma string como referência (a primeira do array serve)
  const firstString = strs[0];
  // 2. Percorrer as letras da referência, uma posição por vez (for com índice)
for (let i = 0; i < firstString.length; i++) {
  const letra = firstString.charAt(i);

  for (let y = 1; y < strs.length; y++) {
    if (strs[y][i] !== letra) {
      return firstString.slice(0, i);
    }
  }
}

return firstString;
};

console.log(longestCommonPrefix(["flor", "flora", "flamingo"])); // "flor"
