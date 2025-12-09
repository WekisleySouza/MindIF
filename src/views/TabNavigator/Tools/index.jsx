import React, { Component } from "react"
import { View, ImageBackground, ScrollView, StyleSheet, BackHandler } from "react-native"
import HeaderTab from "../../../components/HeaderTab"
import ToolContainer from "../../../components/ToolContainer"
import { getData } from "../../../functions/asyncStorage"
import PhraseScreen from "./PhraseScreen"

import backgroundImg from '../../../images/background.jpeg'
import { styles } from "./styles"

export default class ToolsScreen extends Component {

    constructor(props) {
        super(props)
        
        this.state = {
            pratices: [],
            phrases: [],
            showPhrase: false
        }
        
    }
    
    componentDidMount = () => {
        this.updateData()
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', () => this.backAction)
    }

    componentWillUnmount = () => {
        this.backHandler.remove()
    }

    backAction = () => {
        return false
    }
    
    getMeditations = praticeList => praticeList.filter(pratice => pratice.type == "Meditação")
    
    getBreathings = praticeList => praticeList.filter(pratice => pratice.type == "Respiração")

    updatePratices = () => {
        getData('Pratices').then(pratices => {
            const newState = this.state
            newState.pratices = pratices
            this.setState(newState)
        })
    }

    updatePhrases = () => {
        getData('Phrases').then(phrases => {
            const newState = this.state
            newState.phrases = phrases
            this.setState(newState)
        })
    }

    updateData = () => {
        this.updatePhrases()
        this.updatePratices()
    }

    changeShowPhrase = () => {
        const newState = this.state
        newState.showPhrase = !newState.showPhrase
        this.setState(newState)
    }

    render() {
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
                            this.state.showPhrase
                            ?   <PhraseScreen
                                    isVisible={this.state.showPhrase}
                                    phrases={this.state.phrases}
                                    onCancel={() => this.changeShowPhrase()}
                                />
                            : false
                        }
    
                        <HeaderTab pageTitle='Ferramentas' title='Ferramentas individuais' />
    
                        <View style={styles.praticeContainer}>
                            <ScrollView style={{ width: '100%' }} showsVerticalScrollIndicator={false} >
                                <ToolContainer title='Cronômetro' iconName='watch' navigateTo="CustomTimer" {...this.props}/>
                                <ToolContainer
                                    title='Respirações'
                                    iconName='breathing'
                                    reverse
                                    navigateTo='ExercicesList'
                                    {...this.props}
                                    properties={{nextScreen: 'Exercice', title: 'Respirações', exerciceList: this.getBreathings(this.state.pratices)}}
                                />
                                <ToolContainer
                                    title='Meditações'
                                    iconName='meditation'
                                    navigateTo='ExercicesList'
                                    {...this.props}
                                    properties={{nextScreen: 'Exercice', title: 'Meditações', exerciceList: this.getMeditations(this.state.pratices)}}
                                />
                                <ToolContainer
                                    title='Frases'
                                    iconName='phrase'
                                    reverse
                                    func={() => this.changeShowPhrase()}
                                />
                                <ToolContainer
                                    title='Jogos'
                                    iconName='console'
                                    navigateTo='GamesList'
                                    {...this.props}
                                />
                                <ToolContainer
                                    title='Ranking'
                                    iconName='ranking'
                                    reverse
                                    navigateTo='Ranking'
                                    {...this.props}
                                />
                            </ScrollView>
                        </View>
                </View>
            </ImageBackground>
        )
    }
}