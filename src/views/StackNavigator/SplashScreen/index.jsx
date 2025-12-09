import React, { Component } from "react"
import { SafeAreaView, ImageBackground, Image, View, Text, StatusBar } from "react-native"

import LoadingCharge from "../../../components/LoadingCharge/"

import { getPhrasesAsync, getUserAsync } from "../../../functions/asyncStorage"
import { getPhrases, getPratices } from "./functions"

import { 
    updateUserState, 
    updateInRange, 
    resetCurrentSequence, 
    saveUserState, 
    updateLastTimesWeek, 
    applyInactivityPenality
} from "../../../Redux/userStateSlice"
import { connect } from "react-redux"

import { styles } from "./styles"
import backgroundImg from '../../../images/background.jpeg'
import { loginUser } from "../../../functions/signinEmail"

class SplashScreen extends Component {
    
    constructor(props){
        super(props)
        
        this.state = {
            active: true,
            phrase: ''
        }
    }
    
    componentDidMount = () => {
        this.initialActions()
    }
    
    getRandomNumber = (min, max) => {
        let valor = Math.random() * (max - min) + min
        return Math.floor(valor)
    }
    
    loadPhrase = () => {
        setTimeout(() => {
            getPhrasesAsync().then(phrasesAsync => {
                let newState = this.state
                newState.phrase = phrasesAsync[this.getRandomNumber(0, phrasesAsync.length)].phrase
                this.setState(newState)
                getPhrases()
            }).catch(err => {
                getPhrases()
            })
        }, 50)
    }
    
    loadUserState = async () => {
        await getUserAsync().then(userState => {
            this.props.updateUserState(userState)
        }).catch(e => console.log('Erro: ', e))
    }

    initialActions = () => {
        this.loadPhrase()
        getPratices()
        this.loadUserState().then(_ => {
            this.props.updateInRange()
            this.props.applyInactivityPenality()
            this.props.updateLastTimesWeek()
            if(!this.props.user.inRange){
                this.props.resetCurrentSequence()
                this.props.saveUserState()
            }
            this.nextScreen()
        }).catch(err => console.log('Erro na Splash: ', err))
    }
    
    nextScreen = () => {
        let newState = this.state
        console.log('Splash: ', this.props.user.email, this.props.user.password)
        setTimeout(() => {
            let nextScreen = 'LoginPage'
            if(this.props.user.logged){
                loginUser(this.props.user.email, this.props.user.password).then(idUser => {
                    if(idUser){
                        nextScreen = 'TabRoute'
                    }
                    this.props.navigation.navigate(nextScreen)
                    newState.active = false
                    this.setState(newState)
                })
            }else{
                this.props.navigation.navigate(nextScreen)
                newState.active = false
                this.setState(newState)
            }
        }, 5000);
    }

    render(){
        return (
            <SafeAreaView style={{flex: 1}}>
                <ImageBackground source={backgroundImg}
                    resizeMode='cover'
                    style={{
                        width: '100%',
                        height: '100%',
                    }}
                >
                    <StatusBar
                        backgroundColor='#3B3273'
                        hidden={false}
                    />
                    <View style={styles.topView}>
                        
                    </View>
                    <View style={styles.imageView}>
                        <Image 
                            source={require("../../../icons/lotusSplash.png")}
                            resizeMode="contain"
                            style={{
                                width: '90%',
                                height: '90%',
                            }}
                        />
                    </View>
                    <View style={styles.chargingView}>
                        {
                            this.state.active
                            ? <LoadingCharge roll={this.state.active}/>
                            : false
                        }
                    </View>
                    <View style={styles.bottomView}>
                        <View style={styles.bottomViewTextContainer}>
                            <Text style={styles.bottomViewText}>~ {this.state.phrase}</Text>
                        </View>
                    </View>
                </ImageBackground>
            </SafeAreaView>
        )
    }
}

const mapStoreToProps = state => ({
    user: state.userState
})

const mapDispatchToProps = {
    updateUserState,
    updateInRange,
    resetCurrentSequence,
    saveUserState,
    applyInactivityPenality,
    updateLastTimesWeek
}

export default connect(mapStoreToProps, mapDispatchToProps)(SplashScreen)