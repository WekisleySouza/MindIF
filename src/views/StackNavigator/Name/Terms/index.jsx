import React from "react"
import { Text, View, Modal, StyleSheet, TouchableOpacity, ScrollView} from 'react-native'
import { terms } from "../../../../data/terms"
import { styles } from "./styles"

export default props => {

    function displayTerms(terms){
        stringTerms = terms.map((term, index) => {
            return <Text key={index} style={styles.text}>{term}</Text>
        })
        return stringTerms
    }

    return (
        <Modal
            transparent={true}
            visible={props.isVisible}
            onRequestClose={props.onCancel}
            animationType='fade'
        >
            <View style={styles.container}>
                <View style={styles.textContainer}>
                    <ScrollView style={{ flex: 1 }}>
                        {displayTerms(terms)}
                    </ScrollView>
                </View>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity onPress={props.onCancel}>
                        <View style={styles.button}>
                            <Text style={styles.buttonText}>OK</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    )
}