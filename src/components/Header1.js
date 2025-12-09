import React from "react"
import { Text, View, StyleSheet, Image } from "react-native"
import ArrowButton from "./ArrowButton"


export default props => {
    return (
        <View style={styles.header}>
            <View style={styles.headerTop}>
                <Text style={styles.text}>{props.title}</Text>
            </View>
            <View style={styles.headerMid}>
                <ArrowButton {...props} />
            </View>
            <View style={styles.headerBottom}>
                <Image
                    source={require("../icons/lotus.png")}
                    resizeMode="contain"
                    style={{
                        height: 37,
                        width: 37,
                        marginBottom: 20
                    }}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    header: {
        height: "15%",
        width: "100%",
    },
    headerTop: {
        height: "30%",
        width: "100%",
        alignItems: "center",
        justifyContent: 'center',
    },
    headerMid: {
        height: "20%",
        width: "100%",
        justifyContent: 'center',
        paddingLeft: '8%',
    },
    headerBottom: {
        height: "50%",
        width: "100%",
        alignItems: "center",
    },
    text: {
        color: "#FFF"
    },
})