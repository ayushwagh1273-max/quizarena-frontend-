let num = [1,2,3,4,5,6,7,8,9]
let num_more = [11,12,13,14,15,16,17,18,19]
delete num[7]
console.log(num) //deletes the element at index 7 but does not change the length of the array

let newarr = num.concat(num_more) //concat method joins two or more arrays and returns a new array
console.log(newarr)

//sort Method
let arr = [45,28,21,80,23,55] //sort method sorts the elements of an array in place and returns the sorted array
arr.sort()
console.log(arr)

let compare = (a,b) => {
    return a-b 
}
arr.sort(compare)
console.log(arr)

let num2 = [99,90,98,97,96,93]
num2.reverse() //reverse method reverses the order of the elements in an array
console.log(num2)

//splice and slice
let num3 = [552,667,889,67,73,89]
num3.splice(2, 3, 1021, 1023, 1024, 1027)
console.log(num3) //splice method changes the contents of an array by removing or replacing existing elements and /or adding new elements in place

let num4 = [399,499,599,699,799]
num4.slice(1,4) //slice method returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included)
console.log(num4) //original array is not modified

