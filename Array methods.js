
//Array methods

let num = [1,2,3,4,5]
let b= num.toString() //b is now string
console.log(b, typeof b)

let c = num.join("_")   //join method joins the array elements with the specified separator
console.log(c, typeof c)

num.pop() //removes the last element from the array
console.log(num)

num.push(6) //adds the element to the end of the array
console.log(num)

let d = num.shift() //removes the first element from the array
console.log(d, num)

num.unshift(0) //adds the element to the beginning of the array
console.log(num)
