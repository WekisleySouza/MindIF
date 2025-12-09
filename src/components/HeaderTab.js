import React from "react"
import { View, Text, StyleSheet, Image } from "react-native";
import { styles } from "../styles/basicStyle";


export default props => {
    const font = props.fontSize ? props.fontSize : 22
    return (
        <View style={styles.headerContainer}>
            <View style={[pagStyles.headerContainers, {height: "20%"}]}>
                <Text style={{color: "#FFF", fontSize: 14}}>
                    {props.pageTitle}
                </Text>
            </View>
            <View style={[pagStyles.headerContainers, {height: "55%"}]}>
                <Text style={{color: "#FFF", fontSize: font, textAlign: 'center'}}>
                {props.title}
                </Text>
            </View>
            <View style={[pagStyles.headerContainers, {height: "25%"}]}>
                <Image
                    source={require("../icons/lotus.png")}
                    resizeMode="contain"
                    style={{
                        height: 40,
                        width: 40,
                        marginBottom: 20
                    }}
                />
            </View>
        </View>
    )
}

const pagStyles = StyleSheet.create({
    headerContainers: {
        width: "100%",
        justifyContent: "center",
        alignItems: "center"
    },
})