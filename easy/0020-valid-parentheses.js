// Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

// An input string is valid if:

// Open brackets must be closed by the same type of brackets.
// Open brackets must be closed in the correct order.
// // Every close bracket has a corresponding open bracket of the same type.

const isValid = function (s) {
  // 1. Criar uma pilha vazia (um array)
  const stack = [];

  // 2. Definir quem fecha quem (ex.: um Map ou objeto onde
  //    chave = fechamento, valor = abertura correspondente)
  const pares = new Map([
    [")", "("],
    ["]", "["],
    ["}", "{"],
  ]);

  // 3. Percorrer cada caractere da string
  for (let i = 0; i < s.length; i++) {
    const c = s[i];

    if (pares.has(c)) {
      if (stack.length === 0) {
        return false;
      }
      const removeTop = stack.pop();

      if (removeTop !== pares.get(c)) {
        return false;
      }
    } else {
      stack.push(c);
    }
  }

  return stack.length === 0;
};

console.log(isValid("({})"));
