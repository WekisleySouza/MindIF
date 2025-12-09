const ramdomNumber = (min, max) => Math.floor(Math.random() * (max - min) + min)

const waitTime = ms => new Promise(resolve => setTimeout(resolve, ms))

export {
    ramdomNumber,
    waitTime
}