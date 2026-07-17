let num= [3,54,1,2,4]

num.forEach((element) => {
    console.log(element*element*element)
})

//for...of
for (let item of num){
    console.log(item)
}

//for...in
for (let i in num){
    console.log(i)
}