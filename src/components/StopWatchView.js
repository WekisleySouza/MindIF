import React from 'react'
import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { Circle } from 'react-native-svg'


export default props => {
    const hour = Math.trunc(props.seconds / 3600)
    const minutes = Math.trunc((props.seconds % 3600) / 60)
    const seconds = (props.seconds % 60)
    const charge = props.seconds * 100 / props.total

    return (
        <View style={styles.container}>
            <Text style={styles.text}>
                {hour < 10 && hour > 0 ? '0' : false}
                {hour > 0 ? hour + ':' : false}
                {minutes < 10 ? '0' : false}
                {minutes}
                :
                {seconds < 10 ? '0' : false}
                {seconds}
            </Text>
            <View style={styles.chargeBar}>
                <TouchableOpacity onPress={props.func}>
                    <AnimatedCircularProgress
                        size={150}
                        width={8}
                        padding={10}
                        fill={charge}
                        rotation={0}
                        prefill={charge}
                        tintColor='#30F2F2'
                        backgroundColor='rgba(255, 255, 255, 0.1)'
                        renderCap={({ center }) => <Circle cx={center.x} cy={center.y} r="8" fill="#FFF" />}
                    >
                        {() => (
                            <View style={styles.imgContainer}>
                                {props.state == 'Stop' 
                                    ? <Image source={require('../icons/pause.png')}
                                        resizeMode="contain"
                                        style={styles.img}/>
                                    : <Image source={require('../icons/play.png')}
                                        resizeMode="contain"
                                        style={styles.img}/>}
                            </View>
                        )}
                    </AnimatedCircularProgress>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        height: 180,
        justifyContent: 'center',
        alignItems: 'center',
    }, 
    imgContainer: {
        paddingLeft: 13,
    },
    text: {
        fontSize: 60,
        color: '#FFF',
        textAlign: 'center',
    },
    chargeBar: {
        width: 180,
        alignItems: 'center',
    },
    img: {
        width: 50,
        height: 50,
    },
})