import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth"
import { Alert } from "react-native"
import { auth } from "../configs/firebaseconfig"

const createUserAccount = async (email, password) => {
    let userAccountID = null
    return await createUserWithEmailAndPassword(auth, email, password)
    .then(userCredential => {
        const user = userCredential.user
        userAccountID = user.uid
        console.log(userAccountID)
        Alert.alert('Bem vindo!', 'Email registrado com sucesso!')
        return userAccountID
    })
    .catch(err => {
        const errCode = err.code
        const errMessage = err.message
        console.log('Erro ao criar usuário! Code: ', errCode, ' Message: ', errMessage)
        Alert.alert('Erro!', 'Por favor, verifique se o email é válido e se a senha possui mais de 6 digitos!')
    })
}

const loginUser = async (email, password) => {
    return await signInWithEmailAndPassword(auth, email, password)
    .then(userCredential => {
        const user = userCredential.user
        console.log('Usuário: ', user.uid)
        return user.uid
    })
    .catch(err => {
        const errCode = err.code
        const errMessage = err.message
        console.log('Erro fazer login! Code: ', errCode, ' Message: ', errMessage)
    })
}

const forgotPassword = email => {
    sendPasswordResetEmail(auth, email).then( _ => {
        Alert.alert('Sucesso!', 'Um email de recuperação foi enviado para o seu endereço!')
    }).catch(err => {
        console.log('Erro ao mandar email de verificação: ', err)
        Alert.alert('Erro!', 'Não foi possível enviar um email de verificação para este endereço!')
    })
}

export {
    createUserAccount,
    loginUser,
    forgotPassword
}