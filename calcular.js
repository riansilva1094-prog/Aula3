let num = parseInt(prompt ("digite o número oara a tabuada"))
console.log("tabuada de " + num)
console.log('---------------------------------------------------------')
for (let i = 0; i <= 10; i++){
    let res = num * (i+i)
    console.log(num +"X"+ i + "=" + res);

}