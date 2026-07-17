const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("hey what's your age? ", (input) => {
  let a = Number(input);

  if (a < 0) {
    console.log("invalid age");
  } 
  else if (a < 9) {
    console.log("you are here not you not do not think even drive");
  } 
  else if (a < 18) {
    console.log("you are kid you can not drive");
  } 
  else if (a <= 80) {
    console.log("you can drive");
  } 
  else {
    console.log("you are above 80 you can drive");
  }

  rl.close(); // this is important, otherwise terminal won't stop
});
//write node ."conditional Expression.js" in terminal to run the code