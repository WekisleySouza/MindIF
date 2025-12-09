import { createSlice } from "@reduxjs/toolkit"
import { setUserAsync } from "../functions/asyncStorage"
import { 
    arrayDateToString,
    dateIsEquals,
    getDateArray,
    stringDateToArray,
    dateIsYesterday,
    dateIsThisWeek,
    getDaysBetweenDates,
    findMaxDate,
    todayString
} from "../functions/reduxUserAux"
import { addDataWithId } from "../functions/firebase"

const userStateSlice = createSlice({
    name: "userState",
    initialState: {
        userId: '',
        userName: 'Sem nome',
        rankingName: '',
        profileImg: null,
        pontuation: 0,
        biggestSequence: 1,
        currentSequence: 1,
        lastTimes: [{day: '0/0/0', time: 0}, {day: '0/0/0', time: 0}, {day: '0/0/0', time: 0},
        {day: '0/0/0', time: 0}, {day: '0/0/0', time: 0}, {day: '0/0/0', time: 0}, {day: '0/0/0', time: 0},],
        inRange: false,
        email: '',
        password: '',
        logged: false
    },
    reducers: {
        uploadUserData: state => {
            const userState = {
                nome_usuario: state.userName,
                nome_ranking: state.rankingName,
                imagem_perfil: state.profileImg,
                pontuacao: state.pontuation,
                maior_sequencia: state.biggestSequence,
                atual_sequencia: state.currentSequence,
                sequencias: state.lastTimes
            }
            addDataWithId('Usuarios', userState, state.userId)
            .catch(err => console.log('Não foi possível fazer o upload dos dados para a núvem!'))
            return state
        },
        downloadUserData: (state, userData) => {
            return {
                ...state,
                userId: userData.payload.id,
                userName: userData.payload.nome_usuario,
                rankingName: userData.payload.nome_ranking,
                profileImg: userData.payload.imagem_perfil,
                pontuation: userData.payload.pontuacao,
                biggestSequence: userData.payload.maior_sequencia,
                currentSequence: userData.payload.atual_sequencia,
                lastTimes: userData.payload.sequencias
            }
        },
        updateUserState: (state, userState) => {
            let newState = {
                ...state,
                userId: userState.payload.userId,
                userName: userState.payload.userName,
                rankingName: userState.payload.rankingName,
                profileImg: userState.payload.profileImg,
                pontuation: userState.payload.pontuation,
                biggestSequence: userState.payload.biggestSequence,
                currentSequence: userState.payload.currentSequence,
                lastTimes: userState.payload.lastTimes,
                inRange: userState.payload.inRange,
                email: userState.payload.email,
                password: userState.payload.password,
                logged: userState.payload.logged
            }
            return newState
        },
        saveUserState: state => {
            setUserAsync(state)
            return state
        },
        resetUserState: state => {
            let newState = {
                ...state,
                userId: '',
                userName: 'Sem nome',
                rankingName: '',
                profileImg: null,
                pontuation: 0,
                biggestSequence: 1,
                currentSequence: 1,
                lastTimes: [{day: '0/0/0', time: 0}, {day: '0/0/0', time: 0}, {day: '0/0/0', time: 0},
                {day: '0/0/0', time: 0}, {day: '0/0/0', time: 0}, {day: '0/0/0', time: 0}, {day: '0/0/0', time: 0}],
                inRange: false,
                email: '',
                password: '',
                logged: false
            }
            setUserAsync(newState)
            return newState
        },
        changeUserId: (state, newId) => {
            return { ...state, userId: newId.payload}
        },
        changeUserName: (state, newName) => {
            return { ...state, userName: newName.payload}
        },
        changeBiggestSequence: (state, value) => {
            return { ...state, biggestSequence: value.payload}
        },
        changeLogged: (state, value) => {
            return { ...state, logged: value.payload}
        },
        changeProfileImg: (state, img) => {
            return { ...state, profileImg: img.payload}
        },
        applyInactivityPenality: state => {
            let newState = {...state}
            const maxDate = findMaxDate(newState.lastTimes.map(value => value.day).filter(date => date != '0/0/0'))
            if(!maxDate) return { ...state }
            const diferenceOfDays = getDaysBetweenDates(maxDate, todayString())
            const penality = Math.floor(diferenceOfDays / 7) * 10
            return { ...state, pontuation: newState.pontuation - penality}
        },
        updateLogin: (state, value) => {
            console.log('O login: ', value.payload)
            return { ...state, email: value.payload.email, password: value.payload.password }
        },
        updateRankingName: (state, newName) => {
            return { ...state, rankingName: newName.payload}
        },
        updateInRange: state => {
            const today = new Date()
            const todayArray = getDateArray(today)
            const todayDay = today.getDay() == 0 ? 6 : today.getDay()
            const arrayTodayRegisteredInLastTimes = stringDateToArray(state.lastTimes[todayDay].day)
            const newDay = !dateIsEquals(todayArray, arrayTodayRegisteredInLastTimes)
            const yesterday = today.getDay() == 0 ? 6 : today.getDay() - 1
            const isInRange = dateIsYesterday(stringDateToArray(state.lastTimes[yesterday].day))
            return newDay ? { ...state, inRange: isInRange} : { ...state }
        },
        updateLastTimesWeek: state => {
            let newLastTimes = state.lastTimes.map(value => {
                return dateIsThisWeek(value.day) 
                ? {...value}
                : {day: '0/0/0', time: 0}
            })
            return { ...state, lastTimes: newLastTimes}
        },
        increasePontuationOfTime: (state, time) => {
            const newPontuation = state.pontuation + Math.trunc(time.payload / 30)
            return { ...state, pontuation: newPontuation }
        },
        increasePontuation: (state, pontuation) => {
            const newPontuation = state.pontuation + Math.trunc(pontuation.payload)
            return { ...state, pontuation: newPontuation }
        },
        increaseLastTimes: (state, time) => {
            let newLastTimes = [ ...state.lastTimes ]
            const today = new Date()
            const todayDay = today.getDay()
            const todayArray = getDateArray(today)
            newLastTimes[todayDay] = {
                day: arrayDateToString(todayArray), 
                time: newLastTimes[todayDay].time + time.payload
            }
            return {
                ...state,
                lastTimes: [ ...newLastTimes ]
            }
        },
        increaseCurrentSequence: state => {
            const today = new Date()
            const todayArray = getDateArray(today)
            const lastTimeArray = stringDateToArray(state.lastTimes[today.getDay()].day)
            const newDay = !dateIsEquals(todayArray, lastTimeArray)
            let newBiggestSequence = state.biggestSequence
            let newCurrentSequence = state.currentSequence
            if(newDay){
                newBiggestSequence = state.biggestSequence < state.currentSequence ? state.currentSequence : state.biggestSequence
                newCurrentSequence = state.inRange ? state.currentSequence + 1 : 1
            }
            return {
                ...state,
                biggestSequence: newBiggestSequence,
                currentSequence: newCurrentSequence
            }
        },
        resetPontuation: state => {
            return { ...state, pontuation: 0}
        },
        resetCurrentSequence: state => {
            return { ...state, currentSequence: 1}
        },
    }
})

export const {
    downloadUserData,
    uploadUserData,
    updateUserState,
    saveUserState,
    resetUserState,
    changeUserName,
    changeUserId,
    changeLogged,
    changeProfileImg,
    updateLogin,
    updateRankingName,
    updateInRange,
    updateLastTimesWeek,
    resetPontuation,
    resetCurrentSequence,
    applyInactivityPenality,
    increasePontuation,
    increasePontuationOfTime,
    increaseLastTimes,
    increaseCurrentSequence
} = userStateSlice.actions

export default userStateSlice.reducer