const prompt = require('prompt-sync')();

let num
num = Number(prompt("Introduce un número: "))

for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`)
}    

