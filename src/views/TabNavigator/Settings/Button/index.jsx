import React from "react"
import { View, Text, TouchableOpacity } from "react-native"

import Arrow from "../Arrow"
import { styles } from "./styles"

export default props => {
    return (
        <View style={[props.style]}>
            <TouchableOpacity style={styles.container} onPress={props.func}>
                <View style={styles.textContainer}>
                    <Text style={styles.text}>{props.text}</Text>
                </View>
                <View style={styles.arrowContainer}>
                    <Arrow/>
                </View>
            </TouchableOpacity>
        </View>
    )
}