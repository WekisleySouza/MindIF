import React, { Component } from "react";
import { AppState, BackHandler, ImageBackground, View, Text, ScrollView, Alert } from "react-native";
import Sound from 'react-native-sound'

import ModalCharging from "./ModalCharging"
import Header from "./Header"
import StopWatchView from "../../../components/StopWatchView"
import { downloadFile } from "../../../functions/firebaseStorage"

import backgroundImg from '../../../images/background.jpeg'

import { 
    increasePontuationOfTime, 
    increaseLastTimes,
    increaseCurrentSequence,
    updateInRange,
    uploadUserData,
    saveUserState
} from "../../../Redux/userStateSlice"
import { connect } from "react-redux";
import { styles } from "./styles";

class Exercice extends Component {

    constructor(props){
        super(props)

        this.state = {

            title: props.route.params.name,
            desc: props.route.params.description,
            soundLink: props.route.params.soundLink,
            idPratice: props.route.params.id,

            timer: null,
            startStopText: 'Start',
            initialTime: 0,
            seconds: 0,
            intervalTime: props.initialTime - (props.initialTime / 5),
            utilization: null,
            unsavedTime: 0,
            ambientSound: null,
            intervalSound: null,
            finalSound: null,

            popupChargingIsVisible: true
        }

    }
    
