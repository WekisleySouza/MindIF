import React, { Component } from "react";
import { View, ImageBackground, BackHandler, Text } from "react-native";
import Button from "./Button";
import { ramdomNumber, waitTime } from "../../../../functions/auxFunctions";
import NextWindown from "./NextWindown";
import {
    increasePontuation,
    uploadUserData,
    saveUserState
} from "../../../../Redux/userStateSlice"
import { connect } from "react-redux"
import Sound from "react-native-sound";
import { styles } from "./styles";

class SequencyGame extends Component {
    constructor(props){
        super(props)

        this.state = {
            rightAnswerSound: null,
            wrongAnswerSound: null,
            level: 1,
            points: 0,
            sequencyLength: 3,
            buttons: [],
            correctSequency: [],
            showPopup: false,
            isShowingCorrectSequency: false,
            popupMsg: '',
        }
    }

    componentDidMount = () => {
        this.setButtons()
        this.setSounds()
        this.generateCorrectSequency()
        this.showCorrectSequency()
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.exitAction)
    }

    componentWillUnmount = () => {
        this.backHandler.remove()
    }

    setSounds = () => {
        let newState = this.state
        
        newState.rightAnswerSound = new Sound(require('../../../../sounds/rightAnswer.mp3'), Sound.MAIN_BUNDLE, err => {
            if(err){
                console.log('Falha ao carregar audio para resposta certa: ', err)
                return
            }
        })
        newState.rightAnswerSound.setVolume(.6)

        newState.wrongAnswerSound = new Sound(require('../../../../sounds/wrongAnswer.mp3'), Sound.MAIN_BUNDLE, err => {
            if(err){
                console.log('Falha ao carregar audio para resposta certa: ', err)
                return
            }
        })
        newState.wrongAnswerSound.setVolume(.6)

        this.setState(newState)
    }

    setButtons = () => {
        let newState = this.state
        newState.buttons = [
            {id: 0, selected:false, func: this.buttonAction},
            {id: 1, selected:false, func: this.buttonAction},
            {id: 2, selected:false, func: this.buttonAction},
            {id: 3, selected:false, func: this.buttonAction},
            {id: 4, selected:false, func: this.buttonAction},
            {id: 5, selected:false, func: this.buttonAction},
        ]
        this.setState(newState)
    }

    generateCorrectSequency = () => {
        let newState = this.state
        for(let i = 0; i < this.state.sequencyLength; i++){
            let ramdomId = ramdomNumber(0, this.state.buttons.length)
            newState.correctSequency.push(ramdomId)
        }
        this.setState(newState)
    }

    changeShowingCorrectSequency = () => {
        let newState = this.state
        newState.isShowingCorrectSequency = !this.state.isShowingCorrectSequency
        this.setState(newState)
    }

    showCorrectSequency = async () => {
        this.changeShowingCorrectSequency()
        for(let i of this.state.correctSequency){
            await waitTime(500)
            let newState = this.state
            newState.buttons[i].selected = true
            this.setState(newState)
            await waitTime(500)
            newState.buttons[i].selected = false
            this.setState(newState)
        }
        this.changeShowingCorrectSequency()
    }

    isCorrectTouch = (id) => (id == this.state.buttons[this.state.correctSequency[0]].id)

    changeShowPupup = () => {
        let newState = this.state
        newState.showPopup = !newState.showPopup
        this.setState(newState)
    }

    changeButtonSelectedState = id => {
        let newState = this.state
        newState.buttons[id].selected = !newState.buttons[id].selected
        this.setState(newState)
    }

    sequencyIsUncomplished = _ => this.state.correctSequency.length > 0

    setNextLevel = _ => {
        let newState = this.state
        newState.level += 1
        newState.sequencyLength = newState.level * 2
        newState.showPopup = true
        newState.popupMsg = 'Parabéns! Vamos continuar?'
        this.setState(newState)
        this.generateCorrectSequency()
    }

    resetLevel = () => {
        let newState = this.state
        newState.level = 1
        newState.sequencyLength = 3
        newState.showPopup = true
        newState.correctSequency = []
        newState.popupMsg = 'A persistência trás evolução!'
        this.setState(newState)
        this.generateCorrectSequency()
    }

    buttonAction = async id => {
        this.changeButtonSelectedState(id)
        if(this.isCorrectTouch(id)){
            this.state.correctSequency.shift()
            this.state.rightAnswerSound.play()
            if(!this.sequencyIsUncomplished()){
                this.setNextLevel()
            }
        }else{
            this.state.wrongAnswerSound.play()
            this.props.increasePontuation(this.state.level) 
            this.props.saveUserState()
            this.resetLevel()
        }
        await waitTime(450)
        this.changeButtonSelectedState(id)
    }

    getButtons = () => this.state.buttons.map((button, key) => <Button key={key} {...button} isTouchable={!this.state.isShowingCorrectSequency} />)

    continueAction = () => {
        this.changeShowPupup()
        this.showCorrectSequency()
    }
    
    exitAction = () => {
        this.props.navigation.goBack()
        this.props.increasePontuation(this.state.level) 
        this.props.saveUserState()
        this.props.uploadUserData()
        return true
    }

    render(){
        return (
            <View>
                <ImageBackground
                    source={require('../../../../images/background.jpeg')}
                    resizeMode='cover'
                    style={{
                        width: '100%',
                        height: '100%'
                    }}
                >
                    <View style={styles.container}>
                        {this.state.showPopup ? <NextWindown level={this.state.level} msg={this.state.popupMsg} continueAction={this.continueAction} exitAction={this.exitAction}/> : false}
                        <View style={styles.headerContainer}>
                            <View style={styles.headerPointsContainer}>
                                <Text style={styles.headerContainerText}>Nível: {this.state.level}</Text>
                            </View>
                        </View>
                        <View style={styles.gameContainer}>
                            <View style={styles.fieldContainer}>
                                {this.getButtons()}
                            </View>
                        </View>
                    </View>
                </ImageBackground>
            </View>
        )
    }
}

const mapStoreToProps = state => ({
    user: state.userState
})

const mapDispatchToProps = {
    increasePontuation,
    uploadUserData,
    saveUserState
}

export default connect(mapStoreToProps, mapDispatchToProps)(SequencyGame)