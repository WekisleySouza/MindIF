import React, { Component } from "react";
import { View, TouchableOpacity, Image } from "react-native";
import { styles } from "./styles";

import buddhaImg from '../../icons/buddha.png'
import meditationImg from '../../icons/meditation.png'
import chakraImg from '../../icons/chakra.png'
import indraImg from '../../icons/indra.png'
import templeImg from '../../icons/temple.png'
import ganeshaImg from '../../icons/ganesha.png'
import meditationLightImg from '../../icons/meditationLight.png'
import smokeImg from '../../icons/smoke.png'
import meditationHandsImg from '../../icons/meditationHands.png'
import yogaMImg from '../../icons/yogaM.png'
import yogaFImg from '../../icons/yogaF.png'
import meditationMImg from '../../icons/meditationM.png'
import lotusImg from '../../icons/lotus.png'
import levitationImg from '../../icons/levitation.png'
import meditationFImg from '../../icons/meditationF.png'
import placeholderImg from '../../icons/placeholder.png'
import lotusBImg from '../../icons/lotusB.png'

export default class Card extends Component {
    constructor(props) {
        super(props)

        this.state = {
            icons: [ 
                buddhaImg, meditationImg, chakraImg, indraImg,
                templeImg, ganeshaImg, meditationLightImg, smokeImg,
                meditationHandsImg, yogaMImg, yogaFImg, meditationMImg,
                lotusImg, levitationImg, meditationFImg, placeholderImg,
            ]
        }
    }
    
    render() {
        color = (this.props.opened ? "#30F2F2" : "white")
        return (
            <TouchableOpacity onPress={this.props.onClick}>
                <View style={[styles.container, { borderColor: color }]}>
                    {
                        this.props.opened
                        ? <Image source={this.state.icons[this.props.number]} style={styles.image} />
                        : <Image source={lotusBImg} style={styles.image}/>
                    }
                </View>
            </TouchableOpacity>
        )
    }
}