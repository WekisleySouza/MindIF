import React, { Component } from "react"
import { View, Text, ImageBackground, BackHandler, Alert } from "react-native"

import Button from "./Button"

import { changeLogged, changeUserName, resetPontuation, resetUserState, saveUserState, uploadUserData } from "../../../Redux/userStateSlice"
import { connect } from "react-redux"
import ChangeName from "./ChangeName"
import { styles } from "./styles"

import backgroundImg from '../../../images/background.jpeg'

class Settings extends Component {

    constructor(props){
        super(props)

        this.state ={
            resetPontuation: this.props.resetPontuation,
            showChangeName: false,
            newName: ''
        }
    }
    
    componentDidMount = () => {
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', () => this.backAction)
    }

    componentWillUnmount = () => {
        this.backHandler.remove()
    }

    backAction = () => {
        return false
    }

    changeNewName = newName => {
        let newState = this.state
        newState.newName = newName
        this.setState(newState)
    }

    changeShowChangeName = () => {
        let newState = this.state
        newState.showChangeName = !this.state.showChangeName
        this.setState(newState)
    }

    confirmNewName = () => {
        if(this.state.newName != ''){
            this.props.changeUserName(this.state.newName)
            this.props.saveUserState()
            this.props.uploadUserData()
        }
        this.changeShowChangeName()
    }

    resetButton = () => {
        Alert.alert(
            'Resetar pontuação',
            'Você tem certeza que deseja resetar sua pontuação?',
            [
                {
                    text: 'Sim',
                    onPress: () => this.state.resetPontuation()
                },
                {
                    text: 'Não',
                    style: 'cancel'
                }
            ]
        )
    }

    logout = () => {
        this.props.uploadUserData()
        this.props.resetUserState()
        this.props.navigation.navigate('LoginPage')
    }

    render(){
        return (
            <ImageBackground source={backgroundImg}
                resizeMode='cover'
                style={{
                    width: '100%',
                    height: '100%'
                }}
            >
                <View style={styles.container}>
                    {
                        this.state.showChangeName
                        ? <ChangeName
                            onCancel={this.changeShowChangeName}
                            onConfirm={this.confirmNewName}
                            onChangeName={this.changeNewName}
                        />
                        : false
                    }
                    <View style={styles.titleContainer}>
                        <Text style={styles.titleText}>Configuração</Text>
                    </View>
                    <View style={styles.contentContainer}>
                        <View style={styles.accountContainer}>
                            <View style={styles.contentTitleContainer}>
                                <Text style={styles.contentTitleText}>Conta</Text>
                            </View>
                            <View style={styles.buttonsContainer}>
                                <Button style={styles.button} text='Alterar nome' func={() => this.changeShowChangeName()} />
                                <Button style={styles.button} text='Resetar pontuação' func={() => this.resetButton()} />
                                <Button style={styles.button} text='Sair da conta' func={() => this.logout()} />
                            </View>
                        </View>
                    </View>
                </View>
            </ImageBackground>
        )
    }
}

const mapStoreToProps = state => ({})

const mapDispatchToProps = {
    resetPontuation,
    uploadUserData,
    changeLogged,
    changeUserName,
    saveUserState,
    resetUserState
}

export default connect(mapStoreToProps, mapDispatchToProps)(Settings)