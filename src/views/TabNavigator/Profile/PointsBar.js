import React from "react"
import { StyleSheet, View } from "react-native"

export default props => {
    const points = props.pontuation
    const nextLevelPoints = props.pointsToNextLevel
    const charge = (points / (points + nextLevelPoints) * 100) + '%'

    return (
        <View style={styles.container}>
            <View style={{
                backgroundColor: '#30F2F2',
                width: charge,
            }}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        borderWidth: 1,
        borderRadius: 2,
        width: '100%',
        borderColor: '#30F2F2',
        height: 30,
        flexDirection: 'row',
    },
})