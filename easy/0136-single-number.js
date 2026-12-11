// Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.

// You must implement a solution with a linear runtime complexity and use only constant extra space.

//O que eu entendi do que precisa ser feito:
//Dado um array preenchido ele vai deve-se retornar o numero que aparece uma vez so,
//ou seja, input = [1,2,3,2,3], output = [1]

//solucao 1:
//1. pegar o array que esta sendo passado;
//2. estruturamos dois loops aninhados, um usando a variavel x e o outro y, para cada x do loop o y repassa o array inteiro procurando o semelhante, caso o x e o y estejam na mesma posicao, pulamos essa comparacao com `continue`;
//3. dentro do primeiro loop criamos a variavel antes do segundo loop para verificar se tem par ou nao e ela comeca como false, caso encontramos um par ele muda para true;
//4. se dps do loop do y a variavel permanecer como false, descobrimos qual numero esta sozinho e retornamos ele;

const singleNumber = function (nums) {
  for (let x = 0; x < nums.length; x++) {
    let temPar = false;
    for (let y = x + 1; y < nums.length; y++) {
      if (nums[x] == nums[y]) {
        temPar = true;
      }
    }
    if (temPar == false) {
      return nums[x];
    }
  }
};

console.log(singleNumber([1, 2, 3, 3, 2]));

//solucao 2
//1. criar um objeto vazio, onde cada número do array vai virar uma chave e o valor vai ser a quantidade de vezes que ele apareceu
//2. estruturar um loop para verificar no array se o item ja esta no objeto, se estiver acrescentamos +1 na quantidade, caso nao esta, o numero eh adicionado acrescentando o numero 1
//3. depois de varrer todo o array, percorrer o array de novo e, para cada número, consultar no objeto a quantidade dele; o primeiro com quantidade = 1 é o resultado
//4. retornar esse resultado

const singleNumber2 = function (nums) {
  let object = {};
  const unico = 1;

  for (let i = 0; i < nums.length; i++) {
    const chave = object[nums[i]];
    if (chave === undefined) {
      object[nums[i]] = 1;
    } else {
      object[nums[i]] += 1;
    }
  }

  for (let i = 0; i < nums.length; i++) {
    if (object[nums[i]] === unico) {
      return nums[i];
    }
  }
};

// console.log(singleNumber2([1, 1, 4, 5, 5, 4, 2, 2, 3]));

//Comparacao:
//a primeira é mais lenta, mas não usa memória extra;
//a segunda é bem mais rápida, mas usa memória extra.
