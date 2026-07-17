//program to add first n natural numbers

let sum = 0
let n = 7
for (let i=0; i<n; i++){
    sum+= (i+1)
}
console.log("sum of first "+n+" natural numbers is "+sum)

// Program to add first n natural numbers
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let sum = 0;

rl.question("Enter the value of n: ", (answer) => {
  let n = Number.parseInt(answer);
  
  for (let i = 0; i < n; i++) {
    sum += (i + 1);
  }

  console.log("Sum of first " + n + " natural numbers is " + sum);
  rl.close();
});