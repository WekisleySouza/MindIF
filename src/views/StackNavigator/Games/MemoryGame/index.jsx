import React, { Component } from "react";
import { View, ImageBackground, BackHandler, Text } from "react-native";
import Sound from "react-native-sound";

import { createMemoryGameArray } from "./functions";
import Card from "./Card";
import WinWindown from "./WinWindown";
import Timer from "./Timer";
import {
    increasePontuation,
    uploadUserData,
    saveUserState
} from "../../../../Redux/userStateSlice"
import { connect } from "react-redux";
import { waitTime } from "../../../../functions/auxFunctions";
import { styles } from "./styles";

import backgroundImg from '../../../../images/background.jpeg'

class MemoryGame extends Component {
    constructor(props){
        super(props)    

        this.state = {
            rightAnswerSound: null,
            wrongAnswerSound: null,
            cardsNumber: 4,
            pairedCards: 0,
            level: 1,
            moves: 0,
            points: 0,
            inRange: 1,
            flippedCards: [],
            table: [],
            msgPopup: '',
            showPopup: false,
            timerIsPaused: false,
            seconds: 0
        }
    }
    
    componentDidMount = () => {
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.exitAction)
        this.setTable(this.state.cardsNumber)
        this.setSounds()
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

    changePopupState = () => {
        let newState = this.state
        newState.showPopup = !newState.showPopup
        newState.timerIsPaused = newState.showPopup
        this.setState(newState)
    }

    changeTimer = time => {
        this.setState({
            ...this.state, 
            seconds: time
        })
    }

    increasePairedCards = () => {
        let newState = this.state
        newState.pairedCards += 2
        this.setState(newState)
    }

    setTable = (number) => {
        let newState = this.state
        newState.table = createMemoryGameArray(number)
        this.setState(newState)
    }

    closeCoupleOfCards = ()  => {
        let newState = this.state
        for(let id of this.state.flippedCards) {
            newState.table[id].opened = false
        }
        newState.flippedCards = []
        this.setState(newState)
    }

     resetFlippedCards = () => {
        let newState = this.state
        newState.flippedCards = []
        this.setState(newState)
    }

    isPair = () => {
        let idsIsEquals = this.state.table[this.state.flippedCards[0]].number == this.state.table[this.state.flippedCards[1]].number
        let indexesIsDiferent = this.state.flippedCards[0] != this.state.flippedCards[1]
        return idsIsEquals && indexesIsDiferent
    }

    fixCards = () => {
        let newState = this.state
        newState.table[this.state.flippedCards[0]].fixed = true
        newState.table[this.state.flippedCards[1]].fixed = true
        this.setState(newState)
    }

    increasePontuation = () => {
        let newState = this.state
        newState.points += this.state.inRange * 150
        this.setState(newState)
    }

    increaseInRange = () => {
        let newState = this.state
        newState.inRange += 1
        this.setState(newState)
    }

    resetInRange = () => {
        let newState = this.state
        newState.inRange = 1
        this.setState(newState)
    }

    winVerified = () =>  this.state.pairedCards >= (this.state.cardsNumber - 2)
    
    flippedCardsIsLessThanTwo = _ => this.state.flippedCards.length < 2

    flipCard = async id => {
        if(this.flippedCardsIsLessThanTwo()){
            let newState = this.state
            newState.table[id].opened = !this.state.table[id].opened
            newState.moves += 1
            newState.flippedCards.push(id)
            this.setState(newState)

            if(this.state.flippedCards.length > 1){
                if(this.isPair()){
                    if(this.winVerified()){
                        this.changePopupState()
                    }
                    this.fixCards()
                    this.resetFlippedCards()
                    this.increasePontuation()
                    this.increaseInRange()
                    this.increasePairedCards()
                    this.state.rightAnswerSound.play()
                }else{
                    this.resetInRange()
                    this.state.wrongAnswerSound.play()
                    await waitTime(1001)
                    this.closeCoupleOfCards()
                }
            }
        }else{
            this.state.wrongAnswerSound.play()
            this.closeCoupleOfCards()
        }
    }

    click = (id) => {
        if(!this.state.table[id].fixed) this.flipCard(id)
    }

    getCards = () => {
        return this.state.table.map((item, index) => {
            return  <Card key={index} {...item} onClick={ _ => this.click(index)} />
        })
    }

    aplyIncreasePontuationRule = () => {
        this.props.increasePontuation((((this.state.level * 30) / this.state.seconds)) * (this.state.points / 900))
    }
 
    continueAction = () => {
        this.aplyIncreasePontuationRule()
        newState = this.state
        newState.showPopup = false
        newState.timerIsPaused = false
        newState.cardsNumber = newState.cardsNumber >= 20 ? this.state.cardsNumber : this.state.cardsNumber + 4
        newState.pairedCards = 0
        newState.moves = 0
        newState.seconds = 0
        newState.level += 1
        newState.points = 0
        newState.inRange = 1
        newState.flippedCards = []
        newState.table = []
        this.props.saveUserState()
        this.setState(newState)
        this.setTable(this.state.cardsNumber)
    }
    
    exitAction = () => {
        this.aplyIncreasePontuationRule()
        this.props.saveUserState()
        this.props.uploadUserData()
        this.props.navigation.goBack()
        return true
    }

    render(){
        return (
            <View>
                <ImageBackground
                    source={backgroundImg}
                    resizeMode='cover'
                    style={{
                        width: '100%',
                        height: '100%'
                    }}
                >
                    <View style={styles.container}>
                        {
                            this.state.showPopup
                            &&
                            <WinWindown pontuation={this.state.points} msg={this.state.msgPopup} continueAction={this.continueAction} exitAction={this.exitAction}/>
                        }
                        <View style={styles.headerContainer}>
                            <View style={styles.headerPointsContainer}>
                                <Text style={styles.headerContainerText}>Pontuação: {this.state.points}</Text>
                            </View>
                            <View style={styles.headerTimerContainer}>
                                <View>
                                    <Text style={styles.headerContainerText}>Tempo: </Text>
                                </View>
                                <View>
                                    <Timer time={this.state.seconds} changeFunction={this.changeTimer} isPaused={this.state.timerIsPaused} />
                                </View>
                            </View>
                        </View>
                        <View style={styles.gameContainer}>
                            <View style={styles.fieldContainer}>
                                {this.getCards()}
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

export default connect(mapStoreToProps, mapDispatchToProps)(MemoryGame)