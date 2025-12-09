import React, { useEffect, useState } from "react"
import { View, TouchableOpacity, Text, ImageBackground, BackHandler } from "react-native"
import Header1 from "../../../components/Header1"
import Button from "./Button"
import TimeSelection from "./TimeSelection"
import { styles } from "./styles"

import backgroundImg from '../../../images/background.jpeg'

export default props => {
    let [initialTime, setInitialTime] = useState(360)
    let [showTimeSelection, setShowTimeSelection] = useState(false)

    const [hour, setHour] = useState(0)
    const [minute, setMinute] = useState(0)
    const [second, setSecond] = useState(0)
    
    backAction = () => {
        props.navigation.goBack()
        return true
    }

    useEffect(() => {
        BackHandler.addEventListener('hardwareBackPress', backAction)
        
        return () => {
            BackHandler.removeEventListener('hardwareBackPress', backAction)
        }
    }, [])

    getTimeString = (h, min, sec) => {
        const hour = h > 9 ? h : '0' + h
        const minute = min > 9 ? min : '0' + min
        const second = sec > 9 ? sec : '0' + sec
        return `${hour}:${minute}:${second}`
    }

    goToTimer = () => {
        props.navigation.navigate('Timer', { initialTime })
    }

    return (
        <View>
            <ImageBackground
                source={backgroundImg}
                resizeMode='cover'
                style={{
                    width: '100%',
                    height: '100%'
                }}
            >
                {
                    showTimeSelection
                    ? <TimeSelection
                            isVisible={showTimeSelection}
                            onCancel={() => setShowTimeSelection(false)}
                            onChangeHour={time => setHour(time)}
                            onChangeMinute={time => setMinute(time)}
                            onChangeSecond={time => setSecond(time)}
                            onChangeTime={time => setInitialTime(time)}
                        />
                    : false
                }
                <Header1 {...props} title="PERSONALIZADOS" />
                <View style={styles.optionsContainer}>
                    <Button title='DURAÇÃO' subTitle={getTimeString(hour, minute, second)} img='watch'
                        func={() => setShowTimeSelection(true)}
                    />
                </View>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={{width: '65%'}}
                        onPress={() => goToTimer()}>
                        <View style={styles.button}>
                            <Text style={styles.textButton}>Iniciar</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </ImageBackground>
        </View>
    )
}