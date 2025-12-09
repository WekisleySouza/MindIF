import React from "react"
import { View, Text, Image, TouchableOpacity } from "react-native"
import { styles } from "./styles"

function getImage(name){
    let img = null
    if(name == 'sound'){
        img = require('../../../../icons/sound.png')
    } else if(name == 'watch') {
        img = require('../../../../icons/stopwatch2.png')  
    } else {
        img = require('../../../../icons/bell.png')
    }
    return (
        <Image
            source={img}
            style={{
                width: 35,
                height: 35
            }}
        />
    )
}

export default props => {
    const subTitleColor = props.optionDisabled ? "rgba(255, 255, 255, 0.5)" : "#FFF"
    return (
        <TouchableOpacity onPress={props.func}>
            <View style={styles.container}>
                <View style={styles.iconContainer}>
                    <View style={styles.iconCircle}>
                        {getImage(props.img)}
                    </View>
                </View>
                <View style={styles.textContainer}>
                    <View style={styles.titleContainer}>
                        <Text style={styles.titleText}>{props.title}</Text>
                    </View>
                    <View style={styles.subTitleContainer}>
                        <Text style={[styles.subTitleText, {color: subTitleColor}]}>{props.subTitle}</Text>
                    </View>
                </View>
                <View style={styles.arrowContainer}>
                    <View style={styles.arrow}>
                        <View style={styles.arrowLineTop}/>
                        <View style={styles.arrowLineBottom}/>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    )
}