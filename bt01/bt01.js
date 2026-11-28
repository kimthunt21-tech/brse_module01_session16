function processConfirm(question) {
  let answer = confirm(question);
  let result = "";
  if (answer) {
    result = "Excellent. We'll play a nice game of chess.";
  } else {
    result = 'Maybe later then.';
  }
  return result;
}
let result = processConfirm('Do you want to play a game of chess?');
alert(result);