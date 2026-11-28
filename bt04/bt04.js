function isEven(number) {
  if (number === 0) {
    return false;
  }
  if (number % 2 === 0) {
    return true;
  }
  return false ;
}

let number = Number(prompt('Nhập vào số cần kiểm tra: ')); 
let result = isEven(number);
alert(`Số là số chẵn: ${result}`);