function fillArrayNumbers(axe){
    const iStart = axe == 'x' ? 1 : 0
    const iStep = axe == 'x' ? 1 : 10
    return Array(7).fill(0).map((value, index) => {
        return (iStart + iStep * index)
    }, [6])
}

const calculatePercent = number => {
    const percent = number / 60 * (100 / 60)
    return (percent > 100) ? '115%' : percent + '%'
}

export {
    fillArrayNumbers,
    calculatePercent,
}