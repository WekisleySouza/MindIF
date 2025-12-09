import AsyncStorage from "@react-native-async-storage/async-storage"

const setData = async (storageName, data) => {
    try {
        const jsonData = JSON.stringify(data)
        await AsyncStorage.setItem(storageName, jsonData)
    } catch (err) {
        console.log('Não foi possivel salvar asyncStorage no ', storageName)
    }
}

const getData = async (storageName) => {
    try{
        const jsonValue = await AsyncStorage.getItem(storageName)
        return jsonValue != null ? JSON.parse(jsonValue) : null
    }catch(err){
        console.log('Não foi possível carregar dados asyncStorage do ', storageName)
    }
}

const getUserAsync = async () => {
    return await getData('userState')
    .then(userState => {
        console.log("userState carregado no async!")
        return userState
    })
    .catch( _ => console.log("Não foi possível carregar o userState no async."))
}

const setUserAsync = async (data) => {
    return await setData('userState', data)
    .then( _ => console.log("userState salvo no async!"))
    .catch( _ => console.log("Não foi possível salvar o userState no async."))
}

const getPhrasesAsync = async () => {
    return await getData('Phrases')
    .then(Phrases => {
        console.log("Phrases carregado no async!")
        return Phrases
    })
    .catch( _ => console.log("Não foi possível carregar o Phrases no async."))
}

const setPhrasesAsync = async (data) => {
    return await setData('Phrases', data)
    .then( _ => console.log("Phrases salvo no async!"))
    .catch( _ => console.log("Não foi possível salvar o Phrases no async."))
}

export {
    setData,
    getData,
    getUserAsync,
    setUserAsync,
    getPhrasesAsync,
    setPhrasesAsync
}