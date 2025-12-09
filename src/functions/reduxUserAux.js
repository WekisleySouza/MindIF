import { getData } from "./asyncStorage"

const getDateObjectFromArray = (dateArray) => {
    return new Date(parseInt(dateArray[2]), parseInt(dateArray[1]) - 1, parseInt(dateArray[0]))
}

const dateIsThisWeek = dateStr => {
    const dateString = dateStr.split('/')
    const date = getDateObjectFromArray(dateString)
    const today = new Date();
    const startWeek = new Date(today.getFullYear(), today.getMonth(), (today.getDate() - today.getDay()));
    const endWeek = new Date(startWeek.getFullYear(), startWeek.getMonth(), (startWeek.getDate() + 6));
    return startWeek <= date && date <= endWeek;
}

const getDaysBetweenDates = (startDate, endDate) => {
    const startArray = startDate.split('/')
    const endArray = endDate.split('/')
    const start = getDateObjectFromArray(startArray)
    const end = getDateObjectFromArray(endArray)
    const timeDifference = end.getTime() - start.getTime()
    const daysDifference = Math.floor(timeDifference / (1000 * 60 * 60 * 24))
    return daysDifference;
}
//14707
const todayArray = () => {
    const today = new Date()
    return getDateArray(today)
}

const todayString = () => todayArray().join('/')

const yesterdayArray = () => {
    let today = new Date()
    const yesterday = new Date(today.setDate(today.getDate() - 1))
    return getDateArray(yesterday)
}

const getDateArray = date => {
    let day = date.getDate()
    let month = date.getMonth() + 1
    let year = date.getFullYear()
    return [day, month, year]
}

const dateIsYesterday = (date) => {
    for(let i = 0; i < 3; i++){
        if(date[i] != yesterdayArray()[i]) return false
    }
    return true
}

const dateIsEquals = (date1, date2) => {
    for(let i = 0; i < 3; i++){
        if(date1[i] != date2[i]) return false
    }
    return true
}

const findMaxDate = (datesArray) => {
    if(datesArray.length == 0) return null
    const dateObjects = datesArray.map(dateStr => {
        const date = dateStr.split('/')
        return getDateObjectFromArray(date)
    })
    const maxDate = new Date(Math.max.apply(null, dateObjects))
    const formattedMaxDate = `${maxDate.getDate()}/${maxDate.getMonth() + 1}/${maxDate.getFullYear()}`
    return formattedMaxDate
}

const stringDateToArray = (date) => date.split('/')

const arrayDateToString = (date) => date[0] + '/' + date[1] + '/' +  date[2]

const loadUserState = (func) => {
    getData('userState').then(userState => {
        func({...userState})
    }).catch(err => {
        console.log("O userState ainda não existe! : ", err)
    })
}

export {
    todayArray,
    todayString,
    getDateArray,
    getDaysBetweenDates,
    dateIsYesterday,
    dateIsEquals,
    findMaxDate,
    stringDateToArray,
    arrayDateToString,
    loadUserState,
    dateIsThisWeek
}