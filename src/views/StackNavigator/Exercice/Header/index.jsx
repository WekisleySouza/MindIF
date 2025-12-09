import React from "react";
import { View, Text, Image } from "react-native";
import ArrowButton from "../../../../components/ArrowButton"

import lotusImg from "../../../../icons/lotus.png"
import { styles } from "./styles";

export default props => {
    const otherFunction = props.aditionalFunction ? props.aditionalFunction : false

    return (
        <View style={styles.container}>
            <View style={styles.internContainer}>
                <View style={styles.arrowContainer}>
                    <ArrowButton {...props} aditionalFunction={otherFunction} />
                </View>
                <View style={styles.iconContainer}>
                    <Image
                        source={lotusImg}
                        resizeMode="contain"
                        style={{
                            height: 37,
                            width: 37,
                            marginBottom: 20
                        }}
                    />
                </View>
                <View style={styles.titleContainer}>
                        <Text style={styles.titleText}>{props.title}</Text>
                </View>
            </View>
        </View>
    )
}