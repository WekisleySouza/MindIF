import { onAuthStateChanged } from 'firebase/auth'
import React, { Component } from 'react'
import { View, Text, ImageBackground, TextInput, TouchableOpacity, Alert } from 'react-native'
import { auth } from '../../../configs/firebaseconfig'
import { loginUser } from '../../../functions/signinEmail'
import { BackHandler } from 'react-native';

import { changeUserId, downloadUserData, changeLogged, saveUserState, updateLastTimesWeek, applyInactivityPenality, updateLogin } from '../../../Redux/userStateSlice'
import { connect } from 'react-redux'
import { readOnlineUserData } from '../../../functions/firebase'
import { styles } from './styles'

import backgroundImg from '../../../images/background.jpeg'

class LoginPage extends Component {
    
    constructor(props){
        super(props)

        this.state = {
            email: '',
            password: '',
        }
    }
    
    componentDidMount = () => {
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', () => true)
    }

    componentWillUnmount = () => {
        this.backHandler.remove()
    }

    changeEmail = newEmail => {
        let newState = this.state
        newState.email = newEmail
        this.setState(newState)
    }

    changePassword = newPassword => {
        let newState = this.state
        newState.password = newPassword
        this.setState(newState)
    }

    downloadUser = async (idUser) => {
        await readOnlineUserData(idUser).then(userData => {
            this.props.downloadUserData(userData)
        }).catch(err => console.log('Erro: ', err))
    }
    
    login = (email, password) =>  {
        loginUser(email, password)
        .then(idUser => {
            this.props.changeUserId(idUser)
            this.downloadUser(idUser).then(_ => {
                onAuthStateChanged(auth, _ => {
                    if(idUser){
                        this.props.changeLogged(true)
                        this.props.applyInactivityPenality()
                        this.props.updateLastTimesWeek()
                        this.props.updateLogin({email, password})
                        this.props.saveUserState()
                        this.props.navigation.navigate('TabRoute')
                    }else{
                        Alert.alert('Não foi possível fazer login!', 'Verifique se as informações da conta estão corretas.')
                    }
                })
            })
        }).catch(err => console.log('Login mal sucedido!'))
    }
    
    forgotPassword = () => {
        this.props.navigation.navigate('ForgotPage')
    }

    continueWithoutLogin = () => {
        this.props.navigation.navigate('Name', {nonAccount: true})
    }
    
    register = () => {
        this.props.navigation.navigate('RegisterPage')
    }    
    
    render(){
        return(
            <ImageBackground source={backgroundImg}
                    resizeMode='cover'
                    style={{
                        width: '100%',
                        height: '100%',
                    }}
                    >   
                <View style={styles.container}>
                    <View style={styles.titleContainer}>
                        <Text style={styles.titleText}>Login</Text>
                    </View>
                    <View style={styles.emailAndPassContainer}>
                        <View style={styles.infoTextContainer}>
                            <Text style={styles.infoText}>Email:</Text>
                        </View>
                        <View style={styles.textInputContainer}>
                            <TextInput 
                                style={styles.textInput}
                                cursorColor='#FFF'
                                onChangeText={email => this.changeEmail(email)}
                            />
                        </View>
                        <View style={styles.infoTextContainer}>
                            <Text style={styles.infoText}>Senha:</Text>
                        </View>
                        <View style={styles.textInputContainer}>
                            <TextInput
                                style={styles.textInput}
                                cursorColor='#FFF'
                                secureTextEntry={true}
                                onChangeText={password => this.changePassword(password)}
                            />
                        </View>
                    </View>
                    <View style={styles.loginButtonContainer}>
                        <TouchableOpacity onPress={() => this.login(this.state.email, this.state.password)}>
                            <View style={styles.loginButton}>
                                <Text style={styles.loginText}>Login</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.otherOptionsContainer}>
                        <View style={styles.optionContainer}>
                            <TouchableOpacity onPress={this.register} style={styles.otherOptionsContainer}>
                                <Text style={styles.otherOptionsText}>Cadastre-se</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={[styles.optionContainer, {flex: 1}]}>
                            <TouchableOpacity onPress={this.forgotPassword} style={styles.otherOptionsContainer}>
                                <Text style={styles.otherOptionsText}>Esqueci minha senha</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.optionContainer}>
                            <TouchableOpacity onPress={this.continueWithoutLogin} style={styles.otherOptionsContainer}>
                                <Text style={styles.otherOptionsText}>Pular Login</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </ImageBackground>
        )
    }
}

const mapStoreToProps = state => ({
    user: state.userState
})

const mapDispatchToProps = {
    updateLogin,
    changeUserId,
    downloadUserData,
    changeLogged,
    saveUserState,
    applyInactivityPenality,
    updateLastTimesWeek
}

export default connect(mapStoreToProps, mapDispatchToProps)(LoginPage)