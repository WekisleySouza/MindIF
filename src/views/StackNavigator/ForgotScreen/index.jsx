import React, { Component } from 'react'
import { View, Text, ImageBackground, TextInput, TouchableOpacity } from 'react-native'
import { forgotPassword } from '../../../functions/signinEmail'
import { styles } from './styles'

import backgroundImg from '../../../images/background.jpeg'

export default class ForgotPage extends Component {
    
    constructor(props){
        super(props)

        this.state = {
            email: '',
        }
    }

    changeEmail = newEmail => {
        let newState = this.state
        newState.email = newEmail
        this.setState(newState)
    }

    recover = () => {
        forgotPassword(this.state.email)
        this.props.navigation.navigate('LoginPage')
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
                        <Text style={styles.titleText}>Recuperar</Text>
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
                    </View>
                    <View style={styles.loginButtonContainer}>
                        <TouchableOpacity onPress={this.recover}>
                            <View style={styles.loginButton}>
                                <Text style={styles.loginText}>Recuperar</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.otherOptionsContainer} />
                </View>
            </ImageBackground>
        )
    }
}