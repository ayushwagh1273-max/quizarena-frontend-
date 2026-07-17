let arr = [45,23,21]
let a = arr.map((value, index, array) => {
    console.log(value, index, array)
    return value + 10
})
console.log(a)

//Array filter method
let arr1 = [45,23,21,0,3,5]
let b = arr1.filter((a) => {
    return a < 10
})
console.log(b)

//Array reduce method
let arr3= [1,2,3,5,2,1]
const reduce_func = (h1,h2)=> {
    return h1 + h2
}
let newarr3 = arr3.reduce(reduce_func)
console.log(newarr3)