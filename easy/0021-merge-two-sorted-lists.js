// You are given the heads of two sorted linked lists list1 and list2.

// Merge the two lists into one sorted list. The merged list must contain all the original nodes, with their links rearranged so that the values are in non-decreasing order.

// Return the head of the merged linked list.

// Input: list1 = [1,2,4], list2 = [1,3,4]
// Output: [1,1,2,3,4,4]

var mergeTwoLists = function (list1, list2) {
  //primeiro pegar a lista1 e guardar o resultado em uma variavel
  const result = [...list1]; //... serve para criar um novo array com os mesmo dados com a lista1
  //pegar a segunda lista e usar um loop e verificar os dados da primeira que estao guaradados na variavel
  for (const x of list2) {
    let bigger = false;
    for (let y = 0; y < result.length; y++) {
      if (result[y] > x) {
        bigger = true;
        result.splice(y,0, x);
        break;
      }
    }
    if(bigger == false){
        result[result.length] = x
    }
  }

  return result.toString();
};

let list1 = [0];
let list2 = [1, 3, 4, 9];

console.log(mergeTwoLists(list1, list2))
