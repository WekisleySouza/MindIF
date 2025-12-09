import React from "react"
import { View } from "react-native"
import { styles } from "./styles"

export default props => {
    return (
        <View style={styles.arrowContainer}>
            <View style={styles.arrow}>
                <View style={styles.arrowLineTop}/>
                <View style={styles.arrowLineBottom}/>
            </View>
        </View>
    )
}