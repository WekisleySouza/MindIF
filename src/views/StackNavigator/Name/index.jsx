import React, { Component } from "react"
import { 
    View,
    Text,
    ImageBackground,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    Alert,
} from "react-native"
import Icon from 'react-native-vector-icons/FontAwesome'
import Terms from "./Terms"

import { connect } from "react-redux"
import { changeUserName, uploadUserData, changeLogged, saveUserState } from "../../../Redux/userStateSlice"
import { styles } from "./styles"

class Name extends Component {

    constructor(props){
        super(props)

        this.state = {
            showTerms: false,
            allowTerms: false,
            name: '',
            accountId: ''
        }
    }
    
    nextScreen = () => {
        if(this.state.name !== '' && this.state.allowTerms){
            this.props.changeUserName(this.state.name)
            this.props.changeLogged(true)
            this.props.uploadUserData()
            this.props.saveUserState()
            this.props.navigation.navigate('TabRoute')
        } else {
            Alert.alert('Impossível continuar!', 'Certifique-se de que aceitou os termos e digitou o seu nome.')
        }
    }

    setAllowTerms = value => {
        let newState = this.state
        newState.allowTerms = value
        this.setState(newState)
    }

    setShowTerms = value => {
        let newState = this.state
        newState.showTerms = value
        this.setState(newState)
    }

    setName = value => {
        let newState = this.state
        newState.name = value
        this.setState(newState)
    }

    selectionBox = () => {
        return (
            <TouchableWithoutFeedback onPress={() => this.setAllowTerms(!this.state.allowTerms) }>
                <View style={styles.selectionBoxContainer}>
                    {
                        this.state.allowTerms
                        ? <Icon name='check' size={20} color='#30F2F2'/>
                        : false 
                    }
                </View>
            </TouchableWithoutFeedback>
        )
    }
    
    render(){
        return (
            <ImageBackground source={require('../../../images/background.jpeg')}
                resizeMode='cover'
                style={{
                    width: '100%',
                    height: '100%',
                }}
            >
                {
                    this.state.showTerms
                    ? <Terms onCancel={() => this.setShowTerms(false)} />
                    : false
                }
                <View style={styles.container}>
                    <View style={styles.titleContainer}>
                        <Text style={styles.titleText}>OLÁ,</Text>
                        <Text style={styles.titleText}>COMO SE CHAMA?</Text>
                    </View>
                    <View style={styles.inputContainer}>
                        <TextInput
                            cursorColor='#FFF'
                            style={styles.input}
                            onChangeText={text => this.setName(text)}
                        />
                    </View>
                    <View style={{ flex: 1 }}>
                        <TouchableOpacity style={styles.buttonContainer} onPress={() => this.nextScreen()}>
                            <View style={styles.button}>
                                <Text style={styles.buttonText}>Continuar</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.termsContainer}>
                        {this.selectionBox()}
                        <Text style={styles.termsText}>Aceitar </Text>
                        <TouchableOpacity onPress={() => this.setShowTerms(true)}>
                            <Text style={[styles.termsText, { textDecorationLine: 'underline' }]}> 
                                termos de uso
                            </Text>
                        </TouchableOpacity>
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
    changeUserName,
    uploadUserData,
    changeLogged,
    saveUserState
}

export default connect(mapStoreToProps, mapDispatchToProps)(Name)