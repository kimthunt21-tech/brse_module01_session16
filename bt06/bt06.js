function sumArray(arr) {
  return arr.reduce(function (sum, current) {
    return sum + current;
  }, 0);
}

const arr1 = [1, 2, 3, 4, 5, 6];
console.log(`Tổng array [${arr1.join(", ")}]: ${sumArray(arr1)}`);

const arr2 = [10, 20, 30, 40, 50];
console.log(`Tổng array [${arr2.join(", ")}]: ${sumArray(arr2)}`);

const arr3 = [1, 3, 5, 7, 9];
console.log(`Tổng array [${arr3.join(", ")}]: ${sumArray(arr3)}`);
