// You are given an integer array nums sorted in non-decreasing order. Let k be the number of distinct elements in nums.

// Your task is to:

// Modify nums in-place so that its first k elements contain each distinct value exactly once, in sorted order.
// Return k.
// Only the first k elements of nums are checked. The remaining elements can have any value, and you do not need to change the length of the array.

// Custom Judge:

// The judge will test your solution with the following code:

// int[] nums = [...]; // Input array
// int[] expectedNums = [...]; // The expected answer with correct length

// int k = removeDuplicates(nums); // Calls your implementation

// assert k == expectedNums.length;
// for (int i = 0; i < k; i++) {
//     assert nums[i] == expectedNums[i];
// }
// If all assertions pass, then your solution will be accepted.

// Input: nums = [0,0,1,1,1,2,2,3,3,4]
// Output: 5, nums = [0,1,2,3,4,_,_,_,_,_]
var removeDuplicates = function (nums) {
  //1. crio uma variavel pra guardar a posicao onde vou escrever o proximo numero unico.
  //   comeco ela em 1, porque o primeiro numero do array ja eh unico e ja ta no lugar certo.
  let k = 1;

  //2. faco um loop que comeca no indice 1 e vai ate o final do array.
  for (let i = 1; i < nums.length; i++) {
    //3. em cada volta, comparo o numero atual com o numero anterior a ele.
    //4. se forem iguais, eh repetido, entao nao faco nada e sigo pro proximo.
    if (nums[i] == nums[i - 1]) {
      continue;
    }

    //5. se forem diferentes, achei um numero novo:
    //   - coloco esse numero na posicao de escrita
    //   - aumento a posicao de escrita em 1
    nums[k] = nums[i];
    k++;
  }
  //6. quando o loop acabar, retorno a posicao de escrita, que eh a quantidade de numeros unicos (o k).
  return k;
};

const nums = [0,0,1,1,1,2,2,3,3,4];

const k = removeDuplicates(nums);

console.log(`tamanho do array agora: ${k}`);                  
console.log(`array inteiro ja modificado: ${nums}`);               
console.log(`so a parte que o juiz confere: ${nums.slice(0, k)}`);