    componentDidMount = () => {
        this.declareInitialStates()
        this.badConnectionCountDown()
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.backAction)
        this.stateHandler = AppState.addEventListener('change', this.changeState)
    }
    
    componentWillUnmount = () => {
        this.backHandler.remove()
        this.stateHandler.remove()
        this.props.uploadUserData()
    }
    
    backAction = () => {
        this.updateAllData()
        this.state.intervalSound.pause()
        this.state.finalSound.pause()
        this.clear()
        this.props.navigation.goBack()
        return true
    }
    
    badConnection = () => {
        Alert.alert('Erro!', 'Não foi possível carregar o audio, verifique a sua conexão com a internet!')
        this.props.navigation.goBack()
    }

    badConnectionCountDown = () => {
        setTimeout(() => {
            if(this.state.ambientSound === null){
                this.badConnection()
            }
        }, 20000)
    }
    
    declareInitialStates = () => {
        setTimeout(() => {
            downloadFile(this.state.soundLink).then(sound => {
                this.setAmbientSound(sound)
            })
            AppState.addEventListener('change', () => this.inactive)
            this.setSounds()
            this.setNewIntervalTime()
        }, 5)
    }

    playAmbientSound = () => {
        this.state.ambientSound.play((succes, err) => {
            if(succes){
                console.log('Audio played: ', succes)
            }else{
                console.log('Audio not played: ', err)
            }
        })
    }

    pauseAmbientSound = () => {
        this.state.ambientSound.pause()
    }

    resetAmbientSound = () => {
        this.state.ambientSound.reset()
    }

    setNewInitialTime = () => {
        let newState = this.state
        newState.initialTime = Math.floor(this.state.ambientSound.getDuration())
        newState.seconds = newState.initialTime
        newState.intervalTime = newState.initialTime - (newState.initialTime / 5)
        this.setState(newState)
    }

    setAmbientSound = (ambientSound) => {
        Sound.setCategory('AudioProcessing', false)
    
        let newState = this.state
        
        newState.ambientSound = new Sound(ambientSound, Sound.MAIN_BUNDLE, err => {
            if(err){
                console.log('Falha ao carregar audio de ambientação: ', err)
                this.badConnection()
                return
            }

            setTimeout(() => {
                let newState = this.state
                newState.popupChargingIsVisible = false
                this.setNewInitialTime()
            }, 1000)
        })
        newState.ambientSound.setVolume(.8)

        this.setState(newState)
    }
    
    setSounds = () => {
        let newState = this.state
        
        newState.intervalSound = new Sound(require('../../../sounds/tigelaTibetana.mp3'), Sound.MAIN_BUNDLE, err => {
            if(err){
                console.log('Falha ao carregar audio de intervalo: ', err)
                return
            }
        })
        newState.intervalSound.setVolume(.6)

        newState.finalSound = new Sound(require('../../../sounds/sinoTibetano.mp3'), Sound.MAIN_BUNDLE, err => {
            if(err){
                console.log('Falha ao carregar audio de finalização: ', err)
                return
            }
        })
        newState.finalSound.setVolume(.6)

        this.setState(newState)
    }

    setNewIntervalTime = () => {
        let newState = this.state
        newState.intervalTime = this.state.intervalTime - (this.state.initialTime - (this.state.initialTime / 5))
        this.setState(newState)
    }

    playOrPause = () => {
        this.startStop()
    }

    startStop = () => {
        if(this.state.timer == null){
            let newState = this.state
            newState.startStopText = 'Stop'
            this.setState(newState)
            
            if(this.state.seconds == this.state.initialTime){
                this.state.intervalSound.play()
            }
            
            this.playAmbientSound()
            
            this.state.timer = setInterval(() => {

                let newState = this.state
                newState.seconds -= 1
                newState.unsavedTime += 1
                this.setState(newState)

                
                if(this.state.seconds < 0){
                    this.state.finalSound.play()
                    this.finalTime()
                }
                
                if(this.state.intervalTime > this.state.seconds && this.state.seconds > 10 && this.state.initialTime > 20){
                    this.state.intervalSound.play()
                    this.setNewIntervalTime()
                }

            }, 1000)
            

        } else {
            clearInterval(this.state.timer)
            let newState = this.state
            newState.startStopText = "Start"
            newState.timer = null
            this.setState(newState)
            this.state.intervalSound.pause()
            this.state.finalSound.pause()
            this.pauseAmbientSound()
        }
    }

    clear = () => {
        clearInterval(this.state.timer)
        let newState = this.state
        newState.startStopText = 'Start'
        newState.seconds = newState.initialTime
        this.setState(newState)
        this.resetAmbientSound()
        
        this.declareInitialStates()
    }
    
    finalTime = () => {
        this.updateAllData()
        this.clear()
    }
    
    changeState = (state) => {
        if(state != 'active' && this.state.startStopText == 'Start'){
            this.updateAllData()
            let newState = this.state
            newState.unsavedTime = 0
            this.setState(newState)
        }
    }
    
    updateAllData = () => {
        if(this.state.unsavedTime != 0){
            this.props.updateInRange()
            this.props.increaseCurrentSequence()
            this.props.increasePontuationOfTime(this.state.unsavedTime)
            this.props.increaseLastTimes(this.state.unsavedTime)
            this.props.saveUserState()
        }
    }

    render(){
        return (
            <ImageBackground
                source={backgroundImg}
                resizeMode='cover'
                style={{
                    width: '100%',
                    height: '100%'
                }}
            >
                {
                    this.state.popupChargingIsVisible
                    ? <ModalCharging
                        isVisible={this.state.popupChargingIsVisible}
                        onCancel={ () => {} }
                    />
                    : false
                }
                <View style={styles.container}>
                    <Header {...this.props} title={this.state.title} aditionalFunction={() => this.backAction()} />
                    <View style={styles.textContainer}>
                        <ScrollView style={{ flex: 1 }}>
                            <Text style={styles.text}>{this.state.desc}</Text>
                        </ScrollView>
                    </View>
                    <View style={styles.timerContainer}>
                    <View style={styles.container}>
                        <View style={styles.watchContainer}>
                            <StopWatchView 
                                state={this.state.startStopText}
                                seconds={this.state.seconds}
                                total={this.state.initialTime}
                                func={this.playOrPause}
                            />
                        </View>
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
    increasePontuationOfTime,
    increaseLastTimes,
    increaseCurrentSequence,
    updateInRange,
    uploadUserData,
    saveUserState
}

export default connect(mapStoreToProps, mapDispatchToProps)(Exercice)