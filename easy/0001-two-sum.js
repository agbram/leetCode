// Dado um array de inteiros nums e um inteiro target, retorne os índices dos dois números de forma que a soma deles seja igual atarget .

// Você pode assumir que cada entrada terá exatamente uma solução e que não poderá usar o mesmo elemento duas vezes.

// Você pode retornar a resposta em qualquer ordem.

// forma 1:
// /**
//  * @param {number[]} nums
//  * @param {number} target
//  * @return {number[]}
//  */
// let twoSum = function (nums, target) {
//   for (let x = 0; x < nums.length; x++) {
//     for (let y = x + 1; y < nums.length; y++) {
//       if (nums[x] + nums[y] == target) {
//         return [x, y]
//       }
//     }
//   }
// };

// console.log(twoSum([2, 5, 11, 15], 13));


//forma 2:
// let twoSum = function (nums, target) {
//   // Map que guarda os números já visitados: chave = número, valor = posição dele
//   const vistos = new Map();

//   // Percorre o array uma única vez
//   for (let i = 0; i < nums.length; i++) {
//     // Calcula o número que falta para chegar no target
//     // Ex.: target 9 e número atual 2 -> falta 7
//     const complemento = target - nums[i];

//     // Pergunta: o número que falta já passou por aqui?
//     if (vistos.has(complemento)) {
//       // Sim: devolve a posição do complemento (guardada no Map) e a posição atual
//       return [vistos.get(complemento), i];
//     } else {
//       // Não: guarda o número atual e sua posição para as próximas voltas
//       vistos.set(nums[i], i);
//     }
//   }
// };

// console.log(twoSum([2, 3, 5, 7], 9));

// console.log(twoSum([2, 3, 5, 7], 9));
