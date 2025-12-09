import React, { Component } from 'react'
import { View, Text, ImageBackground, TextInput, TouchableOpacity, Alert } from 'react-native'

import { createUserAccount } from '../../../functions/signinEmail'

import { changeUserId, saveUserState, changeLogged, updateLogin } from '../../../Redux/userStateSlice'
import { connect } from 'react-redux'

import backgroundImg from '../../../images/background.jpeg'
import { styles } from './styles'

class RegisterPage extends Component {
    
    constructor(props){
        super(props)

        this.state = {
            email: '',
            password: '',
            passwordConfirmation: ''
        }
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

    changePasswordConfirmation = newPassword => {
        let newState = this.state
        newState.passwordConfirmation = newPassword
        this.setState(newState)
    }
    
    register = (email, password) =>  {
        if(this.state.password == this.state.passwordConfirmation){
            createUserAccount(email, password).then(userId => {
                if(userId){
                    this.props.changeUserId(userId)
                    this.props.changeLogged(true)
                    this.props.updateLogin({email, password})
                    this.props.navigation.navigate('Name')
                }
            })
        } else {
            Alert.alert('Cuidado', 'As senhas devem coincidir!')
        }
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
                        <Text style={styles.titleText}>Cadastro</Text>
                    </View>
                    <View style={styles.emailAndPassContainer}>
                        <View style={styles.infoTextContainer}>
                            <Text style={styles.infoText}>Email:</Text>
                        </View>
                        <View style={styles.textInputContainer}>
                            <TextInput 
                                style={styles.textInput}
                                onChangeText={email => this.changeEmail(email)}
                            />
                        </View>
                        <View style={styles.infoTextContainer}>
                            <Text style={styles.infoText}>Senha:</Text>
                        </View>
                        <View style={styles.textInputContainer}>
                            <TextInput
                                style={styles.textInput}
                                secureTextEntry={true}
                                onChangeText={password => this.changePassword(password)}
                            />
                        </View>
                        <View style={styles.infoTextContainer}>
                            <Text style={styles.infoText}>Confirmar senha:</Text>
                        </View>
                        <View style={styles.textInputContainer}>
                            <TextInput
                                style={styles.textInput}
                                secureTextEntry={true}
                                onChangeText={password => this.changePasswordConfirmation(password)}
                            />
                        </View>
                    </View>
                    <View style={styles.loginButtonContainer}>
                        <TouchableOpacity onPress={() => this.register(this.state.email, this.state.password)}>
                            <View style={styles.loginButton}>
                                <Text style={styles.loginText}>Cadastrar</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.otherOptionsContainer} />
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
    changeLogged,
    saveUserState
}

export default connect(mapStoreToProps, mapDispatchToProps)(RegisterPage)