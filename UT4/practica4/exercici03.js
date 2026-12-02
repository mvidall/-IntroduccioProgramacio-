const prompt = require('prompt-sync')();

let negatiu = 0
let positiu = 0
let zero = 0

for (let i = 1; i <= 10; i++) {
    let num = Number(prompt("Introduce un número: "))
    if (num > 0) {
        positiu++
    } else if (num < 0) {
        negatiu++
    } else {
        zero++
    }
}    
console.log(`Números positius: ${positiu}`)
console.log(`Números negatius: ${negatiu}`)
console.log(`Números zero: ${zero}`)