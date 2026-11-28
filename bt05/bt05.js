function isPalindrome(str) {
  let len = str.length;
  for (let i = 0; i < len / 2; i++) {
    if (str[i] !== str[len - 1 - i]) {
      return false;
    }
  }
  return true;
}

let input = prompt("Nhập vào chuỗi ký tự cần kiểm tra:");
let result = isPalindrome(input);

if (result) {
  alert(`${input} là chuỗi ký tự đối xứng`);
} else {
  alert(`${input} không phải là chuỗi ký tự đối xứng`);
}