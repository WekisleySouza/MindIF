import React, { Component } from "react";
import { View, ImageBackground, Alert, BackHandler, AppState } from "react-native";
import Header from "../../../components/Header1";
import StopWatchView from "../../../components/StopWatchView"
import Sound from 'react-native-sound'

import Button from "../../../components/Button"
import { downloadFile } from "../../../functions/firebaseStorage"
import { styles } from "./styles";

import backgroundImg from '../../../images/background.jpeg'
import tibetanBowlnSound from '../../../sounds/tigelaTibetana.mp3'
import tibetanSinSound from '../../../sounds/sinoTibetano.mp3'

import { 
    increasePontuationOfTime, 
    increaseLastTimes,
    increaseCurrentSequence,
    updateInRange,
    uploadUserData,
    saveUserState
} from "../../../Redux/userStateSlice"
import { connect } from "react-redux";

class Timer extends Component {
    constructor(props){
        super(props)

        this.state = {
            timer: null,
            startStopText: 'Start',
            initialTime:props.route.params.initialTime,
            seconds: props.route.params.initialTime,
            intervalTime: props.route.params.initialTime - (props.route.params.initialTime / 5),
            utilization: null,
            unsavedTime: 0,
            ambientSound: null,
            intervalSound: null,
            finalSound: null
        }
        
        this.declareInitialStates()
    }

    componentDidMount = () => {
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

    changeState = (state) => {
        if(state != 'active' && this.state.startStopText == 'Start'){
            this.updateAllData()
            let newState = this.state
            newState.unsavedTime = 0
            this.setState(newState)
        }
    }

    declareInitialStates = () => {
        setTimeout(() => {
            if(this.props.ambientSoundLink){
                downloadFile(this.props.ambientSoundLink).then(sound => {
                    this.setAmbientSound(sound)
                })
            }
            this.setSounds()
            this.setNewIntervalTime()
        }, 5)
    }

    playAmbientSound = () => {
        if(this.props.ambientSoundLink){
            this.state.ambientSound.play((succes, err) => {
                if(succes){
                    console.log('Audio played: ', succes)
                }else{
                    console.log('Audio not played: ', err)
                }
            })
        }
    }

    pauseAmbientSound = () => {
        if(this.props.ambientSoundLink){
            this.state.ambientSound.pause()
        }
    }

    resetAmbientSound = () => {
        if(this.props.ambientSoundLink){
            this.state.ambientSound.reset()
        }
    }

    setNewInitialTime = () => {
        let newState = this.state
        newState.initialTime = Math.floor(this.state.ambientSound.getDuration())
        newState.seconds = newState.initialTime
        newState.intervalTime = newState.initialTime - (newState.initialTime / 5)
        this.setState(newState)
    }

    setAmbientSound = (ambientSound) => {
        Sound.setCategory('Ambient')
    
        let newState = this.state
        
        newState.ambientSound = new Sound(ambientSound, Sound.MAIN_BUNDLE, err => {
            if(err){
                Alert.alert('Audio carregando...', 'Espere que o áudio esteja carregado antes de iniciar!')
                console.log('Falha ao carregar audio de ambientação: ', err)
                return
            }

            this.setNewInitialTime()
        })
        newState.ambientSound.setVolume(.8)

        this.setState(newState)
    }
    
    setSounds = () => {
        Sound.setCategory('Playback')

        let newState = this.state
        
        newState.intervalSound = new Sound(tibetanBowlnSound, Sound.MAIN_BUNDLE, err => {
            if(err){
                console.log('Falha ao carregar audio de intervalo: ', err)
                return
            }
        })
        newState.intervalSound.setVolume(.8)

        newState.finalSound = new Sound(tibetanSinSound, Sound.MAIN_BUNDLE, err => {
            if(err){
                console.log('Falha ao carregar audio de finalização: ', err)
                return
            }
        })
        newState.finalSound.setVolume(.8)

        this.setState(newState)
    }
    
    setNewIntervalTime = () => {
        let newState = this.state
        newState.intervalTime = this.state.intervalTime - (this.state.initialTime - (this.state.initialTime / 5))
        this.setState(newState)
    }

    playOrPause = () => {
        if(this.props.ambientSoundLink){
            if(this.state.ambientSound != null){
                this.startStop()
            } else {
                Alert.alert('Erro!', 'Por favor, espere que o audio da prática seja carregado!')
            }
        } else {
            this.startStop()
        }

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
            <View>
                <ImageBackground
                    source={backgroundImg}
                    resizeMode='cover'
                    style={{
                        width: '100%',
                        height: '100%'
                    }}
                >
                    <Header title="PERSONALIZADOS" {...this.props} aditionalFunction={() => this.backAction()} />
                    <View style={{flex: 1,}}>
                        <View style={styles.watchContainer}>
                            <StopWatchView 
                                state={this.state.startStopText}
                                seconds={this.state.seconds}
                                total={this.state.initialTime}
                                func={this.playOrPause}
                            />
                        </View>
                            <View style={styles.buttonContainer}>
                                <Button text='ZERAR' func={this.clear}/>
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
    increasePontuationOfTime,
    increaseLastTimes,
    increaseCurrentSequence,
    updateInRange,
    uploadUserData,
    saveUserState
}

export default connect(mapStoreToProps, mapDispatchToProps)(Timer)