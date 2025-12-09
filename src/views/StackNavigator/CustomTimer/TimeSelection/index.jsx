import React, { useRef, useState } from "react"
import { View, Text, Modal, Animated, TouchableOpacity } from "react-native"
import { styles } from "./styles"

export default props => {
    const numbers = Array(30).fill(0).map(( _, index) => {
        return {
            id: index,
            value: index * 2
        }
    })

    const scrollYHour = useRef(new Animated.Value(0)).current
    const scrollYMinute = useRef(new Animated.Value(0)).current
    const scrollYSecond = useRef(new Animated.Value(0)).current
    const [hour, setHour] = useState(numbers[0].value)
    const [minute, setMinute] = useState(numbers[0].value)
    const [second, setSecond] = useState(numbers[0].value)

    const itemSize =  80
    const itemSpacing = 40

    confirmTime = () => {
        props.onChangeHour(hour)
        props.onChangeMinute(minute)
        props.onChangeSecond(second)
        props.onChangeTime(getTimeSeconds(hour, minute, second))
        props.onCancel()
    }

    getTimeSeconds = (h, min, sec) => h * 3600 + min * 60 + sec
    
    getNumbersComponent = (number, index, scroll) => {
        const inputRange = [
            (index - 1) * itemSize,
            index * itemSize,
            (index + 1) * itemSize,
        ]

        const opacity = scroll.interpolate({
            inputRange,
            outputRange: [.4, 1, .4]
        })

        const scale = scroll.interpolate({
            inputRange,
            outputRange: [.4, 1, .4]
        })

        return (
            <Animated.View style={styles.numberContainer}>
                <Animated.Text style={[styles.numberText, {opacity, transform: [{scale}]}]}>{number}</Animated.Text>
            </Animated.View>
        )
    }

    return (
        <Modal
            transparent={true}
            visible={props.isVisible}
            onRequestClose={props.onCancel}
            animationType='fade'
        >
            <View style={styles.container}>
                <View style={styles.timeSelectionContainer}>
                    <View style={styles.timeContainer}>
                        <View style={styles.hoursContainer}>
                            <Animated.FlatList
                                data={numbers}
                                keyExtractor={item => item.id}
                                renderItem={({item, index}) => getNumbersComponent(item.value, index, scrollYHour)}
                                bounces={false}
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={{paddingVertical: itemSpacing}}
                                snapToInterval={itemSize}
                                decelerationRate='fast'
                                onScroll={Animated.event(
                                    [{nativeEvent: {contentOffset: {y: scrollYHour}}}],
                                    {useNativeDriver: true}
                                )}
                                onMomentumScrollEnd={event => {
                                    const index  = Math.round(event.nativeEvent.contentOffset.y / itemSize)
                                    setHour(numbers[index].value)
                                }}
                            />
                        </View>
                        <View style={styles.pointContainer}>
                            <Text style={styles.numberText}>:</Text>
                        </View>
                        <View style={styles.minutesContainer}>
                            <Animated.FlatList
                                data={numbers}
                                keyExtractor={item => item.id}
                                renderItem={({item, index}) => getNumbersComponent(item.value, index, scrollYMinute)}
                                bounces={false}
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={{paddingVertical: itemSpacing}}
                                decelerationRate='fast'
                                onScroll={Animated.event(
                                    [{nativeEvent: {contentOffset: {y: scrollYMinute}}}],
                                    {useNativeDriver: true}
                                )}
                                onMomentumScrollEnd={event => {
                                    const index  = Math.round(event.nativeEvent.contentOffset.y / itemSize)
                                    setMinute(numbers[index].value)
                                }}
                            />
                        </View>
                        <View style={styles.pointContainer}>
                            <Text style={styles.numberText}>:</Text>
                        </View>
                        <View style={styles.secondsContainer}>
                            <Animated.FlatList
                                data={numbers}
                                keyExtractor={item => item.id}
                                renderItem={({item, index}) => getNumbersComponent(item.value, index, scrollYSecond)}
                                bounces={false}
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={{paddingVertical: itemSpacing}}
                                decelerationRate='fast'
                                onScroll={Animated.event(
                                    [{nativeEvent: {contentOffset: {y: scrollYSecond}}}],
                                    {useNativeDriver: true}
                                )}
                                onMomentumScrollEnd={event => {
                                    const index  = Math.round(event.nativeEvent.contentOffset.y / itemSize)
                                    setSecond(numbers[index].value)
                                }}
                            />
                        </View>
                    </View>
                </View>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.button} onPress={() => confirmTime()}>
                        <View style={styles.button}>
                            <Text style={styles.buttonText}>Confirmar</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    )
}