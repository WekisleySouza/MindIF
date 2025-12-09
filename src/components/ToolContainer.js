import React from "react"
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native"

getImage = (name) => {
    const watch = require("../icons/stopwatch.png")
    const breathing = require("../icons/wind.png")
    const meditation = require("../icons/meditation.png")
    const phrase = require("../icons/selfLove.png")
    const console = require("../icons/console.png")
    const ranking = require("../icons/ranking.png")
    const size = name == 'breathing' ? 50 : 40
    let icon = phrase

    if(name == 'watch'){ icon = watch }
    else if (name == 'breathing'){ icon = breathing }
    else if (name == 'meditation'){ icon = meditation }
    else if (name == 'console'){ icon = console }
    else if (name == 'ranking'){ icon = ranking }

    return <Image source={icon} resizeMode="contain" style={{ width: size, height: size }} />
}

export default props => {
    const direction = props.reverse ? "row-reverse" :  "row"
    const properties = props.properties ? props.properties : null

    return (
        <View style={[pagStyles.toolContainer, {flexDirection: direction}]}>
            <View style={pagStyles.buttonContainer}>
                <TouchableOpacity onPress={
                    props.navigateTo
                    ?   () => props.navigation.navigate(props.navigateTo, properties)
                    :   props.func
                }>               
                    <View style={styles.container}>
                        <Text style={styles.text}>{props.title}</Text>
                    </View>
                </TouchableOpacity>
            </View>
            <View style={[pagStyles.imageContainer, ]}>
                {getImage(props.iconName)}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        height: 60,
        borderColor: '#30F2F2',
        borderWidth: 1.5,
        borderRadius: 18,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        flexDirection: "column",
        alignItems: "center",
        justifyContent: 'center'
    },

    text: {
        color: "#FFF",
        fontSize: 15
    }
})

const pagStyles = StyleSheet.create({
    toolContainer: {
        flex: 1,
        width: "100%",
        marginTop: 20,
        justifyContent: "center",
    },

    imageContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    buttonContainer: {
        flex: 1,
        justifyContent: 'center',
    }
})