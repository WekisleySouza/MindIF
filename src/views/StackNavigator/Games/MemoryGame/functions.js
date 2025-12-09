const createArray = (number) => new Array(number).fill(0)

const ramdomNumber = (min, max) => Math.floor(Math.random() * (max - min) + min)

const crateArrayNumbers = (number) => {
    let array = []
    for(let i = 0; i < number; i++){
        array.push(i)
        array.push(i)
    }
    return array
}

const createMemoryGameArray = (number) => {
    let ids = crateArrayNumbers(number/2)
    let array = createArray(number)
    return array.map(_ => {
        let id = ramdomNumber(0, ids.length)
        let number = ids[id]
        ids.splice(id, 1)
        return {
            opened: false,
            fixed: false,
            number
        }
    })
}

export {
    createMemoryGameArray,
    createArray
}