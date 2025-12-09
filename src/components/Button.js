import React from "react"
import { View, Text, TouchableOpacity, StyleSheet } from "react-native"

export default props => {
    return (
        <TouchableOpacity onPress={props.func} >
            <View style={styles.container}>
                <Text style={styles.text}>{props.text}</Text>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        width: 250,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
    },
    text: {
        fontSize: 20,
        color: '#FFF',
        textDecorationLine: 'underline',
    },
})