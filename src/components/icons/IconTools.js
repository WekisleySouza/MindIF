import React from "react"
import { View, Image } from "react-native"

export default props => {
    const image = props.isFocused ? require("../../icons/journeyFocused.png") : require("../../icons/journey.png")
    return (
        <View>
            <Image 
                source={image}
                resizeMode="contain"
                style={{ height: 30, width: 30 }}
            />
        </View>
    )
}