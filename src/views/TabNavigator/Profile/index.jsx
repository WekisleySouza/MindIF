import React, { Component } from "react"
import { View, Text, ImageBackground, ScrollView, Image, TouchableOpacity, BackHandler } from "react-native";
import { launchImageLibrary } from 'react-native-image-picker';

import Graphic from "./Graphic"
import PointsBar from "./PointsBar"

import { levels } from "../../../data/levels"
import { connect } from "react-redux"
import { downloadImage, uploadImage } from "../../../functions/firebaseStorage";
import { changeProfileImg, saveUserState } from "../../../Redux/userStateSlice";
import { styles } from "./styles";

import backgroundImg from '../../../images/background.jpeg'

class Profile extends Component {

    constructor(props){
        super(props)

        this.state = {
            imageURI: null,
        }
    }

    componentDidMount = () => {
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', () => this.backAction)
        this.downloadProfileImage()
    }
    
    componentWillUnmount = () => {
        this.backHandler.remove()
    }

    backAction = () => {
        return false
    }
    
    getLevel = (pontuation, levels) => {
        let level = null
        for(let lv of levels){
            if(pontuation >= lv.pontuation){
                level = lv
            }
        }
        return level
    }

    getPointsToNextLevel = (pontuation, levels) => {
        for(let lv of levels){
            if(pontuation < lv.pontuation){
                return lv.pontuation - pontuation
            }
        }
        return 0
    }

    getImageExtension = name => name.split('.')[1]

    downloadProfileImage = async () => {
        if(this.props.user.profileImg){
            const uri = await downloadImage(this.props.user.profileImg)
            this.setState({...this.state, imageURI: uri})
        }
    }

    selectImage = async () => {
        launchImageLibrary({
            mediaType: 'photo',
            maxHeight: 360,
            maxWidth: 360
        }, response => {
            if(response.assets){
                const { user } = this.props
                const fileData = response.assets[0]
                const imageName = `${user.userId}.${this.getImageExtension(fileData.fileName)}`
                uploadImage(imageName, fileData.uri)
                this.props.changeProfileImg(imageName)
                this.props.saveUserState()
                this.setState({...this.state, imageURI: fileData.uri})
            } else if (response.errorMessage){
                console.log('Erro ao selecionar a imagem da galeria!')
            }
        })
    }

    render(){
        const { user } = this.props
        const lastTimes = user.lastTimes.map(value => value.time )

        return (
            <ImageBackground source={backgroundImg}
                resizeMode='cover'
                style={{
                    width: '100%',
                    height: '100%'
                }}
            >
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.container}>
                        <View style={styles.headerContainer}>
                            <View style={styles.titlePageContainer}>
                                <Text style={styles.titlePageText}>PERFIL</Text>
                            </View>
                            <View style={styles.nameImgContainer}>
                                <View>
                                    <Text style={[styles.text, {marginRight: 20}]}>{user.userName}</Text>
                                </View>
                                <View style={styles.imgContainer}>
                                    <TouchableOpacity style={{ flex: 1, borderRadius: 100 }} onPress={this.selectImage}>
                                        <View style={styles.profileImgContainer} >
                                            <Image
                                                source={
                                                    this.state.imageURI
                                                    ? { uri: this.state.imageURI }
                                                    : require("../../../icons/defaultProfileImg.png")
                                                }
                                                style={this.state.imageURI ? styles.profileImg : styles.defaultImg}
                                            />
                                        </View>
                                    </TouchableOpacity>
                                </View>
                            </View>
                            <View style={styles.levelContainer}>
                                <Text style={[styles.text]}>Nível: {this.getLevel(user.pontuation, levels).name}</Text>
                            </View>
                        </View>
    
                        <View style={styles.graphicContainer}>
                            <View style={styles.titleGraphicContainer}>
                                <Text style={styles.textTitleGraphic}>TEMPO DE PRÁTICA</Text>
                            </View>
                            <View style={styles.internGraphicContainer}>
                                <Graphic range={lastTimes}/>
                            </View>
                        </View>
    
                        <View style={styles.daysRangeContainer}>
                            <View style={styles.titleDaysRangeContainer}>
                                <Text style={styles.titleDaysRange}>DIAS PRATICANDO SEM INTERRUPÇÃO</Text>
                            </View>
                            <View style={styles.textDaysRangeContainer}>
                                <View style={styles.startImageDaysRangeContainer}>
                                    <Image
                                        source={require('../../../icons/lotus.png')}
                                        style={{width: 20, height: 20}}
                                    />
                                </View>
                                <View style={styles.fullTextDaysRangeContainer}>
                                    <View style={{}}>
                                        <Text style={styles.numberDaysRange}>{user.currentSequence}</Text>
                                    </View>
                                    <View style={{}}>
                                        <Text style={styles.textDaysRange}>{(user.currentSequence < 2) ? 'dia' : 'dias'}</Text>
                                    </View>
                                </View>
                                <View style={styles.endImageDaysRangeContainer}>
                                    <Image
                                        source={require('../../../icons/lotus.png')}
                                        style={{width: 20, height: 20}}
                                    />
                                </View>
                            </View>
                        </View>
                        
                        <View style={styles.nextLevelContainer}>
                            <View style={styles.pontuationContainer}>
                                <Text style={styles.textPontuationContainer}>Pontuação: {user.pontuation}</Text>
                            </View>
                            <View style={styles.titleNextLevelPointsContainer}>
                                <Text style={styles.titleNextLevelPoints}>PONTOS PARA O PRÓXIMO NÍVEL</Text>
                            </View>
                            <View style={styles.nextLevelPointsContainer}>
                                <Text style={styles.pointsToNextLevelText}>{this.getPointsToNextLevel(user.pontuation, levels)} pontos</Text>
                            </View>
                            <View style={styles.pointsBarContainer}>
                                <PointsBar pontuation={user.pontuation} pointsToNextLevel={this.getPointsToNextLevel(user.pontuation, levels)}/>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </ImageBackground>
        )
    }
}

const mapStoreToProps = state => ({
    user: state.userState
})

const mapDispatchToProps = {
    changeProfileImg, 
    saveUserState
}

export default connect(mapStoreToProps, mapDispatchToProps)(Profile)