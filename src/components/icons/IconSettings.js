import React from "react"
import { View, Image } from "react-native"
import { styles } from "../../styles/iconsBottomBarStyle"

export default props => {
    const image = props.isFocused ? require("../../icons/settingsFocused.png") : require("../../icons/settings.png")
    return (
        <View>
            <Image 
                source={image}
                resizeMode="contain"
                style={styles.icons}
            />
        </View>
    )
}