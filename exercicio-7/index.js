let serviceMenu = ""
let waitingLine = ["joão", "amanda"]


do{
    let queue = ""
  for (let i = 0; i < waitingLine.length; i++) {
    queue += (i + 1) + "º " + waitingLine[i] + "\n"
  }


    serviceMenu = prompt(
        "fila de espera:\n " +
        queue +
        "\n MENU DE ATENDIMENTO \n" +
        " esccolha a alternativa que deseja: \n" +
        "a)novo paciente \n" +
        "b)consultar paciente \n" +
        "c)sair\n " 
    )

    switch(serviceMenu) {
        case "a" :
        waitingLine.push(prompt("insira o nome do paciente que irá ser adicionado: "))
        break

        case "b" :
        let consultedPatient = waitingLine.shift()
        alert("paciente consultado: " + consultedPatient)
        break

        case "c" :
        alert("saindo...")
        break
        default :
        alert("opcão invalida")
    }


}while(serviceMenu !== "c") 

let deckMenu = ""
let deckOfCards = []
let cardCount = 0

do{
    

    deckMenu = prompt(
        "quantidade de cartas no baralho: " + cardCount + " cartas" + "\n" +
        "\n MENU DO BARALHO \n" +
        " esccolha a alternativa que deseja: \n" +
        "a)Adicionar uma carta \n" +
        "b)Puxar uma carta \n" +
        "c)sair\n " 
    )

    switch(deckMenu) {
        case "a" :
        deckOfCards.push(prompt("insira o nome da carta que irá ser adicionado: "))
        cardCount++
        break

        case "b" :
        let drawnCards = deckOfCards.pop()
        alert("carta retirada: " + drawnCards)
        cardCount--
        break

        case "c" :
        alert("saindo...")
        break
        default :
        alert("opcão invalida")
    }


}while(deckMenu !== "c")

    /* dia - 5

onebitcode - 

Estruturas de dados

são um modo particular de armazenar e organizar dados de modo que possam ser usados eficientemente, facilinado sua busca e modificação

estutruturas de dados clássicas -

lista ligada

array - coleção de elementos que podem ser identificado por um indice

fila

pilha(stack)

arvore(tree)

estruturas de dados no javascript (e outras linguagens de alto-nivel)

listas(arrays)

dicionários(objetos)


valor e referencia

variáveis primitivas usam valor já valor se voce criar const1 e const2 usando o const1 voce cria um valor diferente 

e array usa referecia, então se voce mudar o arra2 que tem como referencia o array1, o array1 também ira mudar


arrays(vetores) -

é uma  estrutura do javascript para se trabalharcom todo tipo de lista


pode ser criado e utilizado atráves do colchotes []


let array = []
let array = [1,2, 4, 7]

array[0] = "ola"
array[1] = 42

dia - 6

Trabalhando com Arrays

 Para os comandos abaixo vamos considerar o seguinte array:

const arr = ["Frodo", "Sam", "Merry", "Pippin", "Gandalf", "Aragorn", "Legolas", "Gimli"]
Adicionando Elementos
// push: Adiciona um elemento no final do array e devolve o novo tamanho do array
let tamanho = arr.push("Boromir")
console.log(arr)
console.log(tamanho)

// unshift: Adiciona um elemento no começo do array e devolve o novo tamanho do array
tamanho = arr.unshift("Boromir")
console.log(arr)
console.log(tamanho)
Removendo Elementos
// pop: Remove um elemento no final do array e devolve o elemento removido
let elementoRemovido = arr.pop("Boromir")
console.log(arr)
console.log(elementoRemovido)

// shift: Remove um elemento no começo do array e devolve o elemento removido
elementoRemovido = arr.shift("Boromir")
console.log(arr)
console.log(elementoRemovido)
Pesquisando por um Elemento
// includes: Verifica se um certo elemento está presente no array 
const inclui = arr.includes("Gandalf")
console.log(inclui)

// indexOf: Encontra o índice que possui o elemento indicado, ou -1 caso ele não exista no array
const indice = arr.indexOf("Gandalf")
console.log(indice)
Cortando e Concatenando
// slice: Copia uma parte do array e devolve a parte copiada sem alterar o array original
const hobbits = arr.slice(0, 4)
// Também pode ser usado com números negativos referenciar o final do array
const outros = arr.slice(-4)
console.log(arr)
console.log(hobbits)
console.log(outros)

// concat: Junta dois ou mais arrays e/ou itens e devolve o resultado (sem alterar nenhum dos arrays)
const sociedade = hobbits.concat(outros, "Boromir")
console.log(sociedade)
console.log(hobbits)
console.log(outros)
Substituindo Elementos
// splice: Permite remover elementos em qualquer posição do array e substituir por novos
const elementosRemovidos = sociedade.splice(indice, 1, "Gandalf, o Cinzento")
console.log(elementosRemovidos)
console.log(sociedade)
Iterando sobre os Elementos
// Usando o for para percorrer cada elemento do array
for (let indice = 0; indice < sociedade.length; indice++) {
  const elemento = sociedade[indice]
  console.log(elemento + " se encontra na posição " + indice)
} */