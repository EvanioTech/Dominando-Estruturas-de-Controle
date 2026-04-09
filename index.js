let taOn = false

if (taOn) {
    console.log("Está Funcionando")
}
else {
    console.log("Problema encontrado")
}

let pedestres = [
    
]

let permitido = true

if(permitido) {
    pedestres.push(["Matias", 31, "Masculino"])
    console.log(pedestres)
}
else {
    console.log("Algo deu errado")
}

let user = "Jose"
let cargo = "Casdastrador"

if (user ==="Jose" && cargo === "Casdastrador") {
    pedestres.push(["Maria", "30", "Feminino"] )
    console.log(pedestres)
     }
   else {
    console.log("Algo deu errado")
}  


let people1 = "Visitante Cadastrado"
let people2 = "Funcionário Cadastrado"
let people3 = "Pessoa com comportamento estranho!"
let people4 = "Dono"

switch (people1) {
    case "Funcionário Cadastrado":
        console.log("Seja bem-vindo a mais um dia de Trabalho")
        
        break;
    case "Visitante Cadastrado":
        console.log("Seja bem-vindo, como posso ajudá-lo?")
        
        break;

    default:
        console.log("Identifique-se!!!")
        break;
}

switch (people2) {
    case "Funcionário Cadastrado":
    case "Dono":
        console.log("Seja bem-vindo a mais um dia de Trabalho")
        
        break;
    case "Visitante Cadastrado":
        console.log("Seja bem-vindo, como posso ajudá-lo?")
        
        break;

    default:
        console.log("Identifique-se!!!")
        break;
}

switch (people3) {
    case "Funcionário Cadastrado":
        console.log("Seja bem-vindo a mais um dia de Trabalho")
        
        break;
    case "Visitante Cadastrado":
        console.log("Seja bem-vindo, como posso ajudá-lo?")
        
        break;

    default:
        console.log("Identifique-se!!!")
        break;
}

switch (people4) {
    case "Funcionário Cadastrado":
    case "Dono":
        console.log("Seja bem-vindo a mais um dia de Trabalho")
        
        break;
    case "Visitante Cadastrado":
        console.log("Seja bem-vindo, como posso ajudá-lo?")
        
        break;

    default:
        console.log("Identifique-se!!!")
        break;
}

for (let i = 0; i < 10; i++)
{
    console.log(i)
    console.log( i + " Adicionado + 1")
}

for (let i = 1; i <= 10; i++)
{
    console.log("Tabudada de 5 : " + i + " Vezes 5 = " + i * 5)
}

let vidaPersonagem = 0

for (let i = 0; i <= 100; i += 10)
{
    vidaPersonagem += 10
    console.log("Tomou porção mágica " + i)
}

let count = 0

while(count < 3) {
    console.log("testando...")
    count++
}
let conta = 0
do {
console.log("ola")
conta++
} while (conta <3)