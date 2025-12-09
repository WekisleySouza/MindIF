import React, { Component } from "react"
import { FlatList, ImageBackground, Text, TextInput, View, TouchableOpacity, Alert, BackHandler } from "react-native"
import Header from "../../../components/Header1"

import backgroundImg from '../../../images/background.jpeg'
import { styles } from "./styles"

export default class ExerciceList extends Component {

    constructor(props){
        super(props)

        this.state = {
            title: props.route.params.title,
            exercices: props.route.params.exerciceList,
            nextScreen: props.route.params.nextScreen,
            backupExercices: null,
            exerciceFixed: null
        }
        
        this.selectExercice = this.selectExercice.bind(this)
        this.goToExerciceScreen = this.goToExerciceScreen.bind(this)
        this.searchByName = this.searchByName.bind(this)
        this.doBackupExercices = this.doBackupExercices.bind(this)
        this.resetExercices = this.resetExercices.bind(this)
    }

    componentDidMount = () => {
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.backAction)
    }

    componentWillUnmount = () => {
        this.backHandler.remove()
    }

    backAction = () => {
        this.props.navigation.goBack()
        return true
    }
    
    selectExercice(exercice) {
        let newState = this.state
        newState.exerciceFixed = exercice
        this.setState(newState)
    }
    
    goToExerciceScreen(screen) {
        if(this.state.exerciceFixed !== null){
            this.props.navigation.navigate(screen, {
                id: this.state.exerciceFixed.item.id,
                name: this.state.exerciceFixed.item.name,
                description: this.state.exerciceFixed.item.description,
                soundLink: this.state.exerciceFixed.item.soundLink
            })
        }else{
            Alert.alert('Nada foi selecionado!', 'Para selecionar um conteúdo, basta clicar em algum antes de iniciar.')
        }
    }

    doBackupExercices(){
        let newState = this.state
        newState.backupExercices = [...newState.exercices]
        this.setState(newState)
    }
    
    resetExercices(){
        let newState = this.state
        newState.exercices = newState.backupExercices
        this.setState(newState)
    }
    
    searchByName(text){
        if(this.state.backupExercices === null){ this.doBackupExercices() }

        if(text === ''){
            this.resetExercices()
        } else {
            let newState = this.state
            newState.exercices = newState.backupExercices.filter(value => {
                return value.name.toUpperCase().includes(text.toUpperCase())
            })
            this.setState(newState)
        }
    }
    
    exerciceContainer = (exercice, func) => {
        const name = exercice.item.name
        const fixed = this.state.exerciceFixed ? this.state.exerciceFixed.item.id : false
        let background = (fixed && exercice.item.id == fixed) ? 3 : 1
        
        return (
            <TouchableOpacity onPress={() => func(exercice)} >
                <View style={[styles.button, { backgroundColor: `rgba(255, 255, 255, 0.${background})` }]}>
                    <Text style={styles.textButton}>{name}</Text>
                </View>
            </TouchableOpacity>
        )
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
                <View style={styles.container}>
                    <Header title={this.state.title} {...this.props}/>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder='Buscar por nome'
                            placeholderTextColor='#FFF'
                            cursorColor='#FFF'
                            onChangeText={text => this.searchByName(text)}
                        />
                    </View>
                    <View style={styles.buttonsListContainer}>
                        <FlatList 
                            data={this.state.exercices}
                            keyExtractor={exercice => exercice.id}
                            renderItem={exercice => this.exerciceContainer(exercice, this.selectExercice)}
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                    <View style={styles.startButtonContainer}>
                        <TouchableOpacity 
                            style={[styles.startButtonContainer, { flex: 1 }]}
                            onPress={() => this.goToExerciceScreen(this.state.nextScreen) }
                        >
                            <View style={styles.startButton}>
                                <Text style={styles.startButtonText}>Iniciar</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
            </ImageBackground>
        )
    }
}